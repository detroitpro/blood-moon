# browser.native

Runs the WebSockets of a [`browser`](../browser) program without a browser, on real sockets. The program doesn't change: it uses the layer `browser.WebSocket.Live(mail)`, and this package does what `websocket.js` does in a page. It is for tests against a real server, bots and load tests. We keep 2,000 connections open with it.

## Install

```sh
blood toolchain use 0.0.27
blood pkg add github:detroitpro/blood-moon@v0.1.1 --path packages/browser
blood pkg add github:detroitpro/blood-moon@v0.1.1 --name browser.native --path packages/browser_native
```

The second one answers with the capabilities to allow, because it opens sockets. The `package.blood` in the README of [`rooms`](../rooms) has them.

## Example

Says hello to a server on this machine, and gives back the first answer.

```blood
fn greet(port: u16) -> str needs { std.sys.Clock, std.sys.Net, std.sys.Poll, std.sys.Random } fails { std.sys.IoError, std.os.Errno } {
    let mail = browser.Mailbox.open()
    defer browser.Mailbox.close(mail)
    let host = browser.native.open(port)?
    defer host.close()
    provide { browser.WebSocket.Live(mail) } {
        let socket = browser.WebSocket.open("/live", 0)
        loop {
            host.turn(mail, 1000)?
            while browser.WebSocket.next() is .Some(e) {
                match e {
                    .Opened { .. } => { let _ = browser.WebSocket.send_text(socket, "hello") }
                    .Text { text, .. } => return text.clone()
                    .Closed { .. } => return "nobody is there"
                    _ => {}
                }
            }
        }
    }
}
```

`turn` does what the program asked for, waits up to so many milliseconds, and puts what happened into the mailbox. `break_socket` breaks a connection as a bad network would.

## Limits

- Every socket connects to one port on this machine, whatever its address.
- No TLS, no IndexedDB, no workers.

## Licence

MIT, in [LICENSE](../LICENSE).
