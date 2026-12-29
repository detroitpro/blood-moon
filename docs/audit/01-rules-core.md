# Audit 01: the rules core

Source: `/home/detroitpro/projects/reference/phase`, commit `2111541` (2026-12-28), version 0.153.0. All paths below are relative to that folder.

Scope: the crates `engine`, `phase-parser`, `phase-ast`, `phase-ai`, `draft-core`, `seat-reducer`, `state-codec`, `combo-table-gen`, `engine-inventory-gen`, `manabrew-compat`, `probe-pin`, `feed-scraper`, `phase-llm`, plus `data/`, `fixtures/` and the card-data pipeline. The client, the server and Blood itself are covered by other audits.

## How the numbers were made

- Nothing was built or run from the repo. All counts come from `git ls-files` plus scripts that read the text.
- A script removed comments and string contents, found every `#[cfg(test)]` and `#[test]` item by matching braces, and followed `#[cfg(test)] mod x;` to its file.
- "Production lines" means lines with code on them, outside test code. Blank lines and comments are not included.
- Feature counts are text matches in production code with comments removed. Read them as sizes, not as exact figures.
- Code behind a non-default feature flag (not a test flag) counts as production.
- Card statistics come from the published card data of 2026-12-27 (`card-data-18cd98e658b6572c.json` at data.phase-rs.dev). It was built from commit `229df7d`, one day before our clone.
- **(inferred)** marks a judgement or an estimate. Everything else was measured or read in the source.

## Summary

- The scope has 5.41 million lines of Rust. **1.02 million are production code.** 3.31 million are test code. The rest is comments and blank lines.
- The engine crate has 4.04 million lines. **649 thousand (16%) are production code.** 65% is tests.
- Very little of it is generated. The size is real, hand-written (mostly agent-written) logic.
- The code is plain Rust: no `unsafe`, no `async`, almost no threads, no custom proc macros. It leans very hard on five things: big enums with exhaustive `match`, serde derives, persistent collections, `nom`, and closures with iterators.
- The best test oracle is the published card data: 36,409 records, each with the Oracle text and the typed result. For the rules, no ready-made state-by-state oracle exists. We have to record one from the Rust engine.

---

## 1. Size

### Per crate

| Crate | Rust files | All lines | Production | Test code | Comments | Blank | `#[test]` |
|---|---:|---:|---:|---:|---:|---:|---:|
| engine | 3,806 | 4,041,216 | 648,715 | 2,633,415 | 534,696 | 224,425 | 47,831 |
| phase-parser | 114 | 881,170 | 235,356 | 433,836 | 172,157 | 39,824 | 14,715 |
| phase-ai | 287 | 303,303 | 67,087 | 176,322 | 40,873 | 19,023 | 4,351 |
| phase-ast | 37 | 99,036 | 45,238 | 20,160 | 29,504 | 4,134 | 653 |
| draft-core | 16 | 38,825 | 9,804 | 21,693 | 5,149 | 2,179 | 464 |
| phase-llm | 21 | 24,051 | 5,861 | 13,133 | 3,682 | 1,375 | 370 |
| manabrew-compat | 1 | 10,241 | 4,005 | 4,335 | 1,385 | 516 | 115 |
| probe-pin | 12 | 7,138 | 1,954 | 3,299 | 1,399 | 486 | 89 |
| state-codec | 6 | 4,079 | 1,112 | 2,673 | 113 | 181 | 50 |
| combo-table-gen | 3 | 1,361 | 876 | 352 | 40 | 93 | 17 |
| feed-scraper | 4 | 1,326 | 720 | 383 | 92 | 131 | 15 |
| seat-reducer | 3 | 1,096 | 331 | 602 | 77 | 86 | 21 |
| engine-inventory-gen | 1 | 428 | 306 | 0 | 93 | 29 | 0 |
| **Total** | **4,311** | **5,413,270** | **1,021,365** | **3,310,203** | **789,260** | **292,482** | **68,691** |

### What the 4 million engine lines are

| Part | Lines | Share |
|---|---:|---:|
| Integration tests (`crates/engine/tests/`, 3,293 files) | 1,771,296 | 44% |
| Tests inside `src/` files | 736,686 | 18% |
| Test-only files inside `src/` (for example `game/scenario.rs`, `game/casting_tests.rs`) | 125,433 | 3% |
| Production code | 648,715 | 16% |
| Comments (about 60% of them in test code) | 534,696 | 13% |
| Blank | 224,425 | 6% |

There is no block of generated Rust. The large generated files are data: `crates/phase-ast/data/known-tokens.toml` (6.5 MB, 3,000 tokens) and the test card fixture `crates/engine/tests/fixtures/integration_cards/` (35.7 MB, 10,771 cards).

### Engine by module

| Module | Files | Production | Test code |
|---|---:|---:|---:|
| `src/game/*.rs` | 184 | 398,764 | 528,939 |
| `src/game/effects/` (one file per effect family) | 201 | 111,962 | 204,900 |
| `src/types/` | 32 | 73,889 | 52,632 |
| `src/analysis/` (infinite loop detection) | 15 | 25,128 | 34,454 |
| `src/ai_support/` (legal action generation) | 15 | 16,623 | 14,690 |
| `src/database/` | 31 | 11,949 | 21,665 |
| `src/bin/` (16 command line tools) | 16 | 9,510 | 3,802 |
| the rest | 19 | 890 | 1,037 |

