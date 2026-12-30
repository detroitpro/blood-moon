# rooms.client

The page's half of [`rooms`](../rooms): it keeps one seat's view right while the connection comes and goes. It knows no web framework, and works in a page through [`browser`](../browser) and in a native program through [`browser.native`](../browser_native).

## Install

```sh
blood toolchain use 0.0.27
blood pkg add github:detroitpro/blood-moon@v0.1.1 --name rooms.client --path packages/rooms_client
blood pkg add github:detroitpro/blood-moon@v0.1.1 --path packages/browser
```

## Example

A player for the terminal, from the game in the README of [`rooms`](../rooms). `args` are the room, the seat and its key.

```blood
let c = rooms.client.Client.new(rooms.client.Place { room: std.num.parse_u64(args[1])?, seat, key: std.enc.hex_decode_vec(args[3])? })
let mail = browser.Mailbox.open()
defer browser.Mailbox.close(mail)
let host = browser.native.open(8791)?
defer host.close()
let luck = std.rand.seeded(std.sys.Clock.now() + seat.to_u64())
let next_tick = std.sys.Clock.now() + 1_000_000_000
provide { browser.WebSocket.Live(mail) } {
    c.start()
    while true {
        host.turn(mail, 1000)?
        c.listen()
        if std.sys.Clock.now() >= next_tick { next_tick += 1_000_000_000; c.tick() }
        while c.next() is .Some(e) {
            match e {
                .Whole { view: v } | .News(v) => {
                    std.sys.Stdio.eprintln("I have ${v[0]}, they have ${v[1]}")
                    if v[4] == NOTHING { let _ = c.act([luck.below(3).to_u8()]) }
                }
                .Stage { stage, why } => { if stage is .Over { std.sys.Stdio.eprintln("Over: $why"); return } }
                .Ended(why) => { std.sys.Stdio.eprintln("The connection is over: $why"); return }
                _ => {}
            }
        }
    }
}
```

In a page the browser does the part of `host`. Call `listen` whenever the page has news, and `tick` once a second.

| Call | What it does |
| --- | --- |
| `start`, `stop` | Joins, and leaves |
| `listen` | Takes what the socket brought |
| `tick` | Once a second: notices silence, and tries again |
| `act` | Sends what the player does. False when that isn't possible now |
| `next` | What happened, oldest first: `Whole`, `News`, `Stage`, `Refused`, `Here`, `Times`, `Note`, `Ended` |

What each of them promises is in the README of [`rooms`](../rooms#the-page).

## Limits

- One act at a time. The next one waits for the answer.
- It keeps nothing when the page is closed. Loading it again costs one whole view.

## Licence

MIT, in [LICENSE](../LICENSE).
