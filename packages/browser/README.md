# browser

WebSocket, IndexedDB and Web Workers for Blood programs that run in a web page. Your code makes ordinary service calls and reads typed events. The compiled module has no WebAssembly imports, so it also works inside [blood-web](https://github.com/anomalyco/blood-web), which refuses modules that have any.

Tested with Blood 0.0.26 in Chrome 158 and Firefox 162.

## How it works

A call returns at once, often with an id. Its answer arrives later as an event. When the page has news it calls your module, and you read each service with `next()` until it says `.None`. Nothing suspends, and there are no callbacks.

Calls and events travel as bytes through a **mailbox**, which you keep in your app's state.

## A page without a framework

Three files. This one connects, says hello, counts what comes back, and connects again when the connection drops.

`package.blood`

```blood
Package {
    name: "chat"
    src: "."
    entry: "chat.root"
    deps: [Dep { name: "browser", caps: [] }]
    caps: []
    ffi: Ffi { symbols: ["app_*"] }
}
```

`chat.blood`

```blood
namespace chat

@derive(Copy)
struct App { mail: u64, socket: browser.Socket, tries: u32, count: u32 }

fn on_socket(mut a: App, move e: browser.SocketEvent) needs { browser.WebSocket } {
    match move e {
        .Opened { socket } => { a.tries = 0; let _ = browser.WebSocket.send_text(socket, "hello") },
        .Text { .. } | .Binary { .. } => a.count += 1,
        .Closed { .. } => {
            a.tries += 1
            a.socket = browser.WebSocket.open("/echo", std.num.min(a.tries * 250, 5000))
        },
        .Full { .. } | .Drained { .. } => {},
    }
}

/// The page calls this once. It returns your app's handle.
@export("app_open")
pub fn app_open(_arg: [u8]) -> u64 {
    let mail = browser.Mailbox.open()
    provide { browser.WebSocket.Live(mail) } {
        std.hot.box_new(App { mail, socket: browser.WebSocket.open("/echo", 0), tries: 0, count: 0 })
    }
}

/// The page calls this whenever something has happened.
@export("app_pump")
pub fn app_pump(handle: u64, events: [u8], mut out: [u8]) -> u32 {
    let .Some(a) = std.hot.try_box_take<App>(handle) else { return 0 }
    let mail = a.mail
    browser.Mailbox.receive(mail, events)
    provide { browser.WebSocket.Live(mail) } {
        while browser.WebSocket.next() is .Some(e) { on_socket(mut a, move e) }
    }
    let _ = std.hot.try_box_put<App>(handle, move a)
    browser.Mailbox.take_into(mail, mut out)
}

/// An export of your own.
@export("app_count")
pub fn app_count(handle: u64) -> u32 { std.hot.try_with_box(handle, |a: App| -> u32 { a.count }) ?? 0 }

/// The build starts here. It keeps the exports in the module.
@export("app_root")
pub fn root() -> u32 { 1 }
```

`index.html`

```html
<!doctype html>
<p id="count"></p>
<script type="module">
import { start } from './browser.js'
import { webSocket } from './websocket.js'
const app = await start('chat.wasm', [webSocket])
setInterval(() => { document.getElementById('count').textContent = app.exports.app_count(app.handle) }, 100)
</script>
```

Build it, and copy the host files you use from this package's `host/` folder next to the page. There is no build step for them.

```sh
blood build chat.root -o chat.wasm --emit cdylib --target wasm32-unknown-unknown --opt z --lto full
```

Your server must send `.wasm` files as `application/wasm`, and needs a WebSocket at `/echo`. If a call to an export of your own uses a service, call `app.pump()` after it.

## Inside blood-web

blood-web needs one extra line in its `blood-dom.js`, which hands unknown commands to the page:

```js
getCaps()?.other?.(kind, reqId, payload, notify, (f) => cleanups.push(f));
```

It goes in the `default:` case of `onCmd`. A patched copy at `49f7dca595` is in [`vendor/blood-web`](../../vendor/blood-web/VENDORED.md). Without the line, calls are dropped without an error.

In the page, load the host files before `blood-dom.js`. With `#plug` they need no script of your own:

```html
<script type="module" src="websocket.js#plug"></script>
<script type="module" src="blood-dom.js"></script>
```

In the island, after every turn that may have made a call:

```blood
c.push_host_bin(browser.WEB_COMMAND, 0, browser.Mailbox.take(s.mail))
```

And in `bw_notify`, when `kind == browser.WEB_NOTICE`, pass the payload to `browser.Mailbox.receive` and read the events. [`spikes/browser_island`](../../spikes/browser_island/browser_island.blood) is a complete island. Each island has its own connections, and closing it closes them.

## The services

**WebSocket.** `open(url, delay_ms)`, `send_text`, `send`, `close`, `next`.

- `Closed` is the last event of every socket. A connection that never opened gives only that.
- When over 1 MiB waits to be sent, you get `Full` once, and `send` answers `Full` without taking the message. `Drained` says when to go on.
- `close` answers at once, even when the network is dead.
- **A browser can take minutes to notice a dead network.** Let the server say something every few seconds, and connect again when it goes silent. Pings don't help: a page can't see them.

**IndexedDb.** `open(name, version, tables)`, `get`, `write`, `next`. Keys are text, values are bytes.

- Every request ends in exactly one of `Opened`, `Read`, `Written` or `Failed`.
- `write` takes a batch and stores all of it or none.
- `Blocked` means another tab still uses the old version. `Opened` follows when it lets go.
- When another tab upgrades the database, you get `Lost` with `Outdated`, and later requests fail with `Outdated`. Ask the user to reload.
- `Written` means the browser has it. A power cut in the next moments can still lose it.

**Workers.** `spawn(module_url)`, `post`, `terminate`, `next`. The module inside the worker uses `WorkerPort` and exports `app_open` and `app_pump` like a page ([example](../../spikes/browser_worker/browser_worker.blood)).

- `Failed` means the module could not load or has crashed. The page has already ended that worker; spawn a new one.

If a host file isn't loaded, the first call to its service fails and says so.

## Testing your app

Each service has a `Memory` layer that needs no browser, and a `TestControl` that plays the other side. They run the same code as the real ones, except for the page.

```blood
test "the app connects again after a drop" {
    provide { browser.WebSocket.Memory } {
        let first = browser.WebSocket.open("/echo", 0)
        browser.WebSocket.TestControl.accept(first)
        browser.WebSocket.TestControl.drop_connection(first, 1006)
        // Pump your app here, then look at what it sent.
        assert browser.WebSocket.TestControl.sent(first).is_empty()
    }
}
```

`Workers.Memory(answer)` runs your function in place of the worker.

## Size

| Host file | Bytes | gzip |
| --- | ---: | ---: |
| `browser.js`, always | 3,989 | 1,752 |
| `websocket.js` | 1,748 | 814 |
| `indexeddb.js` | 2,695 | 1,216 |
| `workers.js` | 1,269 | 646 |

The example above is 31 kB of WASM, 14 kB gzip.

## Limits

- One mailbox belongs to one thread.
- `blood build` refuses a slice of a `str` as an argument of any service call, though `blood check` accepts it. Pass `line[2..5].clone()`.
- After a crash in your module the page stays up, but the module gets no more events.
- A worker has WebAssembly's usual stack of about 1 MiB. For more, set `BLOOD_WASM_LD` to a program that runs `wasm-ld` with `-z stack-size=16777216` added.

**Left out:** service workers, cursors and indexes, shared workers, typed messages, timers, and choosing a WebSocket subprotocol. Not tested: Safari, phones.
