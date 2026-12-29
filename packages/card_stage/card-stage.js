// The browser half of card_stage. Blood says what to draw (frame.blood); this file owns what only a page can reach:
// the WebGL2 context, the size of the canvas, and images, which go from the decoder to the GPU without entering WASM.
// It draws when a message, an image or a new size arrives. There is no frame loop.
const HEADER = 20, CARD = 48, LEVELS = 4, UPLOAD_MS = 4
const text = new TextDecoder()
const stages = new WeakMap()

// onLost(true) means nothing can be drawn: no WebGL2, or the GPU went away. onLost(false) means it is back.
export function drawStage(canvas, bytes, onLost) {
  let stage = stages.get(canvas)
  if (!stage) stages.set(canvas, stage = open(canvas, onLost))
  stage(bytes)
}

// blood-web hands the bytes of `Cmds.gpu_owned` to this hook.
;(globalThis.__bw_caps ??= {}).gpu ??= drawStage

function open(canvas, onLost) {
  const gl = canvas.getContext('webgl2', { antialias: false, depth: false })
  if (!gl) { onLost?.(true); return () => {} }
  let setup, urls = [], table, cards, count = 0      // what Blood sent, kept to start again after a loss
  let program, texture, layers, uniforms, blit, life // what lives on the GPU
  let ready = [], raf = 0

  function build() {
    const [vertex, fragment, width, height, images] = setup
    program = gl.createProgram()
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(type)
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
      throw new Error('card-stage: ' + gl.getProgramInfoLog(program) + gl.getAttachedShaders(program).map((s) => gl.getShaderInfoLog(s)).join('\n'))
    }
    gl.useProgram(program)
    uniforms = ['u_canvas', 'u_table'].map((name) => gl.getUniformLocation(program, name))
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    for (const [at, size, type, offset] of [[0, 4, gl.FLOAT, 0], [1, 4, gl.FLOAT, 16], [2, 2, gl.FLOAT, 32], [3, 4, gl.UNSIGNED_BYTE, 40], [4, 4, gl.UNSIGNED_BYTE, 44]]) {
      gl.enableVertexAttribArray(at)
      gl.vertexAttribPointer(at, size, type, type !== gl.FLOAT, CARD, offset)
      gl.vertexAttribDivisor(at, 1)
    }
    layers = Math.min(+images, gl.getParameter(gl.MAX_ARRAY_TEXTURE_LAYERS))
    if (layers < images) console.warn(`card-stage: this GPU holds ${layers} of ${images} images`)
    texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, texture)
    gl.texStorage3D(gl.TEXTURE_2D_ARRAY, LEVELS, gl.RGBA8, +width, +height, layers)
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    blit = [gl.createFramebuffer(), gl.createFramebuffer()]
    life = new AbortController()
    urls.forEach(load)
  }

  async function load(url, layer) {
    if (layer >= layers) return
    const { signal } = life, resizeWidth = +setup[2], resizeHeight = +setup[3]
    try {
      const reply = await fetch(url, { signal })     // CORS, without cookies for other sites: the same as crossorigin="anonymous"
      if (!reply.ok) throw new Error(reply.status)
      const options = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }
      const blob = await reply.blob()
      let image = await createImageBitmap(blob, options)
      if (image.width !== resizeWidth || image.height !== resizeHeight) image = await createImageBitmap(image, { ...options, resizeWidth, resizeHeight, resizeQuality: 'high' })
      if (signal.aborted) return
      ready.push([layer, image])
      raf ||= requestAnimationFrame(upload)
    } catch (error) {
      if (!signal.aborted) console.warn(`card-stage: ${url} did not load:`, error)
    }
  }

  // A few milliseconds of images per frame, so a drag stays smooth while they arrive.
  function upload() {
    raf = 0
    const [width, height] = [+setup[2], +setup[3]], until = performance.now() + UPLOAD_MS
    while (ready.length && performance.now() < until) {
      const [layer, image] = ready.shift()
      gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, layer, width, height, 1, gl.RGBA, gl.UNSIGNED_BYTE, image)
      image.close()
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
    if (ready.length) raf = requestAnimationFrame(upload)
  }

  function draw() {
    if (!setup || gl.isContextLost()) return
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform2f(uniforms[0], canvas.width, canvas.height)
    gl.uniform3fv(uniforms[1], table)
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count)
  }

  function stop() {
    life?.abort()
    cancelAnimationFrame(raf)
    raf = 0
    for (const [, image] of ready.splice(0)) image.close()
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
    draw()
    onLost?.(false)
  })

  return (bytes) => {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
    if (view.getUint32(0, true) !== 0x31545343) throw new Error('card-stage: not a CST1 message')
    table = [4, 8, 12].map((at) => view.getFloat32(at, true))
    const start = HEADER + view.getUint32(16, true)
    const news = start > HEADER ? text.decode(bytes.subarray(HEADER, start)).split('\0') : []
    cards = bytes.slice(start)
    count = cards.byteLength / CARD
    if (news[0]) {                                   // a start or a restart; otherwise the text begins with a separator
      stop()
      if (setup && !gl.isContextLost()) { gl.deleteProgram(program); gl.deleteTexture(texture) }
      setup = news.splice(0, 5)
      urls = news
      if (!gl.isContextLost()) build()
    } else if (!setup) return                        // a new canvas that Blood does not know about yet
    else if (news.length) {
      const first = urls.length
      urls.push(...news.slice(1))
      if (!gl.isContextLost()) urls.slice(first).forEach((url, i) => load(url, first + i))
    }
    if (!gl.isContextLost()) gl.bufferData(gl.ARRAY_BUFFER, cards, gl.DYNAMIC_DRAW)
    draw()
  }
}
