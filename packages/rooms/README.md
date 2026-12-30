# rooms

Rooms with seats for turn-based games, over WebSockets. Each player gets a private view. A player can lose their connection, load the page again, or sit through a restart of the server, and comes back to exactly the right game. Every move counts once.

It knows nothing about your game: moves, views and saves are bytes. It also knows no web framework.

> **For development only.** Blood is pre-alpha and its cryptography is unaudited. Don't put real users' data behind this.

Tested with Blood 0.0.26, Chrome 158 and Firefox 162.

## The parts

| Package | Folder | What it is |
| --- | --- | --- |
| `rooms` | `packages/rooms` | Pure: the `Game` trait, the room itself, and the messages |
| `rooms.server` | `packages/rooms_server` | Sockets, worker processes and the SQL tables |
| `rooms.client` | `packages/rooms_client` | One seat, for a page. Uses [`browser`](../browser) |
| `browser.native` | `packages/browser_native` | Runs `rooms.client` in a native program: for tests and bots |

## Install

```sh
blood new rps && cd rps
blood toolchain use 0.0.27
```

Then name the packages in `package.blood`, as the example below does. Blood asks you to allow each package what it uses, and the lines there are complete. In your own project `blood pkg add github:detroitpro/blood-moon@v0.1.1 --name rooms.server --path packages/rooms_server` prints what is still to add.

You need Clang 16 or newer, like every Blood program. Tested on Linux only.

## A whole game

Rock, paper, scissors for two, first to three. Nobody sees the other's choice before both have made one. Two files make the server and a player for the terminal. Put them in the folder that `blood new` made, and delete its `main.blood`.

`package.blood`

```blood
Package {
    name: "rps"
    toolchain: "0.0.27"
    src: "."
    entry: "rps.main"
    deps: [
        Dep { name: "rooms", source: .Git { url: "https://github.com/detroitpro/blood-moon", tag: "v0.1.1", path: "packages/rooms" }, caps: [] }
        Dep { name: "rooms.client", source: .Git { url: "https://github.com/detroitpro/blood-moon", tag: "v0.1.1", path: "packages/rooms_client" }, caps: [] }
        Dep { name: "rooms.server", source: .Git { url: "https://github.com/detroitpro/blood-moon", tag: "v0.1.1", path: "packages/rooms_server" }, caps: [.Clock, .Env, .Fs, .Net, .Process, .Random, .Scheduler, .Stdio] }
        Dep { name: "browser", source: .Git { url: "https://github.com/detroitpro/blood-moon", tag: "v0.1.1", path: "packages/browser" }, caps: [] }
        Dep { name: "browser.native", source: .Git { url: "https://github.com/detroitpro/blood-moon", tag: "v0.1.1", path: "packages/browser_native" }, caps: [.Clock, .Fs, .Net, .Process, .Random, .Scheduler] }
        Dep { name: "http", source: .Blood, caps: [.Clock, .Fs, .Net, .Process, .Random, .Scheduler] }
        Dep { name: "sql", source: .Blood, caps: [.Clock] }
        Dep { name: "sql.sqlite", source: .Blood, caps: [.Clock, .Fs, .Random, .Stdio] }
        // Only the packages above use these. Named here, they need no grants.
        Dep { name: "bsqlite", source: .Blood, caps: [.Clock, .Fs, .Random, .Stdio] }
        Dep { name: "schedule", source: .Blood, caps: [.Clock] }
        Dep { name: "tls", source: .Blood, caps: [.Fs] }
        Dep { name: "tls.io", source: .Blood, caps: [.Fs, .Net] }
    ]
    caps: [.Clock, .Env, .Fs, .Net, .Process, .Random, .Scheduler, .Stdio]
}
```

`rps.blood`

