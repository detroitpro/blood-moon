// Host file for `browser.WebSocket`.
import { bytes, plug, text, wanted } from './browser.js'
const LIMIT = 1 << 20

export const webSocket = (push) => {
  const all = new Map() // id -> a socket, or the timer that will open one
  const connect = (id, url) => {
    let s
    const end = (code, reason) => { if (all.delete(id)) push(0x14, id, code, bytes(reason)) }
    try { s = new WebSocket(new URL(url, location.href.replace(/^http/, 'ws'))) } catch (e) { return end(1006, String(e)) }
    s.binaryType = 'arraybuffer'
    all.set(id, s)
    s.onopen = () => push(0x11, id)
    s.onmessage = ({ data }) => typeof data === 'string' ? push(0x12, id, 0, bytes(data)) : push(0x13, id, 0, new Uint8Array(data))
    s.onclose = (e) => end(e.code, e.reason)
  }
  // Says so once when the backlog is half gone.
  const watch = (id, s) => {
    if (all.get(id) !== s) return
    if (s.bufferedAmount > LIMIT / 2) return setTimeout(watch, 20, id, s)
    s.full = false
    push(0x16, id)
  }
  const fill = (id, s) => { if (!s.full) { s.full = true; watch(id, s) } }
  const close = (id) => {
    const s = all.get(id)
    if (!all.delete(id)) return
    if (s.close) { s.onmessage = null; s.close(1000) } else clearTimeout(s)
    push(0x14, id, 1000)
  }
  return [1, (op, id, arg, body) => {
    const s = all.get(id)
    if (op === 0x11) all.set(id, setTimeout(connect, arg, id, text(body)))
    else if (op === 0x14) close(id)
    else if (!op) [...all.keys()].forEach(close)
    else if (s?.readyState !== 1) return
    else if (op === 0x15) fill(id, s)
    else {
      s.send(op === 0x12 ? text(body) : body)
      if (s.bufferedAmount > LIMIT && !s.full) { push(0x15, id); fill(id, s) }
    }
  }]
}

if (wanted(import.meta)) plug([webSocket])
