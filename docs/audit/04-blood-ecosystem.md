# 04. The Blood community ecosystem

Survey date: 2026-12-28. Toolchain: Blood 0.0.26.

> **Corrected by [audit 07](07-3d-and-browser.md):** Blood's `http` package has a native WebSocket client; `bones-games-engine` has a browser one inside its engine; `blood-realtime` already does ordered replay; and `blood-web` has a JavaScript plugin path (`js/blood-dom.js:165`), for text only.

## How to read this

**Sources.** The blood.so directory (5,098 entries, data from 2026-12-29 UTC), GitHub repository and code search, the Blood source, and shallow clones of 79 repositories.

**What was run.** `blood check` on 70 of the clones. Three of those never loaded properly (`bpack`, `d1kit`, `lookback`), so they count as unchecked. `blood test` on a few pure packages only, after a search of their code for FFI, process and network access. No community program was built, installed or run.

**Everything is new.** Every community repository whose dates I fetched was created on or after 2026-12-22. Commit counts mostly measure how busy an agent was. No community package has a track record.

**Check results.**

- **pass**: `blood check` passes on 0.0.26. Many repositories lock Blood's own packages to an older tag, so I ran `blood pkg update` in the throwaway copy first. You would have to do the same.
- **pass (lib)**: the library packages pass. Something else in the repository (demo, docs, tests, another member) does not.
- **fail**: the part we would use is refused.

**Evidence labels.** Check and test results, dates, commits and licences are verified. Feature lists come from READMEs unless the text says I read the code. "Inferred" marks my own judgement.

**Verdicts.** USE means use it now, pinned to a commit, and expect to patch it. WATCH/FORK means promising but not ready. GAP means nothing credible, so we would build it. FIRST-PARTY means Blood already has it.

**Security.** Blood's own TLS and cryptography are pre-alpha and unaudited, and Blood says not to use them in production. Everything below that does sign-in, HTTPS or S3 depends on them. Put a normal reverse proxy in front for TLS.

## Summary table

