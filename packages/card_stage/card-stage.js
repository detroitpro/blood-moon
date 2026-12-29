// The browser half of card_stage. Blood says what to draw (frame.blood, drawing.blood); this file owns what only a page
// can reach: the WebGL2 context, the size of the canvas, images, which go from the decoder to the GPU without entering
// WASM, and letters. It draws when a message, an image or a new size arrives. There is no frame loop.
const HEADER = 96, CARD = 60, LEVELS = 4, BUSY_MS = 6
const text = new TextDecoder()
const stages = new WeakMap(), modules = new WeakMap()

// onLost(true) means nothing can be drawn: no WebGL2, or the GPU went away. onLost(false) means it is back.
// A canvas with a module of its own gets the bytes as a message for that module.
export function drawStage(canvas, bytes, onLost) {
  const own = modules.get(canvas)
  if (own) return own(bytes)
  let stage = stages.get(canvas)
  if (!stage) stages.set(canvas, stage = open(canvas, onLost))
  stage(bytes)
}

// blood-web hands the bytes of `Cmds.gpu_owned` to this hook.
;(globalThis.__bw_caps ??= {}).gpu ??= drawStage

function open(canvas, onLost) {
  const gl = canvas.getContext('webgl2', { antialias: false, depth: false })
  if (!gl) { onLost?.(true); return () => {} }
  const pen = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true }), font = getComputedStyle(canvas).fontFamily
  let setup, sources = [], numbers, cards, count = 0      // what Blood sent, kept to start again after a loss
  let program, ground, texture, layers, blit, life        // what lives on the GPU
  let ready = [], raf = 0, width, height

  function link(vertex, fragment) {
    const p = gl.createProgram()
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(type)
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(p, shader)
    }
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) {
      throw new Error('card-stage: ' + gl.getProgramInfoLog(p) + gl.getAttachedShaders(p).map((s) => gl.getShaderInfoLog(s)).join('\n'))
    }
    return { p, at: Object.fromEntries(['u_canvas', 'u_table', 'u_eye', 'u_mood'].map((name) => [name, gl.getUniformLocation(p, name)])) }
  }

  function build() {
    const [vertex, fragment, groundVertex, groundFragment, w, h, images] = setup
    pen.canvas.width = width = +w
    pen.canvas.height = height = +h
    program = link(vertex, fragment)
    ground = groundFragment && link(groundVertex, groundFragment)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    for (const [at, type, offset] of [[0, gl.FLOAT, 0], [1, gl.FLOAT, 16], [2, gl.FLOAT, 32], [3, gl.UNSIGNED_BYTE, 48], [4, gl.UNSIGNED_BYTE, 52], [5, gl.UNSIGNED_BYTE, 56]]) {
      gl.enableVertexAttribArray(at)
      gl.vertexAttribPointer(at, 4, type, type !== gl.FLOAT, CARD, offset)
      gl.vertexAttribDivisor(at, 1)
    }
    layers = Math.min(+images, gl.getParameter(gl.MAX_ARRAY_TEXTURE_LAYERS))
    if (layers < images) console.warn(`card-stage: this GPU holds ${layers} of ${images} images`)
    texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, texture)
    gl.texStorage3D(gl.TEXTURE_2D_ARRAY, LEVELS, gl.RGBA8, width, height, layers)
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    // Text on a table that leans away stays sharp with this.
    const sharp = gl.getExtension('EXT_texture_filter_anisotropic')
    if (sharp) gl.texParameteri(gl.TEXTURE_2D_ARRAY, sharp.TEXTURE_MAX_ANISOTROPY_EXT, 8)
    blit = [gl.createFramebuffer(), gl.createFramebuffer()]
    life = new AbortController()
    sources.forEach((source, layer) => take(source, layer, false))
  }

  // Shows an image or a drawing in this layer. `old`: something else was in it.
  function take(source, layer, old) {
    if (layer >= layers) return
    if (old) {
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, blit[1])
      for (let level = 0; level < LEVELS; level++) {
        gl.framebufferTextureLayer(gl.DRAW_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, texture, level, layer)
        gl.clear(gl.COLOR_BUFFER_BIT)
      }
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null)
    }
    if (source.drawn) ready.push([source, layer])
    const url = source.drawn ? source.text.match(/^I\t(.*)$/m)?.[1] : source.text
    if (url) load(url, source, layer)
  }

  async function load(url, source, layer) {
    const { signal } = life
    try {
      const reply = await fetch(url, { signal, credentials: 'omit', referrerPolicy: 'no-referrer' })
      if (!reply.ok) throw new Error(reply.status)
      const options = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }
      const blob = await reply.blob()
      let image = await createImageBitmap(blob, options)
      if (image.width !== width || image.height !== height) image = await createImageBitmap(image, { ...options, resizeWidth: width, resizeHeight: height, resizeQuality: 'high' })
      if (signal.aborted || sources[layer] !== source) return
      ready.push([source, layer, image])
      raf ||= requestAnimationFrame(upload)
    } catch (error) {
      if (!signal.aborted) console.warn(`card-stage: ${url} did not load:`, error)
    }
  }

  // A few milliseconds of images per frame, so a drag stays smooth while they arrive.
  function upload() {
    raf = 0
    const until = performance.now() + BUSY_MS
    while (ready.length && performance.now() < until) {
      const [source, layer, image] = ready.shift()
      if (sources[layer] !== source) continue
      if (source.drawn) sketch(source.text, image)
      gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, layer, width, height, 1, gl.RGBA, gl.UNSIGNED_BYTE, source.drawn ? pen.canvas : image)
      image?.close()
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, blit[0])
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, blit[1])
      // Each smaller copy is made from the one before it. generateMipmap would redo every image in the array.
      for (let level = 1; level < LEVELS; level++) {
        gl.framebufferTextureLayer(gl.READ_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, texture, level - 1, layer)
        gl.framebufferTextureLayer(gl.DRAW_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, texture, level, layer)
        gl.blitFramebuffer(0, 0, width >> level - 1, height >> level - 1, 0, 0, width >> level, height >> level, gl.COLOR_BUFFER_BIT, gl.LINEAR)
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    }
    draw()
    if (ready.length) raf ||= requestAnimationFrame(upload)
  }

  // The commands of drawing.blood.
  function sketch(lines, image) {
    pen.resetTransform()
    pen.clearRect(0, 0, width, height)
    pen.fontKerning = 'none'
    for (const line of lines.split('\n')) {
      const [what, ...a] = line.split('\t'), [x, y, c, d, e] = a.map(Number)
      if (what === 'U') pen.scale(width / x, width / x)
      else if (what === 'B') {
        const [top, bottom] = a[5].split('|')
        pen.fillStyle = top
        if (bottom) { const g = pen.fillStyle = pen.createLinearGradient(0, y, 0, y + d); g.addColorStop(0, top); g.addColorStop(1, bottom) }
        pen.beginPath()
        pen.roundRect(x, y, c, d, e)
        pen.fill()
      } else if (what === 'T') {
        pen.font = `${x ? 700 : 400} ${d}px ${font}`
        pen.fillStyle = a[4]
        pen.fillText(a[5], y, c)
      } else if (what === 'P') {
        pen.save()
        pen.translate(x, y)
        pen.scale(c, c)
        pen.lineWidth = d
        pen.fillStyle = pen.strokeStyle = a[4]
        pen.lineCap = 'round'
        pen[d ? 'stroke' : 'fill'](new Path2D(a[5]))
        pen.restore()
      } else if (what === 'I' && image) { pen.save(); pen.resetTransform(); pen.drawImage(image, 0, 0); pen.restore() }
    }
  }

  function use({ p, at }) {
    gl.useProgram(p)
    gl.uniform2f(at.u_canvas, canvas.width, canvas.height)
    gl.uniform2fv(at.u_table, numbers.subarray(0, 2))
    gl.uniform4fv(at.u_eye, numbers.subarray(2, 6))
    if (at.u_mood) gl.uniform4fv(at.u_mood, numbers.subarray(6, 22))
  }
  function draw() {
    if (!setup || gl.isContextLost()) return
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clear(gl.COLOR_BUFFER_BIT)
    if (ground) { use(ground); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4) }
    use(program)
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 12, count)
  }

  function stop() {
    life?.abort()
    cancelAnimationFrame(raf)
    raf = 0
    for (const [, , image] of ready.splice(0)) image?.close()
  }

  // The canvas has one pixel for each pixel of the screen, whatever its size in the page.
  new ResizeObserver(([entry]) => {
    const exact = entry.devicePixelContentBoxSize?.[0], css = entry.contentRect
    canvas.width = exact?.inlineSize ?? Math.round(css.width * devicePixelRatio)
    canvas.height = exact?.blockSize ?? Math.round(css.height * devicePixelRatio)
    draw()
  }).observe(canvas, 'devicePixelContentBoxSize' in ResizeObserverEntry.prototype ? { box: 'device-pixel-content-box' } : {})

  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault()                           // asks the browser to give the context back
    stop()
    onLost?.(true)
  })
  canvas.addEventListener('webglcontextrestored', () => {
    build()
    gl.bufferData(gl.ARRAY_BUFFER, cards, gl.DYNAMIC_DRAW)
    upload()
    onLost?.(false)
  })

  return (bytes) => {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
    if (view.getUint32(0, true) !== 0x32545343) throw new Error('card-stage: not a CST2 message')
    numbers = Float32Array.from({ length: 22 }, (_, i) => view.getFloat32(4 + i * 4, true))
    const start = HEADER + view.getUint32(92, true), gone = gl.isContextLost()
    cards = bytes.slice(start)
    count = cards.byteLength / CARD
    for (let at = HEADER, size; at < start; at += 12 + size) {
      const [kind, number] = [view.getUint32(at, true), view.getUint32(at + 4, true)]
      size = view.getUint32(at + 8, true)
      const words = text.decode(bytes.subarray(at + 12, at + 12 + size))
      if (kind) {
        const old = number in sources, source = sources[number] = { drawn: kind === 2, text: words }
        if (setup && !gone) take(source, number, old)
      } else {                                       // a start or a restart
        stop()
        if (setup && !gone) { gl.deleteProgram(program.p); if (ground) gl.deleteProgram(ground.p); gl.deleteTexture(texture) }
        setup = words.split('\0')
        sources = []
        if (!gone) build()
      }
    }
    if (!setup || gone) return                       // a new canvas that Blood does not know about yet
    gl.bufferData(gl.ARRAY_BUFFER, cards, gl.DYNAMIC_DRAW)
    if (ready.length && !raf) upload(); else draw()
  }
}

