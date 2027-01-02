# Blood Moon

A Magic: The Gathering game written in [Blood](https://github.com/anomalyco/blood). Its rules engine is ported from [phase](https://github.com/phase-rs/phase), and everything around it is our own. It is also research: which packages does Blood lack for a project like this? We write those too, and [you can use them](packages).

This is an unofficial fan project, not affiliated with Wizards of the Coast. It has no card text and no card images ([NOTICE.md](NOTICE.md)).

Status: the engine plays 33,480 of the 33,517 cards that paper formats allow, and the other 37 stay out on purpose, you can play it at [a table in the browser](apps/table/README.md), alone or online, flat or in 3D, and [12 packages](packages) are ready for others. [docs/PLAN.md](docs/PLAN.md) says what is next.

## Start

You need [Blood 0.0.30](https://github.com/anomalyco/blood), Clang 16 or newer, `curl` and `git`. We only test on Linux.

```sh
blood test
blood run work.main -- table     # fetches phase's card file (102 MB) and builds the page
blood run table_dev.main         # both seats on one screen, at http://127.0.0.1:8080
blood run --release server.main -- dist/data.db dist/cards.json dist/table letters=keep     # two players, each at their own
```

`blood run work.main` lists every job, such as `replay`, which checks our engine against phase's and also needs Rust.

## Read

- [docs/PLAN.md](docs/PLAN.md): goal, stack, what's missing in Blood, phases, next steps and decisions
- [docs/BUGS.md](docs/BUGS.md): every bug we know of, in the engine, the table and the projects we use
- [docs/audit/](docs/audit/): the evidence. phase's [rules core](docs/audit/01-rules-core.md), [client](docs/audit/02-client.md) and [server](docs/audit/03-server-platform.md); the [Blood ecosystem](docs/audit/04-blood-ecosystem.md); [how we build Rhystic](docs/audit/05-rhystic.md); [Blood tested by hand](docs/audit/06-blood-hands-on.md)
- [docs/metrics/](docs/metrics/README.md): the numbers, such as [how much work it took](docs/metrics/effort.md)
- [docs/adr/](docs/adr/): decisions. [docs/RELEASE.md](docs/RELEASE.md): how the packages get published
- [AGENTS.md](AGENTS.md): commands and rules, for people and agents
- Two skills for anybody who writes Blood, from [what it taught us](docs/lessons.html): [sign-in-blood](.agents/skills/sign-in-blood/SKILL.md) has the rules, and [stitch-in-time](.agents/skills/stitch-in-time/SKILL.md) finds why Blood is slow. Add them with `npx skills add detroitpro/skills --skill sign-in-blood --skill stitch-in-time`
- [NOTICE.md](NOTICE.md): credit and rights

## Limits

This is research. Blood is pre-alpha and changes almost daily. Its cryptography hasn't been audited, so don't run the server for real accounts. We haven't tested Windows, macOS, Safari or phones.

## Licence

MIT, in [LICENSE](LICENSE).
