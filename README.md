# Blood Moon

Research: what it takes to rewrite [phase-rs/phase](https://github.com/phase-rs/phase), a Magic: The Gathering rules engine and game client in Rust, WASM and React, as a Blood-native project, and which packages [Blood](https://github.com/anomalyco/blood) is missing to do it.

Status: the rules engine plays 12,123 cards, and you can play it: [apps/table](apps/table/README.md).

- [docs/PLAN.md](docs/PLAN.md): goal, stack, what's missing in Blood, phases, next steps and open questions
- [docs/audit/](docs/audit/): the evidence. phase's [rules core](docs/audit/01-rules-core.md), [client](docs/audit/02-client.md) and [server](docs/audit/03-server-platform.md); the [Blood ecosystem](docs/audit/04-blood-ecosystem.md); [how we build Rhystic](docs/audit/05-rhystic.md); [Blood tested by hand](docs/audit/06-blood-hands-on.md)
- [AGENTS.md](AGENTS.md): rules for agents
- [NOTICE.md](NOTICE.md): credit and rights
