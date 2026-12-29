# Audit 06: Blood itself, tested by hand

Blood 0.0.26 on the workstation (12 threads, 64 GB, Clang 21), 2026-12-28. Everything here was run unless marked **[read]**. Four other agents were working on the same machine, so treat times as approximate. Community packages are in [04](04-blood-ecosystem.md).

## Verdict

The language can carry this project. The everyday loop is excellent, services make code testable, and the compiler enforces boundaries we enforce by script elsewhere. The risks are compile cost on very large enums, JSON shapes, server-side WebSockets, and a language that ships breaking releases about once a day.

## What works

| Test | Result |
| --- | --- |
| New project, test, run | About 1 second in total |
| Typed HTTP API with a generated client, on SQLite, using published `http`, `sql` and `sql.sqlite` | 43 lines; test passes without opening a socket |
| Rerun after no change (3-package workspace, 4 tests) | 9 ms, all 4 from cache |
| Rerun after editing one function | 215 ms; only the 2 tests that reach it ran, one of them in another package |
| Using a package not listed in `deps` | Compile error `undeclared_dep`, names the fix |
| Reading a file from a package with `caps: []` | Compile error `service_wiring` |
| WASM with no imports, loaded in Node | Works; exports memory, an allocator and our function |
| Argon2id, HMAC, ChaCha20, constant-time compare in `std.crypto` | Present **[read]**. All Blood cryptography is unaudited |
| Thread stack size on native | `std.sys.Thread.Options.stack_bytes` **[read]** |
| SQL migrations | `sql.migrate`, checksummed, forward only **[read]** |

## Large enums: the main technical risk

phase models the game as very large recursive enums. We measured `blood check`, cold, by variant count. Each generated variant had 0 to 3 fields drawn from `i64`, `u64`, `str`, `Vec<u64>` and, in the recursive version, `Option<Box<Self>>` and `Vec<Self>`.

| Enum | 50 | 100 | 200 | 400 |
| --- | ---: | ---: | ---: | ---: |
| No derives, exhaustive `match` | | 0.2 s | | 0.2 s |
| `Eq`, not recursive | | 0.5 s | 0.5 s | 2.9 s |
| `Eq`, recursive | 0.7 s | 2.2 s | **12.0 s** | |
| `Show`, recursive | | 0.8 s | 3.2 s | |
| `Hash`, recursive | | 0.6 s | 2.5 s | |
| `std.Json`, not recursive | 0.9 s | 1.5 s | 3.1 s | refused: step budget |

A 600-variant recursive enum with `Json, Eq, Hash, Show` was still checking after 5½ minutes, using 7 GB. We stopped it.

**Corrected 2026-12-28, after a second round of tests.** The cause is narrower than "recursive enums". It is a variant that holds `Vec<Self>` directly, under `@derive(Eq)`, and less so `Hash` and `Show`. At 300 variants that takes 10 s; with `Option<Box<Self>>`, or with the `Vec` inside a small struct, it takes 0.1 to 0.15 s. With the struct, 600 variants with `Eq, Hash, Show` check in 3.9 s. Reproduction and numbers: [derive-eq-vec-self.md](../upstream/derive-eq-vec-self.md).

**The design rule:** never put `Vec<Self>` straight into an enum variant; wrap it in a struct. Splitting also works: the same 600 variants in 12 enums of 50 check in 6.6 s cold and 0.1 s after a one-line edit. JSON still needs splitting at this size, because its derive has a step limit (problem 5).

Costs that remain for that grouped test (1,374 generated lines):

| Step | Time or size |
| --- | --- |
| First native test build | 16 s |
| Release build and run | 23 s |
| WASM build, `--opt z` | 26 s |
| WASM size | 1,038 kB raw, 247 kB gzip |

Most of that is derived code. Its size needs watching from the first real module.

Speed at run time is good. For 2,000 effects: clone 35 µs, JSON encode 0.58 ms, decode 0.55 ms, full round trip in WASM 24 ms including start-up.

## Copying the game state

phase copies its state before every action and in every AI step. We timed a 400-card board (each card has a name, four type words, counters, keywords and three ability lists) with ten edits, release build, 2,000 rounds:

