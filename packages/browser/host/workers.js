// Host file for `browser.Workers`. The same file is the script of each worker, for `browser.WorkerPort`.
import { bytes, plug, start, text, wanted } from './browser.js'

export const workers = (push) => {
  const all = new Map()
  const end = (id) => { all.get(id)?.terminate(); return all.delete(id) }
  return [3, (op, id, arg, body) => {
    if (op === 0x31) {
      const w = new Worker(import.meta.url, { type: 'module', name: new URL(text(body), location.href).href })
      all.set(id, w)
      w.onmessage = (e) => { if (all.has(id)) push(0x31, id, 0, e.data) }
      w.onerror = (e) => { e.preventDefault(); if (end(id)) push(0x3f, id, 0, bytes(e.message || 'the worker could not load')) }
    } else if (op === 0x32) {
      const b = body.slice()
      all.get(id)?.postMessage(b, [b.buffer])
    } else if (op) end(id)
    else [...all.keys()].forEach(end)
  }]
}

// An error thrown from a timer reaches the page's `onerror`; a rejected promise would not.
if (typeof document === 'undefined') start(self.name, [(push) => {
  onmessage = (e) => push(0x41, 0, 0, e.data)
  return [4, (op, id, arg, body) => { const b = body.slice(); postMessage(b, [b.buffer]) }]
}]).catch((e) => setTimeout(() => { throw e }))
else if (wanted(import.meta)) plug([workers])
