// Host file for `browser.IndexedDb`. Every request is one transaction.
import { bytes, plug, text, wanted } from './browser.js'
const CODES = { SecurityError: 1, QuotaExceededError: 2, VersionError: 3 }

export const indexedDb = (push) => {
  const dbs = new Map() // id -> a database, or the error code once it is gone
  const fail = (id, e, other = 4) => push(0x24, id, CODES[e?.name] ?? other, bytes(String(e?.message ?? e)))

  const open = (id, version, [name, ...tables]) => {
    const q = indexedDB.open(text(name), version)
    q.onupgradeneeded = () => { for (const t of tables.map(text)) if (!q.result.objectStoreNames.contains(t)) q.result.createObjectStore(t) }
    q.onblocked = () => push(0x25, id)
    q.onerror = () => fail(id, q.error, 1)
    q.onsuccess = () => {
      const db = q.result, lose = (code) => { dbs.set(id, code); push(0x26, id, code, bytes('the browser closed the database')) }
      dbs.set(id, db)
      // Lets the other tab go on. `newVersion` is null when it deletes the database.
      db.onversionchange = (e) => { db.close(); lose(e.newVersion ? 3 : 4) }
      db.onclose = () => lose(4)
      push(0x21, id, id)
    }
  }
  const get = (id, db, [table, key]) => {
    const t = text(table), q = db.transaction(t).objectStore(t).get(text(key))
    q.onsuccess = () => q.result ? push(0x22, id, 1, q.result) : push(0x22, id)
    q.onerror = () => fail(id, q.error)
  }
  // Four parts for each change: what to do, table, key, value.
  const write = (id, db, parts) => {
    const all = []
    for (let i = 0; i < parts.length; i += 4) all.push([parts[i].length, text(parts[i + 1]), text(parts[i + 2]), parts[i + 3]])
    if (!all.length) return push(0x23, id)
    const tx = db.transaction([...new Set(all.map((c) => c[1]))], 'readwrite')
    tx.oncomplete = () => push(0x23, id)
    tx.onabort = () => fail(id, tx.error)
    for (const [put, table, key, value] of all) put ? tx.objectStore(table).put(value, key) : tx.objectStore(table).delete(key)
  }

  return [2, (op, id, arg, body) => {
    if (!op) return dbs.forEach((db) => db.close?.())
    // The browser reads these later, so they can't stay in the module's memory.
    const v = new DataView(body.buffer, body.byteOffset, body.length), parts = []
    for (let i = 0; i < body.length;) { const n = v.getUint32(i, true); parts.push(body.slice(i + 4, i += 4 + n)) }
    const db = dbs.get(arg)
    try {
      if (op === 0x21) open(id, arg, parts)
      else if (!db?.close) push(0x24, id, db ?? 4, bytes('the database is not open'))
      else (op === 0x22 ? get : write)(id, db, parts)
    } catch (e) { fail(id, e, op === 0x21 ? 1 : 4) }
  }]
}

if (wanted(import.meta)) plug([indexedDb])
