# browser

WebSocket, IndexedDB and Web Workers for Blood programs that run in a web page. Your code makes ordinary service calls and reads typed events. The compiled module has no WebAssembly imports, so it also works inside [blood-web](https://github.com/anomalyco/blood-web), which refuses modules that have any.

Tested with Blood 0.0.26 in Chrome 158 and Firefox 162.

## Install

```sh
blood new visits && cd visits
blood toolchain use 0.0.26
blood pkg add github:detroitpro/blood-moon@v0.1.1 --path packages/browser
```

The package has a small JavaScript file for each browser feature. After `blood pkg add`, `blood pkg info browser` says after `cached:` where they are, in the folder `host`.

## A whole page

It counts how often you open it, and still knows that after you close the browser. Three files, in the folder that `blood new` made. Delete its `main.blood`.

`package.blood`

```blood
Package {
    name: "visits"
    toolchain: "0.0.26"
    src: "."
    entry: "visits.root"
    deps: [Dep { name: "browser", source: .Git { url: "https://github.com/detroitpro/blood-moon", tag: "v0.1.1", path: "packages/browser" }, caps: [] }]
    caps: []
    ffi: Ffi { symbols: ["app_*"] }
}
```

`visits.blood`

```blood
namespace visits

@derive(Copy) struct App { mail: u64, db: browser.Database, count: u64, trouble: bool }

/// Reads the number when the database is open, and stores one more when the number is here.
fn on_store(mut a: App, e: browser.StoreEvent) needs { browser.IndexedDb } {
    match e {
        .Opened { db, .. } => { a.db = db; let _ = browser.IndexedDb.get(db, "visits", "count") }
        .Read { value, .. } => {
            // The first time there is nothing.
            let before = if value is .Some(v) { std.num.parse_u64(std.text.from_utf8_lossy(v)) ?? 0 } else { 0 }
            a.count = before + 1
            let _ = browser.IndexedDb.write(a.db, [.Put { table: "visits", key: "count", value: std.bytes.of_str("${a.count}") }])
        }
        .Failed { .. } | .Lost { .. } => a.trouble = true
        .Written { .. } | .Blocked { .. } => {}
    }
}

/// The page calls this once. It returns your app's handle.
@export("app_open")
pub fn app_open(_arg: [u8]) -> u64 {
    let mail = browser.Mailbox.open()
    provide { browser.IndexedDb.Live(mail) } { let _ = browser.IndexedDb.open("visits", 1, ["visits"]) }
    std.hot.box_new(App { mail, db: browser.Database { id: 0 }, count: 0, trouble: false })
}

/// The page calls this whenever something has happened.
@export("app_pump")
pub fn app_pump(handle: u64, events: [u8], mut out: [u8]) -> u32 {
    let .Some(a) = std.hot.try_box_take<App>(handle) else { return 0 }
    let mail = a.mail
    browser.Mailbox.receive(mail, events)
    provide { browser.IndexedDb.Live(mail) } {
        while browser.IndexedDb.next() is .Some(e) { on_store(mut a, e) }
    }
    let _ = std.hot.try_box_put<App>(handle, move a)
    browser.Mailbox.take_into(mail, mut out)
}

/// An export of your own: how often you were here, or 0 when that can't be stored.
@export("app_count")
pub fn app_count(handle: u64) -> u32 { std.hot.try_with_box(handle, |a: App| -> u32 { if a.trouble { 0 } else { a.count.to_u32() } }) ?? 0 }

/// The build starts here. It keeps the exports in the module.
@export("app_root")
pub fn root() -> u32 { 1 }

test "the second visit is counted after the first" {
    provide { browser.IndexedDb.Memory } {
        for visit in 1..=2u64 {
            let a = App { mail: 0, db: browser.Database { id: 0 }, count: 0, trouble: false }
            let _ = browser.IndexedDb.open("visits", 1, ["visits"])
            while browser.IndexedDb.next() is .Some(e) { on_store(mut a, e) }
            assert a.count == visit && !a.trouble
        }
    }
}
```

`index.html`

```html
<!doctype html>
<meta charset="utf-8">
<title>Visits</title>
<p>You were here <b id="count">0</b> times.</p>
<script type="module">
import { start } from './browser.js'
import { indexedDb } from './indexeddb.js'
const app = await start('visits.wasm', [indexedDb])
setInterval(() => { document.getElementById('count').textContent = app.exports.app_count(app.handle) }, 100)
</script>
```

Build it, and put the host files beside the page:

```sh
blood pkg lock
blood test
blood build visits.root -o visits.wasm --emit cdylib --target wasm32-unknown-unknown --opt z --lto full
cp "$(blood pkg info browser | sed -n 's/^ *cached: //p')"/host/{browser,indexeddb}.js .
python3 -m http.server 8000
```

Open <http://localhost:8000> and load it a few times. Any file server will do that sends `.wasm` files as `application/wasm`.

If a call to an export of your own uses a service, call `app.pump()` after it.

## How it works

A call returns at once, often with an id. Its answer arrives later as an event. When the page has news it calls your module, and you read each service with `next()` until it says `.None`. Nothing suspends, and there are no callbacks.

Calls and events travel as bytes through a **mailbox**, which you keep in your app's state.

## The services

**WebSocket.** `open(url, delay_ms)`, `send_text`, `send`, `close`, `next`. The page needs `webSocket` from `websocket.js`. This is all it takes to stay connected:

```blood
fn on_socket(mut a: App, e: browser.SocketEvent) needs { browser.WebSocket } {
    match e {
        .Opened { socket } => { a.tries = 0; let _ = browser.WebSocket.send_text(socket, "hello") }
        .Text { .. } | .Binary { .. } => a.count += 1
        .Closed { .. } => {
            a.tries += 1
            a.socket = browser.WebSocket.open("/echo", std.num.min(a.tries * 250, 5000))
        }
        .Full { .. } | .Drained { .. } => {}
    }
}

/// Call it whenever the page has news.
fn pump(mut a: App) needs { browser.WebSocket } { while browser.WebSocket.next() is .Some(e) { on_socket(mut a, e) } }
```

- `Closed` is the last event of every socket. A connection that never opened gives only that.
- When over 1 MiB waits to be sent, you get `Full` once, and `send` answers `Full` without taking the message. `Drained` says when to go on.
- `close` answers at once, even when the network is dead.
- **A browser can take minutes to notice a dead network.** Let the server say something every few seconds, and connect again when it goes silent. Pings don't help: a page can't see them.
- For a server that does all this, see [`rooms`](../rooms).

**IndexedDb.** `open(name, version, tables)`, `get`, `write`, `next`. Keys are text, values are bytes. The page needs `indexedDb` from `indexeddb.js`.

- Every request ends in exactly one of `Opened`, `Read`, `Written` or `Failed`.
- `write` takes a batch and stores all of it or none.
- `Blocked` means another tab still uses the old version. `Opened` follows when it lets go.
- When another tab upgrades the database, you get `Lost` with `Outdated`, and later requests fail with `Outdated`. Ask the user to reload.
- `Written` means the browser has it. A power cut in the next moments can still lose it.

**Workers.** `spawn(module_url)`, `post`, `terminate`, `next`. The page needs `workers` from `workers.js`. The module inside the worker uses `WorkerPort` and exports `app_open` and `app_pump` like a page: see [`examples/browser_worker`](../../examples/browser_worker/browser_worker.blood).

- `Failed` means the module could not load or has crashed. The page has already ended that worker; spawn a new one.

If a host file isn't loaded, the first call to its service fails and says so.

## Testing your app

Each service has a `Memory` layer that needs no browser, and a `TestControl` that plays the other side. They run the same code as the real ones, except for the page.

```blood
test "the app connects again after a drop" {
    provide { browser.WebSocket.Memory } {
        let a = App { socket: browser.WebSocket.open("/echo", 0), tries: 0, count: 0 }
        let first = a.socket
        browser.WebSocket.TestControl.accept(first)
        pump(mut a)
        assert browser.WebSocket.TestControl.sent(first) == [std.bytes.of_str("hello")]
        browser.WebSocket.TestControl.drop_connection(first, 1006)
        pump(mut a)
        assert a.socket != first
    }
}
```

`Workers.Memory(answer)` runs your function in place of the worker.

## Inside blood-web

[`examples/browser_island`](../../examples/browser_island/browser_island.blood) is a complete island with a socket, a database and a worker. It needs three things.

1. blood-web's `blood-dom.js` drops commands that it doesn't know, without an error. Put these lines in the `default:` case of `onCmd`, tested with blood-web at `49f7dca595`. They pass on only the command numbers that the page took:

   ```js
   const fn = getCaps()?.commands?.[kind];
   if (typeof fn === "function") fn(root, reqId, payload, notify, (f) => cleanups.push(f));
   ```

2. Load the host files before `blood-dom.js`. With `#plug` they need no script of your own:

   ```html
   <script type="module" src="websocket.js#plug"></script>
   <script type="module" src="blood-dom.js"></script>
   ```

3. After every turn that may have made a call, hand the mailbox over. In `bw_notify`, when `kind == browser.WEB_NOTICE`, pass the payload to `browser.Mailbox.receive` and read the events.

   ```blood
   fn hand_over(s: State, mut c: web.Cmds<Msg>) { c.push_host_bin(browser.WEB_COMMAND, 0, browser.Mailbox.take(s.mail)) }
   ```

Each island has its own connections, and closing it closes them.

**Every island on the page can use what you plug in.** An island is code you trust, like any script: blood-web lets it put raw HTML on the page and fetch from your server. Don't load one from somebody you wouldn't take a script from.

## Size

| Host file | Bytes | gzip |
| --- | ---: | ---: |
| `browser.js`, always | 3,916 | 1,747 |
| `websocket.js` | 1,748 | 814 |
| `indexeddb.js` | 2,695 | 1,216 |
| `workers.js` | 1,269 | 646 |

The example above is 39 kB of WASM, 17 kB gzip.

## Limits

- One mailbox belongs to one thread.
- `blood build` refuses a slice of a `str` as an argument of these calls, though `blood check` accepts it ([#7543](https://github.com/anomalyco/blood/issues/7543)). Pass `line[2..5].clone()`.
- After a crash in your module the page stays up, but the module gets no more events.
- A worker has WebAssembly's usual stack of about 1 MiB. For more, set `BLOOD_WASM_LD` to a program that runs `wasm-ld` with `-z stack-size=16777216` added.
- Not here: service workers, cursors and indexes, shared workers, typed messages, timers, and choosing a WebSocket subprotocol.
- Not tested: Safari, phones.

## Licence

MIT, in [LICENSE](../LICENSE).