Useful groupings across those files:

| Subsystem | Production lines |
|---|---:|
| Casting, costs and mana (13 files) | 89,634 |
| Loop detection and shortcuts, CR 733 (21 files) | 38,741 |
| Coverage report, log text, debug, counters (4 files) | 19,456 |
| Interaction protocol and display views (3 files) | 18,177 |
| Combat (4 files) | 15,135 |

A first port can leave out loop detection, coverage, log text and the interaction protocol. That is about 76,000 lines **(inferred: they look separable, but `engine.rs` and `GameState` do reference them)**.

### Largest files by production lines

| Production | All lines | File |
|---:|---:|---|
| 44,136 | 75,056 | `crates/phase-parser/src/parser/oracle_effect/mod.rs` |
| 39,618 | 96,286 | `crates/engine/src/types/game_state.rs` |
| 35,125 | 51,016 | `crates/engine/src/game/casting.rs` |
| 30,578 | 93,670 | `crates/engine/src/game/effects/mod.rs` |
| 28,909 | 62,794 | `crates/phase-ast/src/types/ability.rs` |
| 25,210 | 49,113 | `crates/engine/src/game/casting_costs.rs` |
| 20,178 | 47,342 | `crates/engine/src/game/replacement.rs` |
| 19,865 | 75,132 | `crates/engine/src/game/triggers.rs` |
| 19,163 | 31,479 | `crates/phase-parser/src/parser/oracle_trigger.rs` |
| 18,798 | 33,978 | `crates/engine/src/game/engine.rs` |

The 20 largest engine files hold 330,715 production lines, half of the engine.

### Enums and structs

The scope has 2,780 enums with 12,626 variants, and 2,641 structs with 12,390 named fields.

| Enum | Variants | Where |
|---|---:|---|
| `EffectKind` | 246 | `phase-ast/src/types/ability.rs` |
| `Effect` | 244 | same file, line 26188, 4,218 lines long |
| `Keyword` | 200 | `phase-ast/src/types/keywords.rs` |
| `TriggerMode` | 176 | `phase-ast/src/types/triggers.rs` |
| `GameEvent` | 155 | `engine/src/types/events.rs` |
| `WaitingFor` | 153 | `engine/src/types/game_state.rs:31251` |
| `GameAction` | 146 | `engine/src/types/actions.rs:177` |
| `StaticMode` | 132 | `phase-ast/src/types/statics.rs` |
| `FilterProp` | 108 | `phase-ast/src/types/ability.rs` |
| `QuantityRef` | 105 | same |
| `PolicyId` (AI) | 93 | `phase-ai/src/policies/registry.rs` |
| `TriggerCondition` | 87 | `phase-ast/src/types/ability.rs` |
| `TargetFilter` | 63 | same |
| `AbilityCondition` | 61 | same |
| `ContinuousModification` | 60 | same |

| Struct | Fields |
|---|---:|
| `GameState` | 461 (86 of them `serde(skip)`, 143 are `Option`, 54 start with `pending_`) |
| `GameObject` | 195 |
| `ResolvedAbility` | 86 |
| `DerivedViews` | 78 |
| `PendingCast` | 61 |
| `AbilityDefinition` | 59 |

### Functions

There are about 34,100 production functions. The median is 14 lines. 95 are longer than 500 lines and 25 are longer than 1,000.

| Lines | Function | File |
|---:|---|---|
| 6,638 | `handle_resolution_choice` | `engine/src/game/engine_resolution_choices.rs:4399` |
| 5,267 | `parse_effect_chain_ir_body` | `phase-parser/src/parser/oracle_effect/mod.rs:56863` |
| 4,527 | `apply_non_priority_pass_action` | `engine/src/game/engine.rs:16392` |
| 3,806 | `resolve_chain_body` | `engine/src/game/effects/mod.rs:33887` |
| 2,849 | `candidate_actions_broad_with_probe` | `engine/src/ai_support/candidates.rs:1066` |

---

## 2. Architecture

### Crate graph

```
phase-ast  <-  phase-parser  <-  engine (package "phase-engine")
                                   ^
   phase-ai, draft-core, state-codec, combo-table-gen, manabrew-compat  -> engine
   seat-reducer -> engine, phase-ai
   phase-llm    -> engine, phase-ai, draft-core (optional)
   feed-scraper, probe-pin, engine-inventory-gen  -> nothing in the workspace
```

Outside this scope, `engine-wasm`, `draft-wasm`, `server-core`, `phase-server` and `lobby-broker` depend on these crates.

What each small crate does:

