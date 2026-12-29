# Packages

What we missed in the [Blood](https://github.com/anomalyco/blood) ecosystem while we built a game with it. Each package stands alone, and its README has everything: what it's for, how to install it, a whole example, and its limits.

**For web pages**

| Package | What it does |
| --- | --- |
| [`browser`](browser) | WebSocket, IndexedDB and Web Workers, as services with in-memory versions for tests |
| [`browser.native`](browser_native) | Runs the WebSockets of such a page outside a browser: for bots and tests |
| [`card_layout`](card_layout) | Where cards go: rows that shrink to fit, fans and piles, as plain numbers |
| [`card_stage`](card_stage) | Draws hundreds of flat cards in 3D: a table that leans away, cards that fly and turn over, picking, and text without image files |
| [`webdev`](webdev) | A development server: builds the page, serves it, builds again, and shows compiler errors on it |

**For games with several players**

| Package | What it does |
| --- | --- |
| [`rooms`](rooms) | Rooms with seats and private views. A game survives lost connections, crashes and restarts |
| [`rooms.server`](rooms_server), [`rooms.client`](rooms_client) | Its two halves with sockets |

**For porting from Rust**

| Package | What it does |
| --- | --- |
| [`node_table`](node_table) | Trees from serde's JSON in one flat block of numbers |
| [`rand_compat`](rand_compat) | The same random numbers as Rust's `rand` 0.9 with ChaCha20 |

**For your project**

| Package | What it does |
| --- | --- |
| [`chores`](chores) | Work that isn't Blood code, such as downloads and other compilers: done once, again when something changed |
| [`ratchet`](ratchet) | Your own rules, and numbers that can only get better |

Tested with Blood 0.0.26, which is pre-alpha and changes almost daily. Pin it in your project with `blood toolchain use 0.0.26`.

Licence: MIT, in [LICENSE](LICENSE). [`rand_compat`](rand_compat) has its own, with the notice of the code it is ported from.
