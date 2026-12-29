// Carries bytes between a Blood module and the browser features it uses. mailbox.blood describes the frames.
const te = new TextEncoder(), td = new TextDecoder('utf-8', { ignoreBOM: true }), none = new Uint8Array(0)
export const bytes = (s) => te.encode(s), text = (b) => td.decode(b)

// A feature is `(push) => [number, run]`. `run(op, id, arg, body)` copies `body` if it keeps it. Op 0 ends everything.
const connect = (features, deliver) => {
  const push = (op, id, arg = 0, body = none) => {
    const f = new Uint8Array(13 + body.length), v = new DataView(f.buffer)
    v.setUint32(0, body.length, true); f[4] = op; v.setUint32(5, id, true); v.setUint32(9, arg, true)
    f.set(body, 13)
    deliver(f)
  }
  const all = new Map(features.map((f) => f(push)))
  return {
    stop() { for (const run of all.values()) run(0) },
    // Nothing here throws into the caller. A call that starts something and can't answers `op | 15`.
    run(calls) {
      const v = new DataView(calls.buffer, calls.byteOffset, calls.length)
      for (let i = 0, end; i < calls.length; i = end) {
        const op = calls[i + 4], id = v.getUint32(i + 5, true)
        end = i + 13 + v.getUint32(i, true)
        try {
          const run = all.get(op >> 4)
          if (!run) throw new Error(`browser: no host file is loaded for feature ${op >> 4}`)
          run(op, id, v.getUint32(i + 9, true), calls.subarray(i + 13, end))
        } catch (e) {
          console.error(e)
          if ((op & 15) === 1) push(op | 15, id, 0, bytes(String(e)))
        }
      }
    },
  }
}

// Runs a module that has no framework. It exports `app_open` and `app_pump`; the README shows both.
export const start = async (url, features = [], arg = '') => {
  let ex, handle, out, cap = 4096, busy = false
  const queue = []
  const lend = (b, f) => {
    const n = b.length, p = n && ex.blood_alloc(n, 16) >>> 0
    if (n) new Uint8Array(ex.memory.buffer, p, n).set(b)
    try { return f(p, n) } finally { if (n) ex.blood_free(p, n) }
  }
  const turn = (events) => {
    out ??= ex.blood_alloc(cap, 16) >>> 0
    let n = lend(events, (p, len) => ex.app_pump(handle, p, len, out, cap)) >>> 0
    if (n > cap) {
      ex.blood_free(out, cap)
      out = ex.blood_alloc(cap = n, 16) >>> 0
      n = ex.app_pump(handle, 0, 0, out, cap) >>> 0
    }
    return new Uint8Array(ex.memory.buffer, out, n)
  }
  // Events that arrive during a turn wait for it. After a crash the module gets nothing more.
  const deliver = (frame) => {
    queue.push(frame)
    if (busy || handle === undefined) return
    busy = true
    try { while (queue.length) page.run(turn(queue.shift())) } catch (e) { handle = undefined; page.stop(); throw e } finally { busy = false }
  }
  const page = connect(features, deliver)
  const { instance } = await WebAssembly.instantiateStreaming(fetch(url), {})
  ex = instance.exports
  ex.__wasm_call_ctors?.()
  handle = lend(bytes(arg), (p, n) => ex.app_open(p, n))
  deliver(none)
  // After calling an export of your own, call `pump` so that what it asked for is done.
  return { exports: ex, handle, pump: () => deliver(none), stop: page.stop }
}

// For blood-web. Call it before the island mounts. Each island gets its own sockets, databases and workers.
// A page without a script of its own loads the files as `websocket.js#plug`, before blood-dom.js.
const plugged = []
export const plug = (features) => {
  if (plugged.push(...features) > features.length) return
  const caps = globalThis.__bw_caps ??= {}, next = caps.other, islands = new WeakMap()
  caps.other = (kind, id, payload, notify, onClose) => {
    if (kind !== 200) return next?.(kind, id, payload, notify, onClose)
    let page = islands.get(notify)
    if (!page) {
      islands.set(notify, page = connect(plugged, (frame) => notify(1000, 0, frame)))
      onClose(page.stop)
    }
    page.run(payload)
  }
}
// True for a file that was loaded as `file.js#plug`.
export const wanted = (meta) => meta.url.endsWith('#plug')