| Crate | Role | Needed for a port? (inferred) |
|---|---|---|
| draft-core | Draft pods, packs, picks, sealed pools, per-seat views | Later |
| seat-reducer | Pre-game seat changes as a small reducer | Later, easy |
| state-codec | Exact JSON state bytes, SHA-256 state hash, full and delta frames | Yes, and early: it defines the state hash |
| combo-table-gen | Filters a Commander Spellbook export into a facts table | No |
| engine-inventory-gen | Lists all enums by parsing the Rust source with `syn` | No, but Blood would want the same idea |
| manabrew-compat | Adapter to another project's wire format. AGPL-3.0 because of its dependency | No |
| probe-pin | Mutation testing helper for the upstream authors | No |
| feed-scraper | Downloads metagame decks from a website | No |
| phase-llm | Prompts and response parsing for an LLM opponent. No networking inside | Later, optional |

### Core types

- `GameState` is one flat struct. It is declared through a macro (`declare_game_state!`, `game_state.rs:39503`) that also produces a private mirror for deserialising. The macro exists so that a new field can never be forgotten in the restore path.
- `GameAction` is every input a player can give. `WaitingFor` is every question the engine can ask. `GameEvent` is every thing that happened. All three are tagged enums and cross the wire as JSON.
- `AbilityDefinition` is the printed ability. It holds a boxed `Effect`, an optional cost, conditions, and a boxed `sub_ability` and `else_ability`. `Effect` can hold an `AbilityDefinition` again, so the two types are mutually recursive.
- `ResolvedAbility` is the ability on the stack: the same effect plus targets, source identity and chosen values.
- `TargetFilter` with `FilterProp` describes which objects match. `QuantityExpr` and `QuantityRef` describe numbers that depend on the game.
- Objects have an id plus an incarnation number, so a card that left and came back is a new object (CR 400.7).

### The reducer

Entry points, all in `crates/engine/src/game/engine.rs`:

| Function | Use |
|---|---|
| `apply(&mut GameState, actor, GameAction) -> Result<ActionResult, EngineError>` (line 950) | the normal entry |
| `apply_with_rejection` | same, with safe error codes for clients |
| `apply_for_simulation` | same rules, skips display work, used by the AI |
| `apply_interaction` | the newer protocol based on opaque choice ids |

The project calls this a pure reducer. In practice it changes the state in place through `&mut`. It takes a snapshot first and restores it if the action fails. The snapshot is cheap only because the big containers are persistent.

One action goes through these steps: check the actor, take the snapshot, run the handler for the current `WaitingFor`, then `run_post_action_pipeline` (`engine_priority.rs:67`), which checks state-based actions, collects triggers and gives priority.

### The rule subsystems

| Rule area | How it works | Where |
|---|---|---|
| Priority | A set of players who passed, plus auto-pass modes and phase stops stored in the state | `game/priority.rs` (720 lines) |
| Stack | `im::Vector<StackEntry>`. The top resolves through `resolve_top` | `game/stack.rs` (5,288) |
| Effects | A match over `Effect` calls a handler per effect. `resolve_ability_chain` walks `sub_ability` links | `game/effects/` |
| Layers | 11 layer steps from CR 613 in a fixed enum. Everything resets to base values, then effects are gathered, sorted by timestamp or by dependency, and applied. Dependency cycles are found with Tarjan's algorithm. A dirty flag allows a cheaper update when only new objects entered | `game/layers.rs` (10,823) |
| Triggers | Events are matched against trigger definitions. A `HashMap<TriggerMode, fn>` holds the matcher functions. Waiting triggers are queued and ordered by player | `game/triggers.rs` (19,865), `trigger_matchers.rs` (5,466) |
| Replacement effects | An action first becomes a `ProposedEvent` (31 variants). A registry of function pairs (matcher, applier) may change it. Two or more candidates pause for a player choice | `game/replacement.rs` (20,178) |
| State-based actions | A loop runs until nothing changes, with an upper limit | `game/sba.rs` (2,015) |
| Zone moves | One pipeline for all moves, so replacement and "enters with" effects apply once | `game/zone_pipeline.rs` (10,037), `zones.rs` (3,587) |
| Legal actions | Generates candidates for every `WaitingFor`, then tests them by cloning the state and applying them | `ai_support/` |

The source is annotated with rule numbers: 138,466 references to 2,380 different rules in the three core crates.

### How a choice pauses the game

There are no coroutines and no async. A pause is data:

1. The handler stores what is left to do and sets `state.waiting_for` to one of 153 variants.
2. `apply` returns.
3. The next action must answer that question. The handler reads the stored work and continues.

The leftover work lives in two places, because a migration is half done:

- New style: `ResolutionStack`, a last-in first-out stack of `ResolutionFrame` (30 kinds), in `types/resolution.rs`.
- Old style: 54 separate `pending_*` fields on `GameState`.

The module comment says so itself: unmigrated families "remain in their legacy `GameState` slots". A new implementation should use only the frame stack.

### Hidden information

`game/visibility.rs` (6,031 lines) clones the state and blanks what a viewer may not see: `filter_state_for_viewer(state, viewer)`, plus versions for spectators, for events and for error messages. The main function is 2,207 lines long, because every new field that can hold a hidden card needs handling there.

The shipped AI presets search on the real state (`determinization_samples: 0`), so the AI sees hidden cards. The comments in `phase-ai/src/config.rs` call this a product decision of 2026-07-18.

### Determinism and random numbers