// A canvas can have a Blood module of its own, which is loaded when the canvas is there (module.blood). As a hook of
// blood-web: `data-bw-hook="card-stage" data-bw-hook-src="card-stage.js" data-module="my_stage.wasm"`. It needs browser.js of
// the package `browser` beside it.
export async function mounted(canvas, page) {
  const life = new AbortController(), { signal } = life
  const floats = (...xs) => new Uint8Array(Float32Array.from(xs).buffer)
  const tell = (event, data = '') => { if (!signal.aborted) page.push(event, data) }
  let push, raf = 0, last = 0
  const frame = (now) => { const ms = last && now - last; raf = 0; last = now; push(0x53, 0, 0, floats(ms)); if (!raf) last = 0 }
  const stage = (send) => {
    push = send
    return [5, (op, id, arg, body) => {
      if (op === 0x51) {
        if (!stages.has(canvas)) stages.set(canvas, open(canvas, (lost) => push(0x57, 0, +lost)))
        stages.get(canvas)(body)
      } else if (op === 0x52) tell(...text.decode(body).split('\n'))
      else if (op === 0x53) raf ||= requestAnimationFrame(frame)
      else if (op === 0x54) canvas.style.cursor = text.decode(body)
      else if (!op) { cancelAnimationFrame(raf); tell('failed', 'it stopped') }
    }]
  }
  canvas.stop = () => life.abort()
  try {
    const { start } = await import('./browser.js')
    const app = await start(canvas.dataset.module, [stage])
    if (signal.aborted) return app.stop()
    canvas.stop = () => { life.abort(); app.stop() }
    modules.set(canvas, (bytes) => push(0x51, 0, 0, bytes))
  } catch (error) {
    console.error(error)
    return tell('failed', String(error))
  }
  const pen = new OffscreenCanvas(1, 1).getContext('2d'), widths = []
  pen.fontKerning = 'none'
  for (const weight of [400, 700]) {
    pen.font = `${weight} 100px ${getComputedStyle(canvas).fontFamily}`
    for (let c = 32; c < 127; c++) widths.push(pen.measureText(String.fromCharCode(c)).width / 100)
  }
  push(0x56, 0, 0, floats(...widths))
  const less = matchMedia('(prefers-reduced-motion: reduce)'), motion = () => push(0x55, 0, +less.matches)
  less.addEventListener('change', motion, { signal })
  motion()
  const size = new ResizeObserver(([{ contentRect: r }]) => push(0x54, 0, 0, floats(r.width, r.height, devicePixelRatio)))
  size.observe(canvas)
  signal.addEventListener('abort', () => size.disconnect())
  for (const [name, what] of [['move', 0], ['down', 1], ['up', 2], ['leave', 3], ['cancel', 3]]) {
    canvas.addEventListener('pointer' + name, (event) => {
      if (what === 1) { if (event.button) return; canvas.setPointerCapture(event.pointerId) }
      push(0x52, 0, what, floats(event.offsetX, event.offsetY))
    }, { signal })
  }
}
export const destroyed = (canvas) => canvas.stop?.()
