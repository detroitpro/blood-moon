# browser.native

Runs the WebSockets of a [`browser`](../browser) program without a browser, on real sockets. The program doesn't change: it uses the layer `browser.WebSocket.Live(mail)`, and this package does what `websocket.js` does in a page.

It is for tests against a real server, bots and load tests. [`apps/robots`](../../apps/robots/robots.blood) keeps 2,000 connections open with it.

```blood
let mail = browser.Mailbox.open()
defer browser.Mailbox.close(mail)
let host = browser.native.open(8790)?
defer host.close()
provide { browser.WebSocket.Live(mail) } {
    let socket = browser.WebSocket.open("/live", 0)
    while true {
        host.turn(mail, 1000)?
        while browser.WebSocket.next() is .Some(e) { /* as in a page */ }
    }
}
```

`turn` does what the program asked for, waits up to so many milliseconds, and puts what happened into the mailbox. `break_socket` breaks a connection as a bad network would.

**Limits:** every socket connects to one port on this machine, whatever its address. No TLS, no IndexedDB, no workers.
