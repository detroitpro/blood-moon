# Blood Moon

Research: what it takes to rewrite [phase-rs/phase](https://github.com/phase-rs/phase), a Magic: The Gathering rules engine and game client in Rust, WASM and React, as a Blood-native project, and which packages [Blood](https://github.com/anomalyco/blood) is missing to do it.

Status: the engine plays more than 17,000 of 36,409 cards ([`ratchet.txt`](ratchet.txt) has the number), you can play it at [a table in the browser](apps/table/README.md), alone or online, flat or in 3D, and [11 packages](packages) are ready for others. [docs/PLAN.md](docs/PLAN.md) says what is next.

## Start

You need [Blood 0.0.26](https://github.com/anomalyco/blood), Clang 16 or newer, `curl` and `git`. We only test on Linux.

```sh
blood test
blood run work.main -- table     # fetches phase's card file (102 MB) and builds the page
blood run table_dev.main         # both seats on one screen, at http://127.0.0.1:8080
blood run --release server.main -- dist/data.db dist/cards.json dist/table letters=keep     # two players, each at their own
```

`blood run work.main` lists every job, such as `replay`, which checks our engine against phase's and also needs Rust.

## Read

- [docs/PLAN.md](docs/PLAN.md): goal, stack, what's missing in Blood, phases, next steps and open questions
- [docs/audit/](docs/audit/): the evidence. phase's [rules core](docs/audit/01-rules-core.md), [client](docs/audit/02-client.md) and [server](docs/audit/03-server-platform.md); the [Blood ecosystem](docs/audit/04-blood-ecosystem.md); [how we build Rhystic](docs/audit/05-rhystic.md); [Blood tested by hand](docs/audit/06-blood-hands-on.md)
- [docs/adr/](docs/adr/): decisions. [docs/RELEASE.md](docs/RELEASE.md): how the packages get published
- [AGENTS.md](AGENTS.md): commands and rules, for people and agents
- [NOTICE.md](NOTICE.md): credit and rights
