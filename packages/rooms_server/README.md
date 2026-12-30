# rooms.server

The server's half of [`rooms`](../rooms): WebSockets, games in worker processes, and rooms that are in SQL before anyone is told. Start with the README of `rooms`. It explains the parts and has a whole game to copy.

## Install

```sh
blood toolchain use 0.0.27
blood pkg add github:detroitpro/blood-moon@v0.1.1 --name rooms.server --path packages/rooms_server
```

Blood answers with the capabilities to allow, because this package uses the network, files and processes. The `package.blood` in the README of [`rooms`](../rooms) has them all.

## Example

This is the server of that game. `Rps` is the game, and `Pages` are your own pages, one of which calls `open_room`.

```blood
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
```

| Call | What it does |
| --- | --- |
| `open`, `Server.run`, `Server.stop`, `Server.close` | The life of the server. `run` needs a task of its own |
| `is_worker`, `work` | The first thing in `main`: the server starts your program again to play games |
| `open_room`, `take_seat`, `ready` | A room, a seat for whoever has the invitation, and the start of the game. Call `ring` after them |
| `open_for` | A room whose seats are taken already, such as another game for the same people |
| `look_in`, `read_room` | What an invitation leads to, and everything about a room, such as who lost |
| `put_note` | Some bytes for everyone in the room, now and later. Call `ring` after it |
| `new_key`, `open_games` | For accounts: the same seat on another device, and a list of someone's games |
| `Live`, or `Server.upgrade` and `Server.arrive` | The WebSocket at `/live` |
| `sweep` | Deletes rooms that are over |
| `TABLES`, `CLOCKS` | The SQL for `sql.migrate`, in two steps |

## Limits

- **For development only.** Blood is pre-alpha and its cryptography is unaudited. Put a proxy in front for TLS.
- One process for all rooms, and SQLite is the only database it was tested with.
- The memory limit of a worker needs Linux and the program `prlimit`.
- The others are in the README of [`rooms`](../rooms#limits).

## Licence

MIT, in [LICENSE](../LICENSE).