- `GameRng` wraps ChaCha20 (`rand_chacha` 0.9) and is seeded with a `u64`. The seed and the stream position are saved with the game.
- A draw must say what it is for: placement (shuffle) or outcome (coin, die).
- Replays rely on this: `ReplayLog` holds the seed, the decks and the actions, nothing else (`types/replay.rs`, `game/replay.rs`).
- Known weak spot: standard `HashMap` and `HashSet` use a random seed per process, and their order leaked into AI decisions (upstream issue #4878). Tests aggregate over several processes to hide it. The card export also differs on about 20 cards between two runs, according to the project's own reference guide.

---

## 3. Card data pipeline

```
MTGJSON (AtomicCards about 156 MB, plus sets, decks, types)
  -> scripts/gen-card-data.sh
     -> tokens-gen          -> known-tokens.toml (committed, embedded at build time)
     -> oracle-gen          -> card-data.json, card-names.json
     -> card-data-validate  -> loads the result through the runtime loader
     -> coverage-report     -> coverage-data.json, coverage-summary.json
     -> oracle-gen set-list, oracle-gen decks -> set-list.json, decks.json
  -> uploaded as card-data-<hash>.json
```

- The download is refreshed once a week. The source is not committed: `data/mtgjson/` has only a test sample.
- `oracle-gen` parses cards on all cores with `thread::scope` and merges in sorted order.
- The file name holds a content hash, so an old client keeps loading the data it was built for.

Measured sizes of the published files:

| File | Raw | Brotli |
|---|---:|---:|
| card-data (36,409 faces) | 101.9 MB | 7.6 MB |
| coverage-data.json | 68.9 MB | 6.9 MB |
| draft-pools.json | 49.9 MB | 2.8 MB |
| decks.json (1,396 decks) | 3.8 MB | 0.4 MB |
| card-names.json | 0.7 MB | 0.2 MB |

Inside card-data, triggers take 21 MB, rulings 19 MB and abilities 18 MB. Rulings are display text, so a port's engine file could be much smaller.

**Loading.** Both WASM bridges call `CardDatabase::from_export_bytes` (`engine/src/database/card_db.rs:427`). It keeps the JSON text in memory, checks every record once, stores the byte range of each card, and builds the typed card on first use. This needs `serde_json`'s `RawValue`. Native tools use `from_export`, which types every card at once. I did not trace the server's load call.

**Coverage.** A face counts as supported when it has no gap: no `Unimplemented` effect, no `Unknown` trigger or keyword, a handler registered for each trigger and static mode, no parse warning, and no entry in `confirmed-misparses.toml` (`game/coverage.rs`, 13,677 lines). Published result: **30,656 of 36,409 faces, 84.2%.**

| Format | Supported |
|---|---:|
| Pauper | 95.4% |
| Standard | 93.7% (5,367 of 5,725) |
| Pioneer | 91.7% |
| Modern | 91.4% |
| Commander | 88.5% |
| Vintage | 88.8% |

---

## 4. The Oracle-text parser

- It is hand-written on `nom` 8. There is no grammar file. Text is lower-cased and parsed as `&str` slices without copying.
- Upstream enforces combinators with a pre-commit script, but older string matching remains (217 `strip_prefix`/`strip_suffix` calls in the parser).

Size of the grammar:

| Measure | Count |
|---|---:|
| Production lines | 235,356 |
| Functions | 8,525 |
| Functions that return a nom result | 2,334 |
| Functions named `parse_*` or `try_parse_*` | 4,119 |
| `tag(...)` calls | about 17,500 |
| Different literal strings in `tag` | 6,144 |
| `alt(...)` calls | about 4,450 |

Phases, from `parser/oracle.rs`:

1. Replace the card's own name with `~`.
2. Go line by line through a priority router: keywords, triggers, activated abilities, static abilities, replacement effects, then plain effects.
3. Produce `OracleDocIr`: items in source order, each with an id and a byte range.
4. Lower the items to the final `AbilityDefinition`, `TriggerDefinition`, `StaticDefinition` and `ReplacementDefinition`.

**Errors.** The parser never fails a whole card. Text it cannot read becomes `Effect::Unimplemented { name, description }`, made only through `Effect::unimplemented()` (241 call sites). A second pass, `swallow_check.rs` (4,771 lines), compares the text with the result and warns when a phrase such as "if" or "until" was read but left no trace. `confirmed-misparses.toml` lists cards known to parse wrongly.

**A port does not need the parser at first.** The engine reads finished card JSON. The parser is a separate program with a clean border, and it can be ported later or never.

---

## 5. The AI

- **Search:** alpha-beta over a beam of the best-ranked candidates, with iterative deepening, a transposition table, killer moves and a short rollout at the leaves (`phase-ai/src/planner/mod.rs`, `search.rs`). Each step clones the state and calls `apply_for_simulation`.
- **Ranking:** 81 tactical policies behind a trait (`TacticalPolicy`, held as `Vec<Box<dyn TacticalPolicy>>`). They are 27,783 of the crate's 67,087 production lines.
- **Evaluation:** a weighted sum of 9 features with separate weights for early, middle and late turns (`eval.rs`). Five weights per phase are learned from 90.4 million 17Lands samples. The other four are set by hand.
- **Tuning:** `ai-tune` implements CMA-ES by hand and uses `rayon`.

| Level | Depth | Nodes | Rollout depth |
|---|---:|---:|---:|
| VeryEasy, Easy | no search | 0 | 0 |
| Medium | 2 | 24 | 1 |
| Hard | 3 | 48 | 2 |
| VeryHard | 3 | 64 | 2 |
| CEDH | 3 | 96 | 2 |

- The branching limit is 5. The time budget is 1,500 ms per decision. On WASM the depth is capped at 2 and the nodes are cut by a third.
- **Measurement mode** switches the clock off, so results depend only on the seed. A port should copy this from the start.
- **Threads:** the search itself is single-threaded. In the browser, 2 to 4 web workers score the root moves in parallel, each with its own copy of the state sent as JSON. Native threads appear only in tools.

Node counts this small show how expensive one `apply` is. **(inferred)** A faster core would improve the AI directly.

---

## 6. External crates

This is the "what must exist in Blood" list. "Files" and "uses" count production code: files that name the crate, and paths such as `serde_json::from_str`. Imported names are used far more often than the path count shows, so notes give better counts where they matter.

### Needed by the shipped rules core

| Crate | Files | Uses | What it is used for | How central |
|---|---:|---:|---|---|
| `serde` 1 (derive, rc) | 174 | 512 | Turning nearly every type to and from JSON. 2,333 `Serialize` and 2,276 `Deserialize` derives | **Critical.** It is the save format, the wire format and the card format |
| `serde_json` 1 (raw_value) | 82 | 756 | JSON text, dynamic `Value` (227 direct uses, many in old-save upgrades), `RawValue` for lazy cards | **Critical** |
| `im` 15 | 26 | 220 | Persistent `Vector` (233), `HashMap` (96), `HashSet` (26). Cheap state clones | **Critical** |
| `nom` 8 | 79 | 1,237 | The Oracle parser, about 17,500 `tag` and 4,450 `alt` calls | **Critical for the parser**, not for the engine (3 engine files) |
| `rand` 0.9 | 49 | 85 | Shuffle (25), range (16), choose (16), for the game and the AI | **High**, must match bit for bit to replay Rust games |
| `rand_chacha` 0.9 | 7 | 7 | The ChaCha20 generator inside `GameRng`, with seek and position | **High**, same reason |
| `thiserror` 2 | 18 | 30 | 330 `#[error("...")]` messages on error enums | Medium, easy to replace by hand |
| `strum` 0.27 | 15 | 34 | List all variants, count variants, variant name as text, tag-only copy of an enum | Medium. Small, but needs language support |
| `sha2` 0.10 | 10 | 10 | State hash, card data hash, prompt identity | Medium. One function: SHA-256 of bytes |
| `tracing` 0.1 | 33 | 100 | Log lines | Low |
| `smallvec` 1 | 6 | 17 | Short lists without heap allocation | Low, a speed detail |
| `rustc-hash` 2 | 4 | 4 | Fast fixed hash for object ids | Low, but a fixed-seed hash is needed anyway |
| `web-time` 1 | 5 | 6 | A clock that works on WASM | Medium for the AI budget |
| `indexmap` 2 | 2 | 2 | Replacement registry in insertion order | Low, a list would do |
| `petgraph` 0.6 | 2 | 4 | Tarjan's strongly connected components, for layer dependencies and loop detection | Low, one algorithm |
| `toml` 0.8 | 4 | 14 | Token catalog, converted to JSON at build time | Low |
| `serde_ignored` 0.1 | 1 | 1 | Finds unknown JSON fields | Low |

### Needed only by tools

| Crate | Files | Uses | What it is used for | How central |
|---|---:|---:|---|---|
| `clap` 4 | 3 | 4 | Command line options in 3 tools | Low |
| `anyhow` 1 | 7 | 20 | Error handling in tools | Low |
| `tracing-subscriber` 0.3 | 3 | 7 | Prints logs in tools | Low |
| `mimalloc` 0.1 | 15 | 30 | Faster allocator in native AI tools | Low |
| `rayon` 1 | 1 | 1 | Parallel games in `ai-tune` | Low |
| `flate2` 1 | 1 | 1 | Reads gzip in `combo-table-gen`; 49 test files also use it | Low, but wanted for fixtures |
| `regex` 1 | 2 | 2 | Text checks in 2 tools | Low |
| `walkdir` 2 | 1 | 1 | Lists source files | Low |
| `syn` 2, `proc-macro2` 1 | 1 | 4 | Reads Rust source for the enum inventory; 7 test files also check source rules this way | Tool only |
| `ts-rs` 12 | 2 | 68 | TypeScript types for the interaction protocol, behind a flag | Medium for the client border |
| `similar` 2 | 1 | 4 | Text diff in `probe-pin` | None |
| `reqwest` 0.12 (blocking) | 3 | 4 | Downloads pages in `feed-scraper` | None |
| `scraper` 0.22 | 1 | 1 | Reads HTML in `feed-scraper` | None |
| `manabrew-protocol` 5.2 | 1 | 14 | Types of another project. AGPL-3.0 | None |
| `same-file` 1 | 0 | 0 | Declared for Windows only. I found no direct use | None |

### Test-only

| Crate | Test files | Uses | What it is used for |
|---|---:|---:|---|
| `insta` 1 | 10 | 266 | 316 JSON snapshot assertions |
| `tempfile` 3 | 18 | 41 | Temporary folders (also used by `probe-pin` itself) |
| `crc32fast` 1 | 0 | 0 | Checksum of the fixture cache (1 use, in test-support code) |
| `proptest` 1 | 1 | 2 | One property test file, `engine_invariants.rs` |
| `assert_matches` 1.5 | 2 | 8 | Pattern assertions |
| `pretty_assertions` 1 | 4 | 4 | Readable differences |
| `libc` 0.2 | 1 | 9 | Reads the thread's stack limits |
| `url` 2 | 1 | 2 | Checks LLM request addresses |

### Standard library parts that count as dependencies

Blood must also offer: hash and tree maps and sets, shared pointers with copy-on-write, string slices with Unicode lower-casing, number formatting, `f64` maths, files, paths, process exit codes, environment variables, a monotonic clock and, for tools, threads.

---

## 7. Rust features a port must replace

Counts are production code in all 13 crates.

### Derives (4,723 sites)

| Derive | Count | Derive | Count |
|---|---:|---|---:|
| Clone | 4,225 | Copy | 2,154 |
| Debug | 4,073 | Default | 756 |
| PartialEq | 3,511 | Hash | 359 |
| Eq | 3,297 | PartialOrd, Ord | 230 each |
| Serialize | 2,333 | TS (ts-rs) | 67 |
| Deserialize | 2,276 | thiserror | 50 |

There are no proc macros of the project's own. There are 34 `macro_rules!` macros. The important ones declare `GameState` and generate tree walkers over `Effect` (`phase-ast/src/types/ability_visit.rs`).

`Debug` output is not only for people: loop detection compares some values by their `Debug` text (`analysis/repetition_delta.rs`).

### Serde shapes (5,844 attributes)

| Attribute | Count | Meaning for a port |
|---|---:|---|
| `default` | 4,520 | A missing field gets a default value |
| `skip_serializing_if` | 2,907 | Empty fields are left out of the JSON |
| `tag` | 399 | 227 enums as `{"type": "X", ...fields}`, 172 with `content` as `{"type": "X", "data": ...}` |
| `rename_all` | 243 | Name style |
| `serialize_with`, `deserialize_with`, `with` | 343 | Own code for one field, often sorted map output |
| `skip` | 125 | Not saved |
| `rename`, `alias` | 162 | Other names, `alias` is for old saves |
| `untagged` | 67 | Try each variant in turn |
| `deny_unknown_fields` | 52 | Strict input |
| `transparent` | 46 | An id type is written as a plain number |
| `flatten` | 32 | Fields of an inner struct in the outer object |
| `remote`, `from`, `try_from`, `into` | 45 | Convert through another type |

On top of that there are 46 hand-written `Serialize` and 78 hand-written `Deserialize` implementations. Enums without a `tag`, such as `StaticMode`, use serde's default shape: a plain string, or an object with one key.

### Language features

| Feature | Count | Note |
|---|---:|---|
| `match` | 14,171 | Exhaustive matching is a stated rule of the project |
| `if let` | 12,738 | |
| `let ... else` | 3,966 | |
| `matches!` | 8,697 | |
| Iterator methods | 51,993 | The dominant style |
| Closures | about 48,600 (rough) | |
| `?` operator | 16,353 | |
| `.clone()` | 10,974 | |
| `as` number casts | 2,475 | |
| Checked or saturating maths | 1,270 | |
| `expect(` / `unwrap()` | 1,414 / 146 | |
| Lifetime parameters | 2,973 | A third are in the parser |
| `impl Trait` in arguments or results | 1,387 | |
| `impl X for Y` | 925 | |
| Traits defined | 38 | Few. Traits are not the core of the design |
| `dyn` | 264 | 170 are `dyn Fn` or `dyn FnMut` |
| Function pointers in registries | 2 registries | Trigger matchers and replacement handlers |
| `Box<` types | 985 | Mostly to keep recursive types and big fields small |
| `Arc<` types | 228 | Shared, immutable card data on objects |
| `Arc::make_mut` style writes | 121 | Copy on write |
| Pointer equality (`ptr_eq`) | 28 | Fast "nothing changed" checks |
| `Rc<` | 13 | |
| `RefCell`, `Cell` | 105 | Mostly in thread-locals |
| `thread_local!` | 44 | See section 10 |
| `Drop` implementations | 33 | Mostly guards that reset a thread-local |
| `const` items / `static` items | 1,204 / 164 | |
| `const fn` | 104 | Includes compile-time checks that fail the build when an old-save shim expires |
| `OnceLock`, `LazyLock` | 129 | Tables built once |
| `Mutex`, `RwLock` | 18 | 13 in the AI crate |
| `debug_assert` | 436 | |
| `mem::take`, `mem::replace` | 322 | |
| `unsafe` | 0 | |
| `async` | 0 | |
| `catch_unwind` | 5 | AI tools only |
| Native thread starts | 5 | Tools and AI tools |

### Collections in types

`Vec` 13,055, `HashSet` 843, `HashMap` 734, `BTreeMap` 401, `BTreeSet` 351, `im::Vector` 234, `im` maps and sets 130, `SmallVec` 25.

The most important container is `ObjectMap` (`engine/src/types/object_map.rs`): an `im::HashMap<ObjectId, Arc<GameObject>>`. Cloning a state shares every object. Writing to one object copies only that object.

### Build features

- One `build.rs` in scope (`phase-ast`): converts TOML to JSON for embedding.
- 684 `feature = "..."` conditions. Most are `test-support`. Others are `cli`, `audit`, `combo-verify`, `bracket-corpus`, `interaction-bindings`, `tune`, `scenario-benches` and `draft`.
- The toolchain is a pinned nightly. `recursion_limit` is raised to 512 in the three core crates.
- Tests and the shipped WASM both need a 16 MB stack (`.cargo/config.toml`).

---

## 8. Tests, and which can judge a Blood port

### How upstream tests

- **Scenario DSL** (`game/scenario.rs`, 5,825 lines, test-only). `GameScenario` builds a board, `CardBuilder` builds cards or parses Oracle text, `GameRunner` sends actions and checks the result. 3,046 engine test files use it.
- **Integration tests:** 30,739 test functions in 3,282 module files, mostly one file per card or bug. They are linked into 5 test programs.
- **Snapshots:** 324 `.snap` files. 298 of them are for the parser.
- **Card fixture:** 10,771 finished card records as JSON lines.
- **Property tests:** one file.
- **AI gates:** seeded games and counter baselines in `phase-ai/baselines/`.
- CI splits the run into 5 shards.

### What is language-neutral

| Asset | Size | Value as an oracle |
|---|---|---|
| **Published `card-data.json`** | 36,409 faces, each with `oracle_text` and the typed result | **Best for the parser and the card loader.** Compare field by field. About 20 faces are noise. Needs the matching MTGJSON file for keywords and types |
| Parser snapshots (`*.snap`) | 298 | Good. JSON after a short text header |
| Test card fixture (`integration_cards/*.jsonl`) | 10,771 cards | Good, and already in the repo |
| Saved games in fixtures | about 158 files with a full `GameState` | Good for load and save tests. Hard: they need all 461 fields |
| `fixtures/adapter-contract/` | 15 files | Good for JSON shapes at the client border |
| Replays (`ReplayLog`) | 44 files, 13,071 actions, 23 action types | Useful as format samples. Weak as an oracle: they are format 11 to 13 and the current format is 21, so they use old rule variants. They hold actions but no states |
| `data/combo-seeds.json` | 485 combos | Later, for loop detection |
| Scenario tests | 30,739 functions | Not neutral. They are Rust code |

### The missing piece: a recorder

No tool in the repo writes a state after every action. We should build one. All the needed functions are public: `reconstruct_initial_state`, `apply`, `legal_actions`, the AI's `choose_action`, and `state_codec::state_hash`.

Proposal **(inferred, not tried)**:

1. A small Rust program outside the clone that links `phase-engine` and `phase-ai`. It plays seeded games between two AI players with decks from our card subset. For each step it writes one JSON line: the action, the legal actions, the events, and a reduced view of the state.
2. The reduced view is our own small format: life, zones, tapped, counters, power and toughness, stack, phase, who must act. Comparing the full state is not realistic, because it has 461 fields.
3. The Blood engine reads the same file, applies the same actions and compares the view after each step.
4. Second stage: in a private copy, record at the engine's own action boundary (`apply_action_boundary` in `engine.rs`) and run the upstream tests. `GameRunner::act` is not enough: the fluent cast helpers and 326 test files call `apply` directly. This could turn many of the 30,739 tests into JSON cases. Direct edits to the state between actions would be lost, so some tests will not convert.

This is the strongest quality lever in the whole project: the Rust engine can produce as many checked games as we want.

---

## 9. Smallest honest slice

### Which cards

I counted the typed building blocks each card uses (effect types, filters, conditions, trigger modes and so on). The published data uses 2,454 different blocks. 497 are used by one card only.

| Blocks supported | Faces fully covered |
|---:|---:|
| 50 | 1,924 |
| 100 | 5,281 |
| 200 | 10,614 |
| 500 | 21,159 |
| 1,200 | 30,131 |

The tail is long. The first 200 blocks give 29% of all cards.

I then limited the family to simple cards: 15 effect types, 14 common keywords, 5 trigger modes, plain continuous effects, simple costs, no replacement effects, no modes. Within that family, **the 60 most common blocks fully cover 2,582 faces**, 383 of them legal in Standard. Examples: Grizzly Bears, Lightning Bolt, Giant Growth, Glorious Anthem, Elvish Visionary, Divination, Murder, Unsummon, Raise the Alarm, Prodigal Sorcerer, Naturalize.

No real preconstructed deck is covered by that set, so the slice needs two hand-made decks of about 20 different cards. Add basic lands, Llanowar Elves, Counterspell and Serra Angel by hand. Include one two-colour card with a choice, one lord such as Glorious Anthem to force the layer system, and one enters-the-battlefield trigger with a target.

Add **one replacement effect** (a land that enters tapped, then one with a choice). Without it, the slice avoids the hardest part of the design and proves too little.

### Which modules

The line estimates are **inferred**. Upstream sizes are measured.

| Part | Upstream production | Slice in Blood (estimate) |
|---|---:|---:|
| Types: state, action, event, waiting, ability, filter | 73,889 + 45,238 | 1,500 |
| JSON encode and decode for those types | derived | 500 with derives, 2,000 without |
| Persistent vector and map, or another cheap-clone design | library | 600 |
| ChaCha20, seeding, shuffle and range as in `rand` 0.9 | library | 300 |
| Turns, priority, mulligan, reducer | 4,010 + 720 + 828 + 18,798 | 1,800 |
| Casting, mana payment, costs | 89,634 | 1,800 |
| Targeting, filters, quantities | 4,204 + 12,196 + 8,898 | 1,000 |
| Stack and 15 effects | 5,288 + effects | 1,500 |
| Triggers | 19,865 | 700 |
| Layers | 10,823 | 800 |
| Replacement and zone moves | 20,178 + 13,624 | 900 |
| State-based actions | 2,015 | 400 |
| Combat | 15,135 | 900 |
| Hidden information view | 6,031 | 300 |
| Legal actions | 16,623 | 600 |
| Replay runner and comparison | | 600 |
| **Total** | | **about 14,000 to 16,000** |

Leave out of the slice: the parser (load finished card JSON), the AI search (a random player is enough), drafts, multiplayer teams, Commander, loop detection, old-save support and the display views.

The slice is honest if it does all of these: pauses in the middle of an effect and continues after a save and load, orders simultaneous triggers, re-computes layers after a change, applies one replacement effect with a choice, hides the opponent's hand, and passes thousands of recorded games.

---

## 10. The traps

Ordered by how much they can hurt. The judgements here are **inferred** from the measurements.

1. **Serde.** About 2,300 types are saved through derives with many small rules: tags, defaults, skipped fields, flattening. Without derive or compile-time reflection in Blood, this becomes tens of thousands of lines of hand-written code. This is the first thing to check in Blood.
2. **Very large enums.** The design depends on exhaustive matching over enums with 100 to 246 variants, and on recursive types. Blood's compiler must handle one enum definition of 4,000 lines and functions of 2,000 to 6,000 lines at a sane speed.
3. **Cheap state copies.** Every action takes a snapshot. Every AI step and every legality test clones the state. This works only with persistent containers, shared objects and copy-on-write. How Blood handles sharing and mutation decides the shape of the whole port.
4. **Pausing in the middle of a rule.** 153 kinds of question, 30 kinds of frame and 54 old `pending_*` fields. Upstream is halfway through a redesign. Copying the present structure would copy the debt. Start with one frame stack.
5. **Hidden global state.** 44 thread-local blocks hold context during a call, such as cast undo, damage scopes and lifecycle frames, and 33 `Drop` guards clean up. This is invisible in function signatures. In a port, pass a context value instead.
6. **Bit-exact random numbers.** Replaying Rust games needs the same ChaCha20 stream, the same `seed_from_u64` expansion, and the same shuffle and range methods as `rand` 0.9. The algorithm details are not in this repo. A small mistake breaks every comparison from the first shuffle on.
7. **The parser's style.** `nom` 8 builds parsers from generic closures and tuples: `alt((a, b, c, ...))` takes up to about 20 branches of different types. A language without that kind of generics needs another design, such as a list of functions or a grammar table. With 6,144 literals, a data-driven grammar may well be better than a direct port.
8. **Map order.** The Rust code has leaked random hash order into results before. Blood code should use ordered or fixed-order maps in all rule code. Where the Rust result depended on its random order, recorded games may differ for no good reason.
9. **Stack depth.** Upstream needs 16 MB, on native and on WASM, because of recursive types and huge functions that pass `GameState` by value. Check Blood's stack size on WASM early.
10. **The target moves.** The project changes daily. The version is 0.153 and the replay format is already at 21. Pin one commit, one card-data file and one MTGJSON file for the whole research project.
11. **Old-save support.** 2,053 mentions of "legacy" in 110 files, and about 17,000 lines in functions named after saving, restoring or old formats. Do not port any of it.
12. **Numbers in JavaScript.** Ids are `u64`. Large values are written as `{"$u64": "..."}` so that JavaScript does not round them (`types/js_safe_json.rs`). The client depends on this.
13. **Rights.** The engine is MIT or Apache-2.0. `manabrew-compat` is AGPL-3.0 and must stay out. The rules text and the card data are not in the repo on purpose, so ours should not include them either.

---

## Not determined

- Build times, test run times, memory use and WASM size. Nothing was built.
- How many of the 30,739 scenario tests can be recorded as JSON.
- Whether two runs of the Rust engine with the same seed always give the same states. The replay design says yes. Issue #4878 shows that AI choices can differ between processes.
- Which production functions the slice would really touch. That needs a coverage run.
- How the native server loads the card data.
