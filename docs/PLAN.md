# Blood Moon: the plan

Written 2026-12-28 against phase `2111541` and Blood 0.0.26. Status: proposed. Nothing is built yet.

**New here?** Read this page, then [AGENTS.md](../AGENTS.md) for the working rules. Three sections matter most: [What's missing](#whats-missing), [Next steps](#next-steps) and [Questions for Eric](#questions-for-eric).

## Goal

Rewrite the useful core of [phase-rs/phase](https://github.com/phase-rs/phase) in Blood, as Blood-native as we can, without Supabase. The game is the test load. The product is what we learn, and **the packages Blood is missing**, built here and usable by anyone.

We succeed if two people can play a real game in the browser, on a Blood engine that agrees with phase's engine over thousands of recorded games, and at least three packages exist that other projects can install.

We are not trying to match phase. It is about 1.4 million lines of production code with drafts, tournaments, desktop apps and 36,000 card faces.

## What the audit says

| Finding | Consequence |
| --- | --- |
| phase's engine crate is 4.04M lines, but 649k are production code. 65% is tests ([01](audit/01-rules-core.md)) | Port behaviour, not files |
| 60 rule building blocks fully cover 2,582 simple card faces, in an estimated 14,000 to 16,000 lines of Blood ([01](audit/01-rules-core.md)) | That is the first engine |
| The engine reads finished card JSON | The Oracle-text parser (235k lines) can wait |
| The engine describes every decision in a generic form with 13 answer shapes; the client hand-writes 153 prompts ([02](audit/02-client.md)) | Build 13 widgets |
| The official site runs games in the players' browsers, and the server has no accounts ([03](audit/03-server-platform.md)) | Accounts and server-run games are our own design |
| Supabase only backs up decks and preferences behind Discord or Google sign-in | Easy to replace |
| Blood reruns only the tests an edit reaches, and refuses undeclared package use ([06](audit/06-blood-hands-on.md)) | No Nx needed for Blood code |
| An enum with `Vec<Self>` in its variants gets very slow to check: 10 s at 300 variants, over 55 s at 600. With the `Vec` in a small struct, 600 take 3.9 s | Hard rule: wrap it. Split enums that need JSON, whose derive has a step limit |
| Copying a 400-card board and editing it takes 69 µs; save, edit and restore takes 18 µs | State copies are not a blocker |
| The Blood project takes issues but **not outside pull requests** | What we need goes in our own packages |

## Is there an Nx for Blood?

No. [systo](https://github.com/BURN43/systo) is the closest and is more like Turborepo. It does not pass `blood check` on 0.0.26.

We need less than it seems. A Blood workspace already gives us affected-only checks, caching, and package boundaries. What it can't do is run work that isn't Blood code: card data, WASM bundles, stylesheets, browser tests, images.

**Decision:** start with a plain Blood workspace. When the browser app exists and that work is real, port `systo` to the current Blood, offer the fix to its author, and add what is missing. Keep the cache replaceable, because Blood may add a shared one ([#6522](https://github.com/anomalyco/blood/issues/6522)).

## Repository layout

```
workspace.blood        one toolchain pin, members: apps/* engine/* packages/*
apps/
  table/               the web client
  server/              HTTP, WebSocket, accounts, decks, games
  lab/                 command line: replay recorded games, compare, benchmark
engine/                caps: [] in every package; no I/O, clock or randomness of its own
  model/               cards, state, actions, events, prompts
  rules/               turns, stack, casting, combat, layers, triggers, replacement effects
  view/                what one player is allowed to see
  ai/                  players
packages/              things other projects can install; nothing here knows about Magic
oracle/                the Rust recorder, outside the Blood workspace
docs/                  this plan, the audit, decisions (docs/adr/)
```

The compiler enforces the arrows: `apps` may use `engine` and `packages`, `engine` may use `packages`, `packages` use nothing above them. Others install a package with `github:detroitpro/blood-moon@<tag>` and its path.

## Stack

| Part | phase | Blood Moon | Source |
| --- | --- | --- | --- |
| Rules engine | Rust | `engine/*` | We write it |
| WASM bridge | wasm-bindgen, JSON | Direct exports, engine in a Web Worker | Blood + `packages/browser` |
| Web framework | React | [blood-web](https://github.com/anomalyco/blood-web), after a comparison with [bloodstream](https://github.com/anttikissa/bloodstream) | Community |
| Card table | HTML and SVG | The same. WebGL only for effects, later | |
| API | axum | `http` with `@derive(http.Api)` | First-party |
| WebSocket, server | axum | [hyper-blood](https://github.com/tunnckoCoreHQ/hyper-blood) `SocketHub` | Community |
| WebSocket, browser | `WebSocket` | `packages/browser` | **Gap** |
| Database | SQLite, Supabase | `sql` on SQLite, with `sql.migrate`. PostgreSQL only if we need it | First-party |
| Accounts | Supabase | [blood-oath](https://github.com/baronunread/blood-oath), development use only | Community |
| Randomness | ChaCha20, `rand` 0.9 | `packages/rand_compat`. The community `rng` package covers other generators | **Gap**, small |
| JSON shapes | serde | `packages/json_shapes` for `tag` + `content`, untagged and `Box` | **Gap** |
| Linter | clippy and about 20 scripts | `blood lint`, plus [dialysis](https://github.com/andcross-studio/dialysis) for our own rules | First-party, community |
| Tests | cargo test, insta, Playwright | `blood test`, `verify`, [thirtyfour-blood](https://github.com/stevepryde/thirtyfour-blood) | First-party, community |
| TLS | Caddy, Cloudflare | Caddy. Blood's TLS is unaudited | |
| CI | GitHub Actions | GitHub Actions with Blood's own `setup-blood` | First-party |

Every community package is days old. We pin a commit, read the code we use, and keep a fork.

**Exceptions to "Blood only".** The recorder must be Rust, because it runs phase's engine. The browser can't start WASM without a little JavaScript, so `packages/browser` contains a thin host file and nothing else does.

## What's missing

These are the gaps we found in the Blood ecosystem, and the packages we expect to build to fill them. Ranked by value to us and to others. A package starts only when a phase below needs it. How we looked, and what exists for every other need, is in [audit 04](audit/04-blood-ecosystem.md).

| # | Package | What it does | What exists today | Phase |
| --- | --- | --- | --- | --- |
| 1 | `browser` | Typed browser services: WebSocket, Web Worker, IndexedDB, then service worker. Each has an in-memory version for tests | None of the four UI frameworks we read has any of these | 0 |
| 2 | `json_shapes` | JSON derive for the shapes serde users have | `tag` only; untagged is an open issue | 0 |
| 3 | `rand_compat` | Same numbers as Rust's `rand` 0.9 with ChaCha20 | Other generators only | 0 |
| 4 | `rooms` | Seats that survive a dropped connection, ordered replay, a filtered view per player | Rooms in memory, without these | 3 |
| 5 | `webdev` | Watch, build WASM, hash files, reload, show compiler errors on the page | Three frameworks each wrote their own | 2 |
| 6 | Workspace layer | Task graph for work that isn't Blood code | `systo`; extend it | 4 |
| 7 | `search` | Game-tree search with hidden information, a time budget and a seed | Only inside chess engines | 5 |
| 8 | Lint rules | Ratchets, and waivers that need a reason | `dialysis`; extend it | 4 |
| 9 | `mtg_*` | Card data, mana, deck formats, Oracle text | One GPL engine; we don't copy from it | 5 |

**Not worth building:** a formatter, coverage, i18n, an ORM, S3 or email. They exist, or Blood is likely to add them. **three.js:** [threeblood](https://github.com/ThreeNativeHQ/threeblood) needs its own patched Blood and has no custom GLSL shaders. Look again when we want effects.

## Phases

Each phase ends with something that runs. Don't start the next one before the exit test passes.

### Phase 0: prove the risky parts

Small throwaway programs, each with a number and a verdict written into the audit.

| Test | Passes if |
| --- | --- |
| Card table: 200 cards with hover, drag and a hand fan, in `blood-web` and `bloodstream` | Dragging stays smooth in Chrome and Firefox. We pick one |
| Engine-sized WASM in a Web Worker with a 16 MiB stack | A 400-card state reaches the page without a visible pause |
| Two browsers through `SocketHub`, one dropping and returning | Messages arrive in order; we know what `rooms` must add |
| Decode phase's 10,771 test card records into our types | All decode, or each failure is explained. A one-line edit checks in under 2 s |
| Shuffle 1,000 seeded decks | Same order as Rust |
| A game that crashes on purpose | Other games on the server continue |

### Phase 1: the engine slice

1. **Recorder first.** A small Rust program plays seeded games on phase's engine and writes each action, the legal actions and a reduced view of the state. This is the strongest quality tool in the project: it gives us as many checked games as we want.
2. The engine for the 60 building blocks, two hand-made decks, and one replacement effect with a choice.
3. Design differences from phase, on purpose: one stack for paused work instead of 54 `pending_*` fields, a context value instead of thread-local state, ordered maps everywhere, and no old-save support.

**Exit:** 5,000 recorded games replay with the same view after every action. A game can be saved and restored in the middle of an effect. No opponent view ever contains a hidden card.

### Phase 2: play in the browser

The table, the 13 answer widgets, a simple AI player, card images from Scryfall. `webdev` starts here, because we will feel the need.

**Exit:** a person finishes a game against the AI, by mouse and by keyboard.

### Phase 3: two players, accounts, saved decks

The server runs the game. One task per game owns its state, so there are no locks to order. Tables: `users`, `sessions`, `decks`, `games`. Private rooms joined by link, as in Rhystic Table. A seat belongs to an account.

**Exit:** two browsers finish a game, with one refresh and one dropped connection on the way. Restarting the server loses nothing.

### Phase 4: tooling and release

Port and extend `systo`. Add lint rules with ratchets. Publish the packages that proved themselves, with docs and examples.

**Exit:** a stranger can install `browser` and `rooms` from the README alone.

### Phase 5: go wider

More building blocks (200 cover 10,614 faces), the Oracle-text parser checked against phase's 36,409 published results, and the AI on `search`. Each is optional.

## Risks, and when to stop

| Risk | Guard |
| --- | --- |
| Blood breaks something almost daily | One pin per workspace. Upgrade in its own commit, about once a week |
| Large types get slow as the engine grows | Measure check time in CI. If a one-line edit takes over 10 s in Phase 1, move effects from enums to data |
| A trap ends the whole server | Phase 0 test. Fallback: one process per game |
| Community packages vanish or rot | Pinned commits and our own forks |
| phase changes daily | We stay on `2111541` and one card-data file |
| Security of Blood's cryptography and `blood-oath` | No public accounts and no real user data until that changes |
| Rights | Card text, images and the rules document stay out of the repository. phase is MIT or Apache-2.0; we credit it in [NOTICE.md](../NOTICE.md). Copy nothing from GPL or AGPL projects |

**Stop and rethink** if the card records can't be decoded at a sane compile time, or if neither web framework can drag a card smoothly. Both are Phase 0 answers.

## What to report upstream

An earlier version of this plan listed five bugs. We tested each one again with minimal cases on 0.0.23 and 0.0.26. **One is a new, real defect.**

| Claim | Verdict |
| --- | --- |
| `@derive(Eq)` is slow on large recursive enums | **Real, and we found no existing report.** Only with `Vec<Self>` directly in a variant. [Draft issue](upstream/derive-eq-vec-self.md) |
| JSON derive refuses `Box<T>` | Real, but already reported: [#5627](https://github.com/anomalyco/blood/issues/5627). Nothing to file |
| JSON derive has no `content` option | Missing feature, not a bug. Could be a feature request |
| `@budget` can't raise the JSON derive's limit | Works as documented: `@budget` is for functions and constants. The hint is misleading, which [#5979](https://github.com/anomalyco/blood/issues/5979) already reports for another derive |
| `blood-web` example fails on 0.0.26 | Not a Blood bug. `blood-web` targets 0.0.23, and `allow_ffi: true` in two example manifests fixes it |

## Next steps

Phase 0 has not started. It waits for Eric's answer to question 1.

**Set up**

1. Work in `~/projects/active/blood-moon` on the workstation. Blood 0.0.26, Clang, `wasm-ld`, Rust, Chrome and Firefox are installed there. `blood --version` should print 0.0.26.
2. The source clones named in [AGENTS.md](../AGENTS.md) are in `~/projects/reference/`, outside this repository. On another machine, clone them from GitHub and check out phase at `2111541`.
3. phase pins its own Rust nightly in `rust-toolchain.toml`. `rustup` may download it the first time the recorder or the shuffle test builds.

**Then run the Phase 0 tests, in this order**

| # | Test | Start from | Needs |
| --- | --- | --- | --- |
| 1 | Decode phase's 10,771 card records | `crates/engine/tests/fixtures/integration_cards/` in the phase clone (35.7 MB; don't copy it into this repository) | First version of `json_shapes` |
| 2 | Shuffle 1,000 seeded decks like Rust | `rand` 0.9 and `rand_chacha` 0.9 sources; ChaCha20 is in `std.crypto` | First version of `rand_compat` |
| 3 | Card table in two frameworks | `blood-web` at `49f7dca595`, `bloodstream` at `59bf845c9c` | Answer to question 2 |
| 4 | Engine in a Web Worker | The linker wrapper in [audit 06](audit/06-blood-hands-on.md), problem 9 | First version of `browser` |
| 5 | Two browsers over a WebSocket | `hyper-blood` at `69b1644e8f` | `browser` |
| 6 | A crashing game doesn't end the others | `http` README, "Traps and recoverable failures" | |

Tests 1 and 3 come early because either one can stop the project (see [Risks](#risks-and-when-to-stop)). Put each test in its own package under `spikes/`, and write its number and verdict into a new `docs/audit/07-phase-0.md`.

After Phase 0: record the framework choice in `docs/adr/`, then build the recorder, which is the first step of Phase 1.

**Not checked yet, so don't assume it**

- No community package has been run. They passed `blood check` on 0.0.26, most after `blood pkg update`; only some of their tests ran.
- Card images from Scryfall inside a Blood page, and speed in a real browser.
- How long phase's Rust engine takes to build.
- The test programs behind audit 06 were not kept, except the slow-enum case in [docs/upstream](upstream/derive-eq-vec-self.md). The audit describes the others.

## Questions for Eric

None of these is answered yet.

| # | Question | Recommendation | What waits for it |
| --- | --- | --- | --- |
| 1 | Start the six Phase 0 tests? | Yes | Everything |
| 2 | Is an HTML card table right, with 3D effects later? Or a true 3D table, like Arena's? | HTML: card text, scrolling, languages and screen readers come almost free | Test 3 and the web framework |
| 3 | May we file the one [draft issue](upstream/derive-eq-vec-self.md) from Eric's GitHub account? | Yes. Blood takes issues but no outside pull requests | Filing it |
| 4 | When does the repository go public? | With the first package worth installing, probably `browser` | Publishing |
| 5 | Is MIT or Apache-2.0 the right licence, the same as phase? | Yes | Publishing |
