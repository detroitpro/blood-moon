# rooms.server

The server's half of [`rooms`](../rooms): WebSockets, games in worker processes, and rooms that are in SQL before anyone is told. Start with the README of `rooms`. It explains the parts and has a whole game to copy.

## Install

```sh
blood toolchain use 0.0.26
blood pkg add github:OWNER/REPO@v0.1.0 --name rooms.server --path packages/rooms_server
```

Blood answers with the capabilities to allow, because this package uses the network, files and processes. The `package.blood` in the README of [`rooms`](../rooms) has them all.

## Example

This is the server of that game. `Rps` is the game, and `Pages` are your own pages, one of which calls `open_room`.

```blood
let server = rooms.server.open(2)?
defer server.close()
provide { sql.sqlite.Open("rps.db", sql.sqlite.OpenOptions {}) } {
    let _ = sql.migrate([sql.Migration { version: 1, name: "rooms", up: rooms.server.TABLES }])?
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
| `new_key`, `open_games` | For accounts: the same seat on another device, and a list of someone's games |
| `Live`, or `Server.upgrade` and `Server.arrive` | The WebSocket at `/live` |
| `sweep` | Deletes rooms that are over |
| `TABLES` | The SQL for `sql.migrate` |

## Limits

- **For development only.** Blood is pre-alpha and its cryptography is unaudited. Put a proxy in front for TLS.
- One process for all rooms, and SQLite is the only database it was tested with.
- The memory limit of a worker needs Linux and the program `prlimit`.
- The others are in the README of [`rooms`](../rooms#limits).

## Licence

To be decided.