| Need | Best candidate | Verdict | Why |
|---|---|---|---|
| Monorepo framework (Nx equivalent) | `BURN43/systo` | WATCH/FORK + **GAP** | Real task graph and local cache, but fails on 0.0.26. No remote cache, tags, boundaries or generators |
| Shared build cache | `207studio-oss/vein` | WATCH | Has a remote cache, but is pinned to 0.0.22; 558 definitions refused on 0.0.26 |
| Web framework, server side | `tunnckoCoreHQ/hyper-blood` | USE | Pins 0.0.26, passes, 463 tests, has WebSocket rooms |
| Web framework, full-stack | `tsiresymila1/vein` | WATCH | Closest to Next.js. Pinned to 0.0.24, and uses esbuild and optional npm |
| Browser UI, real DOM | `anomalyco/blood-web` | USE with care | From Blood's makers; library passes, 57 tests pass. They warn it may be removed |
| Browser UI, fine-grained DOM | `anttikissa/bloodstream` | WATCH/FORK | Passes. Signals and hot reload. One day old, 9 commits |
| Browser UI, canvas/GPU | `ui` + `ui.web` | FIRST-PARTY | Draws to canvas, with an accessibility layer |
| wasm-bindgen equivalent | `mizchi/blood_libs` `wasm_bind` | USE | Passes. Generates JS and TypeScript from Blood signatures |
| Typed browser API bindings (web-sys equivalent) | none | **GAP** | Each framework hand-writes a small set |
| Bundler / dev server / hot reload | `bona-sh/blood-vite` (for JS) | **GAP** for Blood | Nothing general for a Blood wasm app |
| CSS / styling | `web_build` CSS helpers | GAP (small) | No scoped or typed CSS package. Plain CSS works |
| Client state | `blood-web`, `bloodstream` | USE (built in) | Comes with the UI framework |
| Client routing | `blood-web` `Router` | GAP (small) | Matches URLs only; apps handle history themselves |
| WebSocket client in the browser | none | **GAP** | Not in any of the four UI frameworks I read |
| IndexedDB | none | **GAP** | Only browser engines and one app touch it |
| Service worker / PWA | none | **GAP** | No package found |
| Web Audio | `blood-web` audio | USE with care | Command buffers plus AudioWorklet |
| Web Worker | none | **GAP** | Only app-specific code |
| WebRTC in the browser | none | **GAP** | Native stacks exist; browser bindings do not |
| WebRTC, native | `s4wave/blood-webrtc` | WATCH | Passes, 684 tests. Needs FFI crypto |
| WebSocket rooms | `hyper-blood` `SocketHub` | USE | Join, leave, publish, limits, pings |
| Presence and reconnect | `psnwd/vein` | WATCH/FORK | Has presence and recovery; needs 0.0.26 renames |
| Accounts, sessions, passkeys | `baronunread/blood-oath` | USE for development | Library passes, 326 tests. Says "not for real users" |
| Passkeys alone | `ericfode/blood-passkey` | USE for development | Passes, 21 of 21 tests pass |
| OIDC client | `travisjeffery/blood-oidc` | WATCH | Passes after a lock update. 2 commits |
| Password hashing | `std.crypto` | FIRST-PARTY | Argon2, scrypt, PBKDF2. Unaudited |
| Email | `simciudev/blood-mail` | USE | Passes, 110 tests, 15 providers and SMTP |
| Migrations, typed rows | `sql` | FIRST-PARTY | `sql.migrate` with checksums; table and query derives |
| ORM / query builder | `fishyrene/normie`, `elcoosp/clot` | USE (pick one) | Both target 0.0.26 and pass |
| Background jobs | `danieljohnmorris/blood-jobs` | USE | Passes. Jobs commit with your SQL transaction. Only 11 tests |
| Object storage (S3) | `danieljohnmorris/blood-s3`, `bloodhq/s3` | USE | Both pass |
| Style and complexity lint | `uhvesta/centrifuge` | USE as advice | Passes, 32 rules. Overlaps with `blood lint` |
| Architecture boundaries | `andcross-studio/dialysis` | WATCH/FORK | Passes. The right idea; built for 0.0.20 and says it can miss things |
| Formatter | `uhvesta/blood-fmt` | WATCH | Passes. Blood has an open request for `blood fmt` |
| Code coverage | `gothammm/bloodwork`, `jah2488/blood-cov` | USE | Both pass, both write LCOV |
| Mutation testing | `JRH89/lancet`, `drj613/pathogen` | USE `lancet`, WATCH `pathogen` | `lancet` passes; `pathogen` is better tested but fails |
| Benchmark comparison | `blood bench --compare` | FIRST-PARTY | Compares against a git ref. No history over time |
| Benchmark history | none | GAP (small) | A CI job and a file would do |
| Property tests, fuzzing | `verify`, `blood test --fuzz` | FIRST-PARTY | `elcoosp/coag` adds long campaigns; passes |
| Snapshot testing | `kekkijyutsu/binsta` | USE | Passes. Reads Rust `insta` snapshots, which suits a port |
| Browser end-to-end tests | `stevepryde/thirtyfour-blood` | USE | Passes, 127 tests. Tests written in Blood |
| Playwright-style runner | `Thimorrow/bloodwright` | WATCH | Passes, but the tests are TypeScript |
| Component workbench for DOM UI | none | **GAP** | `bm_storybook` serves BloodMagic's own components |
| i18n | `FernandoX7/blood-i18n` | USE | Pins 0.0.26, passes, 95 of 95 tests pass |
| Parser combinators | `mizchi` `winnow` | USE | Passes. Small: 274 lines, 3 tests |
| Persistent collections | `mizchi` `persistent` | USE | Port of `imbl`. Passes; its tests need a two-line fix |
| Seeded RNG | `std.rand.Rng`; `mizchi` `rng` | FIRST-PARTY / USE | `rng` matches Rust's PCG and xoshiro output |
| Game-tree search, MCTS | none | **GAP** | Only inside chess engines |
| Small neural nets | `gl00mt1t4n/bloodspark` | WATCH | Passes. Training focus. No small inference-only package |
| Magic rules engine | `n4n0byte/blood-forge` | Reference only | Real, but GPL-3.0, one commit, 3 tests, fails on 0.0.26 |
| Desktop shell with webview | `mysbryce/oxy`, `untacorp/vasa` | WATCH | `vasa` passes but is Linux only; `oxy` fails on 0.0.26 |
| Desktop packaging | `eiei114/blood-bundle` | WATCH | Passes. 3 commits |
| Desktop auto-update | none found | GAP | Not seen as a package |
| Mobile | `erkamyaman/blood-native` | WATCH | 533 stars, via Expo. Not checked |
| Traces, metrics, logs | `log`, `metrics`, `otel` | FIRST-PARTY | Plus unofficial Sentry and PostHog SDKs |
| CI setup action | `anomalyco/blood` `setup-blood` | FIRST-PARTY | Reads the pin, caches compiler and packages |
| Release tooling | `six-tech/BloodyRelease` | WATCH | release-plz port, 456 tests. 2 refusals on 0.0.26 |
| Docker images | `anomalyco/bpack` | WATCH | No published toolchain image found. A plain Dockerfile is fine |
| Cloudflare Workers | `matthewp/artery` | USE | Passes, 104 tests. Rooms through Durable Objects |
| Security audit | `AhmetSIRIM/tahlil` | USE | Passes, 156 tests |
| Compiler bug lookup | `dass-blood/lookback` | WATCH | Useful data on which bugs affect which release. Tool unchecked |
| Dependency update bot | none | **GAP** | No Renovate or Dependabot support found |