```blood
namespace rps

// ---- The game: 0 is rock, 1 is paper, 2 is scissors.

@derive(Copy) struct Rps { chosen: [u8; 2], wins: [u8; 2], last: [u8; 2] }
const NOTHING: u8 = 9

impl rooms.Game for Rps {
    fn start(_setup: [u8]) -> Rps fails { rooms.Unplayable } { Rps { chosen: [NOTHING, NOTHING], wins: [0, 0], last: [NOTHING, NOTHING] } }

    fn act(mut g: Rps, seat: u32, act: [u8]) -> rooms.Verdict {
        let me = seat.to_u64()
        if act.len() != 1 || act[0] > 2 || g.chosen[me] != NOTHING { return .Refused }
        g.chosen[me] = act[0]
        if g.chosen[1 - me] == NOTHING { return .Taken }
        let (a, b) = (g.chosen[0], g.chosen[1])
        g.last = g.chosen
        g.chosen = [NOTHING, NOTHING]
        if a != b { let winner: u64 = if (a + 3 - b) % 3 == 1 { 0 } else { 1 }; g.wins[winner] += 1 }
        if g.wins[0] == 3 || g.wins[1] == 3 { .Over("first to three") } else { .Taken }
    }

    /// The score, the last round, what this seat has chosen, and only whether the other one has.
    fn view(g: Rps, seat: u32) -> Vec<u8> {
        let me = seat.to_u64()
        [g.wins[me], g.wins[1 - me], g.last[me], g.last[1 - me], g.chosen[me], if g.chosen[1 - me] == NOTHING { 0 } else { 1 }]
    }

    fn save(g: Rps) -> Vec<u8> { [g.chosen[0], g.chosen[1], g.wins[0], g.wins[1], g.last[0], g.last[1]] }
    fn load(_setup: [u8], save: [u8]) -> Rps fails { rooms.Unplayable } {
        if save.len() != 6 { fail rooms.Unplayable { why: "a save of another version" } }
        Rps { chosen: [save[0], save[1]], wins: [save[2], save[3]], last: [save[4], save[5]] }
    }
}

// ---- The server: `rps serve`

/// Your own pages and API go here. `/open` makes a room and answers with a ticket for each seat.
layer Pages(server: view rooms.server.Server): http.Exchange needs { sql.Db, std.sys.Clock, std.sys.Random } {
    fn routes(mut b: http.RouterBuilder) fails { http.RouteConflict } { b.add(.Get, "/open", 1)? }
    fn handle(_meta: http.RequestMeta, mut req: http.Request, _body: http.CompletedBody) -> http.Outcome {
        if http.unmatched_response(req) is .Some(answer) { return .Reply(answer) }
        let made: Option<str> = try open_table(server)
        .Reply(if made is .Some(tickets) { http.Response.text(200, tickets) } else { http.Response.status(500) })
    }
}

/// In a real app the second player joins by a link with `made.invite`, and that request calls `take_seat`.
fn open_table(server: rooms.server.Server) -> str needs { sql.Db, std.sys.Clock, std.sys.Random } fails { sql.Error, std.os.Errno } {
    let made = rooms.server.open_room(2, .None)?
    let .Ok(second) = rooms.server.take_seat(made.ticket.room, made.invite, .None)? else { fail .NotFound }
    // Everyone is here. This game needs no setup.
    let _ = rooms.server.ready(made.ticket.room, [])?
    server.ring(made.ticket.room)
    "${made.ticket.room} 0 ${std.enc.hex_str(made.ticket.key)}\n${second.room} 1 ${std.enc.hex_str(second.key)}\n"
}

fn serve() needs { std.sys.Clock, std.sys.Fs, std.sys.Net, std.sys.Poll, std.sys.Process, std.sys.Random, std.sys.Stdio, std.tasks.Tasks, std.Log } fails { std.sys.IoError, sql.Error, http.RouteConflict } {
    let server = rooms.server.open(2)?
    defer server.close()
    provide { sql.sqlite.Open("rps.db", sql.sqlite.OpenOptions {}) } {
        let _ = sql.migrate([
            sql.Migration { version: 1, name: "rooms", up: rooms.server.TABLES }
            sql.Migration { version: 2, name: "clocks", up: rooms.server.CLOCKS }
        ])?
        provide { rooms.server.Store.Sql, Pages(server), rooms.server.Live(server), http.Ticker.None, http.SseHub.None, http.WorkerLane.None, http.PipeLane.None } {
            scope {
                let games = fork { let _ = server.run<Rps>() ?? () }
                defer { server.stop(); games.join_ok() }
                std.sys.Stdio.eprintln("http://localhost:8791/open")
                http.serve_exchange(8791)?
            }
        }
    }
}

// ---- A player: `rps play ROOM SEAT KEY`. A page does the same with the layer `browser.WebSocket.Live`.

fn play(args: Vec<str>) needs { std.sys.Clock, std.sys.Net, std.sys.Poll, std.sys.Random, std.sys.Stdio } fails { std.sys.IoError, std.os.Errno, std.Malformed, std.Overflow } {
    let seat = std.num.parse_u64(args[2])?.to_u32()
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
}

pub fn main() -> u8 {
    provide { std.sys.Host, std.tasks.PoolTasks, std.Log.Null } {
        // The server starts this same program again to play the games.
        if rooms.server.is_worker() { return try { rooms.server.work<Rps>(2)?; 0 } catch { std.sys.IoError { .. } => 1 } }
        let args = std.os.args()
        if args.len() == 4 && args[0] == "play" { return try { play(args)?; 0 } catch {
            std.sys.IoError { .. } | std.os.Errno { .. } => { std.sys.Stdio.eprintln("the server isn't there"); 1 }
            std.Malformed { .. } | std.Overflow => { std.sys.Stdio.eprintln("rps play ROOM SEAT KEY"); 2 }
        } }
        let served: Option<()> = try serve()
        if served is .Some(_) { 0 } else { std.sys.Stdio.eprintln("can't serve. Is port 8791 free, and can I write rps.db here?"); 1 }
    }
}
```