| Method | Time per round |
| --- | ---: |
| Plain clone, then edit the copy | 69 µs |
| `persistent.HashMap` from [mizchi/blood_libs](https://github.com/mizchi/blood_libs) at `f2451ba`: save, edit, restore | 18 µs |

The restored state matched the original. `persistent` differs from Rust's `im`: one container owns all its versions, so it fits "try, then roll back" and not independent copies. Start with plain clones; switch if a profile says so.

## Problems found

| # | Problem | Evidence | Upstream issue | What we do |
| --- | --- | --- | --- | --- |
| 1 | `@derive(Eq)` is slow on an enum with `Vec<Self>` variants | [Reproduction](../upstream/derive-eq-vec-self.md). **A real defect** | None found | Wrap the `Vec` in a struct; report it |
| 2 | JSON derive has no `tag` + `content`, and refuses `tag` on a recursive enum | Tested; the docs say so for `tag`. **A missing feature, not a bug** | None found | Write our own deriver package |
| 3 | No untagged enums in JSON | Same | [#2895](https://github.com/anomalyco/blood/issues/2895), open | Same package |
| 4 | JSON derive refuses `Box<T>` | Tested. **A real gap, already reported** | [#5627](https://github.com/anomalyco/blood/issues/5627), open, with a patch | Use `Vec` in a struct, or an index arena |
| 5 | JSON derive has a limit of 20 million steps. It depends on the fields: one 400-variant enum passed, another failed, and 600 failed | Tested. **A documented kind of limit.** `@budget` works on functions and constants only, so the hint can't be followed | [#5979](https://github.com/anomalyco/blood/issues/5979) reports the same hint for `cli.Command` | Group enums that need JSON |
| 6 | No server side for a WebSocket connection. `http` hands over a raw socket after the upgrade; framing helpers and a native **client** exist ([07](07-3d-and-browser.md)) | `pkg/http` source | [#7673](https://github.com/anomalyco/blood/issues/7673), open | Community: `hyper-blood` has rooms ([04](04-blood-ecosystem.md)). Not run yet |
| 7 | The server can't accept `wss://` itself | | [#10687](https://github.com/anomalyco/blood/issues/10687), open | Caddy in front. Right choice anyway: Blood's TLS is unaudited |
| 8 | No WebSocket compression | | [#10688](https://github.com/anomalyco/blood/issues/10688), open | Send deltas |
| 9 | WASM stack is 1 MiB and has no setting. 4 KB frames trap between depth 250 and 500 | Test | [#2663](https://github.com/anomalyco/blood/issues/2663), open | Point `BLOOD_WASM_LD` at a small wrapper that adds `-z stack-size=16777216`. Then depth 3,500 works. The wrapper can be a Blood program ([07](07-3d-and-browser.md)) |
| 10 | A trap ends the whole server process **[read]** | `pkg/http/README.md` | | Run games in worker processes, or as WASM, so one bad card can't end every game |
| 11 | WASM has one thread **[read]** | `blood guide concurrency` | | Engine in a Web Worker |
| 12 | `blood-web` main does not pass `blood check` on 0.0.26 | **Not a Blood bug.** It is pinned to 0.0.23. From 0.0.26, a dependency whose exports call each other needs `allow_ffi: true`; adding that to two example manifests fixes it | | Its library is fine as is |
| 13 | No `dyn`, no shared pointers without a lock, no persistent collections in `std` or first-party packages | `blood guide traps`, search | None found | Measured below; not a blocker |
| 14 | A test and a function with the same name collide | Test | | Name tests as sentences |

## Tooling: what the `blood` command lacks

| Need | State |
| --- | --- |
| Formatter | No `blood fmt` |
| Line or branch coverage | Open issue [#4158](https://github.com/anomalyco/blood/issues/4158) |
| Custom lint rules, path scopes, ratchets, waivers with reasons | Not in `blood lint`. Its config has four keys: `allow`, `affine`, `lexicon`, `cache_keys`. Upstream's style guide names "declarative rule packs" from packages as a target, so talk to them before building **[read]** |
| Tasks that aren't Blood code | None |
| Dead code, rename migrations, profiling, benchmarks, fuzzing, model checking | All built in |

## The Blood team's other repositories

None of these are in `blood pkg search`. Star counts are from 2026-12-28.

| Repository | What it is | Use for us |
| --- | --- | --- |
| [blood-web](https://github.com/anomalyco/blood-web) (169★) | Web framework: static pages, islands, keyed DOM updates, single-page apps, canvas, WebGL2, audio. "Experimental and very early" | **The client.** Has pointer capture, measuring, dialogs, router. Lacks WebSocket, Web Workers, IndexedDB, service worker, WebRTC, dev server and hot reload |
| [bpack](https://github.com/anomalyco/bpack) (31★) | Builds OCI images from Dockerfiles without Docker | Server image |
| [thermite](https://github.com/anomalyco/thermite) (79★) | Infrastructure as code; Cloudflare and AWS plugins | Only if we deploy |
| [thorn](https://github.com/anomalyco/thorn) (148★) | Installs command-line tools from recipes, with a build store | A pinned `clang` and `wasm-ld` for CI. Not a monorepo runner |
| [casket](https://github.com/anomalyco/casket) (15★) | Runs one build in an isolated workspace | Sandbox for a task runner |
| [crypt](https://github.com/anomalyco/crypt) (333★) | Mail client with a server per machine; about 197,000 lines of Blood | The best large example to read |
| `setup-blood` action in the Blood repository | Installs the pinned toolchain in GitHub Actions and caches it | CI |

## Release pace

Eight releases from 0.0.19 (22 December) to 0.0.26 (28 December), and every one from 0.0.21 on lists breaking changes, except the 0.0.25 patch. `blood rewrite --to` migrates most code. Community packages lag behind by several versions. Pin the toolchain, upgrade on purpose, and copy fragile dependencies into the workspace.