## Tooling

### Monorepo framework (Eric's question)

**Short answer: there is no Nx for Blood.** The nearest is `systo`, which is closer to Turborepo.

Blood already covers part of the job:

- `workspace.blood` lists the members, and `package.blood` declares the edges between them.
- `caps` limits what each package may reach. That is a stronger boundary than Nx has.
- The compiler store is incremental and keeps test verdicts, so an unchanged test does not run again in the same checkout.

What is still missing:

- one task graph over Blood, wasm, CSS, assets and browser tests
- "run only what this branch affects", for all of those
- a cache shared between machines and CI
- tags and rules such as "engine must not import UI"
- generators

| Candidate | Evidence | Verdict |
|---|---|---|
| [BURN43/systo](https://github.com/BURN43/systo) | Created 12-28, 269 commits, MIT, 369 tests, pinned to 0.0.25. **Fail** on 0.0.26: 4 refusals, because `walk` now takes `OsPath` instead of `str`. I tried the obvious four-line patch and it exposed more of the same in those functions, so it is a small port, not a one-liner | WATCH/FORK |
| [207studio-oss/vein](https://github.com/207studio-oss/vein) | 51 commits, MIT. Content-addressed cache with an HTTP remote. Built for 0.0.22. **Fail**: 558 refusals, mostly undeclared dependencies between its own members. Full speed needs a patched compiler | WATCH |
| [jackfriedson/nabrok](https://github.com/jackfriedson/nabrok) | 5 commits, no licence. Passes, but only the hashing exists | Stub |
| [agluszak/rules_blood](https://github.com/agluszak/rules_blood), [ravi-upadhyay-pi/rules-blood](https://github.com/ravi-upadhyay-pi/rules-blood) | Bazel and Buck2 rules, Apache-2.0. Not checked | Only if you want Bazel |

What `systo` does, from its docs: reads `workspace.blood`, runs `test`, `check`, `lint` and `build` in dependency order, caches results locally, and filters by package or by git range (`--filter=[base...head]`). What it does not do, by its own compatibility page: remote cache, tags, boundaries, generators, `--affected`, or watch mode for Blood workspaces. Wasm builds need a manual task.

**Watch upstream.** [Issue 6522](https://github.com/anomalyco/blood/issues/6522) asks the compiler for a shared cache of verified results across worktrees and CI. It is open. If it lands, a separate Blood build cache loses most of its value. So build the layer above the cache, and keep the cache replaceable.

### Lint, boundaries and formatting

- [andcross-studio/dialysis](https://github.com/andcross-studio/dialysis): architecture rules written in Blood, each with a reason, a fix and an example. CC0. Pass. 6 commits, 18 tests. It does not follow calls through closures, misses some cases, and has been used on one app. The author calls it a stopgap. Best base for our boundary rules.
- [uhvesta/centrifuge](https://github.com/uhvesta/centrifuge): 32 rules for complexity and readability. MIT. Pass. 11 tests.
- [uhvesta/blood-fmt](https://github.com/uhvesta/blood-fmt): MIT. Pass. 13 tests, 5 commits. Several rival formatters exist with different styles. [Issue 1166](https://github.com/anomalyco/blood/issues/1166) asks for an official one. Do not invest here.

### Coverage and mutation testing

- [gothammm/bloodwork](https://github.com/gothammm/bloodwork): line coverage. MIT, 24 tests, tested by its author on 0.0.25. Pass. Works on a copy of your project.
- [jah2488/blood-cov](https://github.com/jah2488/blood-cov): function and branch coverage. MIT, 76 tests. Pass, though it says it supports only 0.0.21 and 0.0.22 and was tested only on macOS.
- [JRH89/lancet](https://github.com/JRH89/lancet): incremental mutation testing. MIT. Pass. Only 15 tests for 4,700 lines.
- [drj613/pathogen](https://github.com/drj613/pathogen): modelled on Stryker, 182 tests, tested on Linux. **Fail**: 5 refusals over missing capability grants. I did not trace the cause.

I did not run any of these four, so their reports are unproven here.

### Snapshot and browser tests

- [Allianaab2m/kekkijyutsu](https://github.com/Allianaab2m/kekkijyutsu), package `binsta`: compares against `.snap` files from Rust's `insta`. MIT/Apache-2.0. Pass. If phase uses `insta`, its snapshots can check the port directly. It never updates snapshots for you.
- [stevepryde/thirtyfour-blood](https://github.com/stevepryde/thirtyfour-blood): port of the Rust `thirtyfour` library by the same author. Drives Chrome over CDP, and others over WebDriver. MIT or Apache-2.0. Pass.
- [Thimorrow/bloodwright](https://github.com/Thimorrow/bloodwright): Apache-2.0, alpha, partial Playwright compatibility. Pass.
- [raihankhan-rk/bloodwright](https://github.com/raihankhan-rk/bloodwright): 251 stars. An npm and Python adapter with two Blood files. Not a Blood library.

If the end-to-end tests may stay in TypeScript, use the real Playwright. It is the mature choice.

### CI, release and dependencies

- **Setup action.** Use `anomalyco/blood/.github/actions/setup-blood@v<version>`, described in Blood's `docs/releasing.md`. The community ones ([marcalexiei](https://github.com/marcalexiei/setup-blood), [acifani](https://github.com/acifani/setup-blood), [AkashPriyadarshii](https://github.com/AkashPriyadarshii/setup-blood)) are not needed. I did not test any of them on Forgejo Actions.
- **Release.** [BloodyRelease](https://github.com/six-tech/BloodyRelease) supports GitHub, GitLab and Gitea. **Fail**: the same `walk` change as `systo`, plus one undeclared dependency.
- **Docker.** I found no official toolchain image. [anomalyco/bpack](https://github.com/anomalyco/bpack) builds images without Docker. Its checkout does not load on its own, so it is unchecked.
- **Audit.** [tahlil](https://github.com/AhmetSIRIM/tahlil) compares the compiler and packages with published advisories. [lookback](https://github.com/dass-blood/lookback) records which compiler bugs affect which release; I did not check the tool itself. [ducks/bpm](https://github.com/ducks/bpm) shows what capabilities a dependency update adds; pass, 9 commits.
- **Updates.** A code search in Renovate and Dependabot found no `package.blood` support.

## Web

### Frameworks and browser UI

| Candidate | Evidence | Notes |
|---|---|---|
| [anomalyco/blood-web](https://github.com/anomalyco/blood-web) | 169 stars, 24 commits, MIT. Whole workspace: 2 refusals, both in examples. `pkg/web` and `pkg/web_build` pass; 57 of 57 `pkg/web` tests pass | Islands, server rendering, keyed DOM patching, Canvas 2D, WebGL2, audio, Cloudflare Worker. No HTTP server, dev server or hot reload |
| [anttikissa/bloodstream](https://github.com/anttikissa/bloodstream) | 9 commits, MIT. Pass; 4 of 4 package tests pass | Signals, no virtual DOM, 13 example apps, hot reload that keeps state |
| [phall1/blastro](https://github.com/phall1/blastro) | 24 commits, MIT. Library passes, CLI has 1 refusal | Like Astro. Static sites only |
| [tsiresymila1/vein](https://github.com/tsiresymila1/vein) | 55 commits, MIT, 80 tests. Framework and CLI pass, `auth` has 1 refusal | Like Next.js, with JSX in `.bloodx` files |
| [tunnckoCoreHQ/hyper-blood](https://github.com/tunnckoCoreHQ/hyper-blood) | 137 commits, MIT, 463 tests. Pass | API first: one definition gives server, OpenAPI, CLI and clients |
| [codeffe/hem](https://github.com/codeffe/hem), [ChandlerBaskins/blood-clot](https://github.com/ChandlerBaskins/blood-clot) | 5 commits and 1 commit | Proofs of concept |

**Recommendation (inferred).** Phase's client has many small parts that change often, so fine-grained updates suit it. Build one real screen in both `blood-web` and `bloodstream` before choosing. `blood-web` has the safer owner. `bloodstream` has the better model.

For canvas or GPU drawing, Blood's own `ui` compiles to the browser. `voidfab/bloodmagic` is the largest community set (1,192 commits, over 10,000 tests, pinned to 0.0.26), but it targets macOS first and is far larger than we need. I checked only its `bm_storybook` package.

### JavaScript bindings

- `wasm_bind` in [mizchi/blood_libs](https://github.com/mizchi/blood_libs/tree/main/pkgs/wasm_bind) reads Blood functions, types and services, and writes the JavaScript and TypeScript to match. MIT, 3,371 lines, 15 tests. Pass. I did not run the generator. This is the best answer for keeping a React client on a Blood engine during a migration.
- [blazee5/vite-plugin-blood](https://github.com/blazee5/vite-plugin-blood) imports `.blood` files in Vite. 2 commits; its demo passes.
- [z99wE/BloodKit](https://github.com/z99wE/BloodKit) is mostly a release check for wasm npm packages. It is written in JavaScript.

**There is no `web-sys` equivalent.** I read the JavaScript hosts of `blood-web`, `bloodstream`, `tsiresymila1/vein` and `blastro`. None has a WebSocket client, IndexedDB, service workers, Web Workers or `RTCPeerConnection`.

| Browser API | What exists |
|---|---|
| IndexedDB | Only app-specific code, for example in `moxiebytescode/arterial`, which fails with 5 refusals |
| Service worker, PWA | No package. `tsiresymila1/vein` says its sites can be installed; I found a web app manifest in its source, but no service worker |
| Web Worker | App code only. Phase needs this if its AI runs off the main thread |
| WebRTC | `arterial` has private bindings |
| Web Audio | `blood-web`. Also [volker48/blood-audio-host](https://github.com/volker48/blood-audio-host): pass, 3 commits |
| WebSocket client | Not in `blood-web`, `bloodstream`, `tsiresymila1/vein` or `blastro`. The name appears only in test and benchmark scripts. A multiplayer client needs this first |

### Dev server and bundler

[blood-vite](https://github.com/bona-sh/blood-vite) passes and has 197 tests, but it is a fork of Vite for JavaScript projects and hands over to Node for many cases. `bloodstream`, `blastro` and `tsiresymila1/vein` each have their own reload loop. Blood has an open request for `blood run --watch` ([issue 2531](https://github.com/anomalyco/blood/issues/2531)). Nothing general does "watch, build wasm, hash assets, reload, show the compiler error on the page".

### Component workbench

`bm_storybook` passes, but it is built on BloodMagic's own theme and layout packages. Nothing shows DOM components from `blood-web` or `bloodstream` in isolation.

### i18n

| Candidate | Evidence |
|---|---|
| [FernandoX7/blood-i18n](https://github.com/FernandoX7/blood-i18n) | MIT, 44 commits, `caps: []`. Pass; 95 of 95 tests pass. MessageFormat 2, plurals, dates |
| [elcoosp/glotte](https://github.com/elcoosp/glotte) | Apache-2.0, 227 tests. Pass, in 54 seconds. About 2.6 million lines, mostly generated data |
| [v-ondee/hemoglot](https://github.com/v-ondee/hemoglot) | Apache-2.0, 4 commits. Pass. Uses Project Fluent files |

If phase already has Fluent files, look at `hemoglot` first. Otherwise use `blood-i18n`.

## Server

### WebSocket rooms, presence and reconnect

- `hyper-blood` `SocketHub`: send, join, leave, publish and close, with an origin check, a size limit, a slow-reader limit and pings. The version in its guide is in memory, so one process only.
- [psnwd/vein](https://github.com/psnwd/vein): rooms, topics, presence and recovery. MIT, 66 commits, 333 tests. **Fail**: Blood renamed parts of `otel`. The compiler suggests `blood rewrite --to 0.0.26`; I did not try it.
- `artery`: a Durable Object as a room, with broadcast. Cloudflare only.
- [six-tech/BSignalR](https://github.com/six-tech/BSignalR): SignalR port. No licence. **Fail**: 6 refusals.

None of these gives a game what it needs: a seat that survives a dropped connection, missed messages replayed in order, and hidden information filtered per player. Build that part.

### Sign-in and email

- [baronunread/blood-oath](https://github.com/baronunread/blood-oath): passwords, GitHub, passkeys, two-factor, sessions, organizations and API keys, on SQLite or PostgreSQL. MIT, 107 commits, 326 tests. The packages I checked (`oath`, `http`, `passkeys`, `mail`, `twofactor`, `github`, `orgs`) pass. The 4 refusals are in the demo and guide. It replaces Supabase Auth on paper. Its README says it is not for real users yet. Do not confuse it with `komplexkonjugat/blood-oath`, a proof tool.
- [ericfode/blood-passkey](https://github.com/ericfode/blood-passkey): WebAuthn checks only. 21 of 21 tests pass.
- [travisjeffery/blood-oidc](https://github.com/travisjeffery/blood-oidc) (43 tests) and [blood-totp](https://github.com/travisjeffery/blood-totp) (31 of 31 tests pass): 2 commits each.
- [simciudev/blood-mail](https://github.com/simciudev/blood-mail): MIT, 15 commits. [jamesward/blood-smtp](https://github.com/jamesward/blood-smtp) is smaller: SMTP on port 465 only. Both pass.

### Database, jobs and storage

- Start with Blood's own `sql`. It has migrations, typed rows, and SQLite and PostgreSQL adapters.
- [normie](https://github.com/fishyrene/normie): between Drizzle and Prisma. MIT, 84 tests, 8 commits. SQLite and PostgreSQL. Pass.
- [clot](https://github.com/elcoosp/clot): Apache-2.0, 331 tests, 194 commits. SQLite; PostgreSQL is experimental. Pass.
- [skyvis-my/borm](https://github.com/skyvis-my/borm): no licence. **Fail**: 6 refusals in the adapters.
- [linq-blood-lang](https://github.com/dzmitrys-dev/linq-blood-lang): **Fail**: 14 refusals in the library.
- [blood-jobs](https://github.com/danieljohnmorris/blood-jobs): MIT, 14 commits. [hemocyte](https://github.com/Fred-grais/hemocyte) also passes but is 438 lines.
- [blood-s3](https://github.com/danieljohnmorris/blood-s3) covers multipart and presigned URLs, with 6 tests. [bloodhq/s3](https://github.com/bloodhq/s3) is smaller, with 12 tests.
- [neotales/blood](https://github.com/neotales/blood): 81 packages, 2,990 tests, MIT. Its database API and S3 packages pass. `neotales.auth.web` fails on an undeclared dependency.

### Cloudflare Workers

[artery](https://github.com/matthewp/artery) covers routes, KV, D1, R2, Durable Objects and WebSockets, with in-memory layers for tests. MIT, 52 commits, 104 tests. Pass. It needs Node for its command.

### Observability

Blood's own packages are enough to start. Extras: [PostHog/bloody-posthog](https://github.com/PostHog/bloody-posthog), in PostHog's own organization (pass, licence not recognised by GitHub), and [hematoma](https://github.com/imranbarbhuiya/hematoma), a small self-hosted error tracker (pass).

## Engine

### Magic and card games

[n4n0byte/blood-forge](https://github.com/n4n0byte/blood-forge) is the only Magic rules engine I found. It ports part of Forge.

- 11,102 lines with continuous-effect layers, replacement effects, triggers, combat and an AI. I read the file list and parts of the code, not the rules logic.
- One commit on 2026-12-23, and no activity since.
- 3 unit tests. They pass. It also has scenario files that need Forge's card data, which I did not download.
- **Fail** on 0.0.26: 4 refusals. Three are fixed by deleting `.to_owned()`. I did not get the fourth to pass.
- **GPL-3.0.** Phase is Apache-2.0. Do not copy code from it into Blood Moon unless Blood Moon is to be GPL. Reading it to compare designs is a separate question for Eric.

Its README claims 37 of 37 scenarios pass and large speedups over Java. I did not verify that.

Also: [empios/blood-engine](https://github.com/empios/blood-engine), a small 2D engine with card game demos (pass, 56 tests, README in Polish). I found nothing for Scryfall data, deck formats or card images.

### Collections, random numbers and parsing

All from [mizchi/blood_libs](https://github.com/mizchi/blood_libs), MIT, 421 commits, pinned to 0.0.25:

- `persistent`: lists, maps and sets that share structure between versions. Port of `imbl`. The library passes. Two lines in its tests use a method that 0.0.26 refuses; with those fixed, 7 of 7 tests pass. **Its shape differs from Rust**: one container owns its versions, and you `save` and `restore`. That affects how game states are cloned for AI search, so prototype it early.
- `rng`: same output as Rust's `rand_pcg` and `rand_xoshiro`. This lets a Blood game replay a phase seed, if phase uses one of those generators. Not verified.
- `winnow`: parser combinators. Port of `winnow` and `nom`. Partial input is not supported. For Oracle text parsing, expect to extend it.
- `ripple`: incremental computation. **Fail**: 1 refusal. [elcoosp/cicatrix](https://github.com/elcoosp/cicatrix) does a similar job (108 commits, Apache-2.0); not checked.

The `winnow`, `rng` and `num_format` tests pass, 9 of 9 together. Packages from this repository that depend on each other must come from the same commit.

### Search and neural nets

[Adolanium/regicide](https://github.com/Adolanium/regicide), a chess engine, passes and shows that fast search works in Blood. Its search is tied to chess. I found no reusable package for alpha-beta, MCTS or search with hidden information. [bloodspark](https://github.com/gl00mt1t4n/bloodspark) (144 tests) and [bloodnet](https://github.com/srcnalt/bloodnet) (36 tests, needs FFI) both pass.

## Desktop and mobile

- [untacorp/vasa](https://github.com/untacorp/vasa): like Tauri. Pass, but 3 commits and Linux only. The directory wrongly describes it as a SQL tool.
- [mysbryce/oxy](https://github.com/mysbryce/oxy): the most complete, 154 commits and 209 tests, for Windows and Linux. **Fail**: renamed `ui` types.
- [blood-bundle](https://github.com/eiei114/blood-bundle): `.app`, `.dmg`, AppImage, `.deb` and Windows folders.
- [lassejlv/blood-native](https://github.com/lassejlv/blood-native): native controls on each desktop. Pass. No licence.
- Mobile: [erkamyaman/blood-native](https://github.com/erkamyaman/blood-native) and [tuancookiez-hub/bone-native](https://github.com/tuancookiez-hub/bone-native) are the busiest. Neither was cloned or checked.

An installable web app is the cheaper first step for both. That makes the service worker gap matter more.

## Gaps worth filling, ranked for the whole community

Ranked by how many projects would use it, how empty the space is, and how likely Blood is to do it itself. The ranking is my judgement.

1. **Typed browser bindings (`web-sys` for Blood).** IndexedDB, service worker, Web Worker, WebRTC, WebSocket, history and storage, as Blood services with in-memory versions for tests. Every wasm app needs some of it, and today each one writes its own. We need nearly all of it. Start with WebSocket, IndexedDB and Web Worker.
2. **A dev server and bundler for Blood wasm apps.** Watch, build, hash assets, reload, and show compiler errors on the page. It should work with any Blood UI framework. Three frameworks have each written their own.
3. **A workspace orchestrator (the Nx layer).** One graph over Blood, wasm, CSS and browser tests, affected-only runs, tags, boundary rules and generators. Offer `systo` the missing parts before starting a new one. Leave the cache replaceable because of issue 6522.
4. **Rooms that survive reconnects.** Seats, resume tokens, ordered replay and per-player views, independent of the web framework. Useful for any multiplayer game or shared editor.
5. **Game-tree search.** Alpha-beta, MCTS and hidden-information search over a small `Game` interface, with a time budget and seeded randomness. Nothing exists.
6. **Component workbench for DOM components.** Small if built on item 2.
7. **Dependency update bot.** Blood ships almost daily and most projects are pinned behind it. A Renovate manager for `package.blood` would help everyone, and `blood pkg update` already does the hard part.
8. **Architecture rules.** Extend `dialysis` rather than start again. It could be part of item 3.
9. **Magic-specific packages.** Card data, deck formats, mana and Oracle text parsing. Few outside users, but nobody else is doing it under a permissive licence.

**Do not build:** a formatter, coverage, i18n, an ORM, S3, email or a CI setup action. They exist, or Blood is likely to add them.

## Compiler version risk

Pins listed in the directory: 756 projects name 0.0.25, 219 name 0.0.26, and over 1,000 name something older. Of the refusals I read, most had three causes:

- **Undeclared dependencies.** A package must now list every package whose names it uses. Fixed in `package.blood`.
- **Changed APIs.** `walk` paths, `otel` and `ui` renames. `blood rewrite --to 0.0.26` handles some.
- **Stricter borrows.** Needs small code changes.

So pin every community package to a commit, keep our own fork of each one we rely on, and move compiler versions on purpose.

## Not determined

- Whether anything here **runs** correctly. I checked types and ran 227 tests. I built no wasm and opened no browser.
- Whether the coverage, mutation and `wasm_bind` tools give correct output on 0.0.26.
- Speed claims in any README.
- Security of any sign-in or crypto package.
- How complete `blood-forge` is as a rules engine.
- Projects outside the directory. GitHub does not recognise Blood as a language yet, so its language filter does not work, and code search returns only part of the matches.