Build it, start it, make a room, and let two players play. The first build takes a minute or two.

```sh
blood pkg lock
blood build rps.main -o rps --release
./rps serve &
curl -s http://localhost:8791/open     # prints two lines: ROOM SEAT KEY
./rps play ROOM 0 KEY &
./rps play ROOM 1 KEY
```

Stop a player and start it again, or kill the server with `kill -9` and start it again. The game goes on.

## Your game

You write six functions of the trait [`rooms.Game`](game.blood), and three more if you want a clock.

- `start` and `load` get the **setup**: whatever your app gave to `ready`. It never leaves the server, so the seed for shuffling belongs in it.
- `act` comes from outside. Expect anything.
- `view` is everything a seat may know. `news` is what the last act changed for that seat. Without `news`, each change sends the whole view, which is fine up to a few kB.
- **What a view contains is all that a player can find out.** Look at numbers too: a card number that counts through both decks tells something about the other deck.
- `waits` says whom the game waits for and whose turn it is, `time_up` what happens to a seat that has no time left, and `lost` who has lost at the end. They have defaults that do nothing.
- `save` must hold everything. The game is dropped and loaded all the time: when it rests, when its worker breaks, and when the server restarts.

## A clock

```blood
let made = rooms.server.open_room(2, .None, .Some(rooms.Clock { each_ms: 600_000, turn_ms: 10_000 }))?
```

Every seat starts with ten minutes, and gets ten seconds at the start of each turn of its own. The room counts, not the game.

- Time runs only while the room waits for that seat. Once its act has arrived the clock stands, however long the server needs.
- **Who isn't connected first uses up a grace**, `away_ms`, a minute for the whole game. Then their time runs as well. So a short drop costs nothing, and pulling the plug again and again gains nothing.
- **A restart costs nobody anything.** What each seat has left is written down with every act, and what was used since then is given back. Everyone has a minute to come back before their grace starts.
- A seat without time is given to `time_up`. A game with a clock ends, also when nobody ever comes back.
- The page gets `Times` at least every two seconds, and can count for itself in between.

## A note for everyone

`put_note` writes some bytes of your app to a room, and after `ring` everyone in it gets them, now and whenever they join. The card game uses it after the end: who wants to play again, and the number of the next room, which `open_for` made for the same two. Everyone gets the same note, so it can hold nothing secret.

## The page

`rooms.client.Client` has five calls: `start`, `listen` when the browser has news, `tick` once a second, `act`, and `next` for what happened. It gives your bytes back, each change once and in order.

- **One act at a time.** `act` returns false while the last one has no answer (`is_waiting`), and right after a drop until the view is new again. So a player can't answer a question that is already gone.
- `Refused` means that the act doesn't count. `Crashed` is one reason: the act broke the game, which went back to where it was.
- `Here` says who is connected. A page that goes silent is reported after 6 to 8 seconds, but it keeps its connection for 25: it may only be slow.
- `Ended` is final. `.Taken` means that the seat was opened in another tab. `start` takes it back.
- Keep the ticket somewhere the browser doesn't send anywhere, such as behind the `#` of the address.

## The server

- **Nothing is told before it is written down.** All acts of one turn of the loop go into the database in one transaction, and then to the players. Killing the server loses no act that anyone was told about. A power cut can: for that, run `sql.sqlite.Sqlite.pragma_exec("synchronous = FULL")`.
- **Games are played in worker processes**, 4 unless you say otherwise. A game that traps, never ends or takes too much memory costs one act in one game. After three crashes the game is closed. `count: 0` plays inside the server.
- **Every crash is in the table `crashes`** with the save and the act, so you can see it again.
- **A game that nobody plays for a minute is only its save.** After ten minutes without anyone in it, only the database has it.
- `rooms.server.Live` puts the WebSocket at `/live`. For a limit per address, call `Server.upgrade` yourself with the number of the address that your proxy tells you (`address_number`).
- Accounts are yours. A seat can have the name of one, for `open_games` and `new_key`.

| `Limits` | Default |
| --- | --- |
| Longest message from a page | 16 kB |
| Messages a second from one page | 30, and 60 at once. Faster ones wait, they are not lost |
| Connections in all, and from one address | 4,096 and 64 |
| What a seat's feed keeps for a page that was away | 64 changes, 64 kB. After that it gets one whole view |

A page sees why its connection ended:

| Code | `rooms.Goodbye` | The client |
| ---: | --- | --- |
| 1012 | `Restarting` | Comes back after a random moment |
| 4001 | `Taken`: the seat was opened elsewhere | Stops |
| 4002 | `NoSeat`: no such room, or the wrong key | Stops |
| 4003 | `BadMessage` | Stops |
| 4004 | `OldPage`: another version of the messages | Stops. Load the page again |
| 4005 | `Crowded`: too many connections | Comes back later |
| 4006 | `Silent` | Comes back |
| 4007 | `OutOfStep`: the number of an act can't be next | Comes back, and that settles it |

## How it was tested

- `packages/rooms_client/world_tests.blood` runs the real client against the real room while connections drop, pages reload, the server restarts, workers crash and writes fail, all at random. 18,000 such worlds ran without a mistake.
- `packages/rooms_server/server_tests.blood` does it over real sockets with real processes.
- A real card game with two real browsers, Chrome against Firefox: 20 games with 65 broken connections, reloads, a killed server and frozen workers.

## Limits

- One server process. Rooms can't be spread over several machines.
- One loop handles all sockets and writes. With the Magic engine it does 17,000 to 26,000 acts a second.
- A server that is started in the same millisecond as the old one was killed finds the port taken. What restarts it should try again.
- Freed memory is used again, but Blood doesn't give it back to the system.
- No spectators, and no way to leave a seat for good.
- A clock is looked at twice a second, so a player can have up to half a second more than it says.
- `rooms` took its ideas for ordered replay from [blood-realtime](https://github.com/kevinkliimask/blood-realtime), but uses none of its code: it can't go on from a position after a restart, and its messages end at 64 kB.

## Licence

MIT, in [LICENSE](../LICENSE).
