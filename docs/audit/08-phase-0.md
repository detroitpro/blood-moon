# Audit 08: Phase 0 results

Blood 0.0.26 on the workstation (12 threads, 61 GB). Each test has a number and a verdict. The tests and their pass marks are in [the plan](../PLAN.md#phase-0-prove-the-risky-parts); the programs are in `spikes/`.

| # | Test | Verdict |
| --- | --- | --- |
| 1 | Load every card | **Pass.** 36,397 of 36,409 load in 1.0 s and come back out identical. The other 12 are explained |
| 2 | Shuffle like Rust | **Pass.** 2,000 decks and mixed draws identical, at Rust's speed |
| 3 | HTML card table, in both frameworks | Running |
| 4 | The same table in 3D | Waits for [question 1](../PLAN.md#questions-for-eric) |
| 5 | The engine inside the page | **Pass.** About 0.01 ms per answer in Chrome and Firefox; the limit was 8 ms |
| 6 | Two browsers, one drops and returns | Waits for [question 2](../PLAN.md#questions-for-eric) |
| 7 | A game that crashes on purpose | **Pass.** A pool of worker processes. A crash costs one answer in one game |

## Test 1: load every card

**Question:** can Blood hold every card effect in Magic at a sane compile time? The last audit's 600-variant recursive enum never finished checking.

**Answer:** yes, with a different shape. Card effects live once in a flat table of numbers ([`packages/node_table`](../../packages/node_table)). An effect is a small value whose parts are places in that table, so no type is recursive.

We tested the final scale at once. A throwaway script wrote a Blood type for every shape that occurs in phase's published file of 2026-12-27: 319 types with 2,049 variants.

| Measured, all 36,409 cards, 102 MB of JSON | Result |
| --- | --- |
| Loading, release build | 1.0 s |
| Written back as JSON and compared field by field | 0 differences in the 36,397 cards that loaded |
| Table in memory | 79 MB. 52 MB without rulings, legality and print data |
| Reading three linked nodes | about 4 ns, no allocation |
| `blood check` from cold | 2.6 s |
| Check after changing a type | 1.6 s |
| Check after changing a function | 0.01 to 0.3 s |
| Release build from cold | 7 s |

**The 12 cards that don't load** use a second form of an effect, such as "exile X cards", where the count is the word `X` and not a number. The script could describe only one form for each effect. Types written by hand can allow both.

**What we learned**

- **Ids must be plain types.** With `Id<Effect>`, changing one type took 5.1 s, because the compiler shows every derive all 319 types. With a plain `EffectId` it takes 1.6 s. The output is byte for byte the same.
- **Browsers shouldn't load every card.** 52 MB is fine for a server. A game needs only the cards in its decks.
- **The table can shrink.** Every empty field costs one number today.
- `json_shapes` from the plan isn't needed. `node_table` covers those shapes.

The script and the generated types are in `~/projects/reference/blood-moon-spikes/cards-schema/`, outside the repository because the script is Python.

## Test 2: shuffle like Rust

[`packages/rand_compat`](../../packages/rand_compat) gives the same numbers as `rand` 0.9.5 with `ChaCha20Rng`, which phase uses. The expected values come from a small Rust program, `oracle/shuffle`.

| Compared with Rust | Result |
| --- | --- |
| 1,000 decks of 60 cards and 1,000 of 100 | Identical |
| Dice, coins, ranges, 64-bit numbers and shuffles mixed, 4 seeds, 1,400 draws each | Identical, and at the same position afterwards |
| A generator resumed from a saved position | Carries on correctly |
| New generator and a 100-card shuffle | 0.36 µs. Rust takes 0.35 µs |

Phase also uses `choose_multiple` in a few places. It is not ported yet.

## Test 5: the engine inside the page

The ask-and-re-run engine of [ADR 0001](../adr/0001-rules-engine-shape.md), with a board that holds only numbers ([`spikes/page_engine`](../../spikes/page_engine)). For each answer it copies the board, runs the effect again with the answers so far, and makes the view for one player.

| 400 cards | Native | Chrome 158 | Firefox 162 |
| --- | ---: | ---: | ---: |
| One answer in an effect with 2 questions | | 2.7 µs | 4.0 µs |
| One answer in an effect with 50 questions | 7.9 µs | 9.7 µs | 13.0 µs |
| The same with 1,000 cards | | 21 µs | 29 µs |
| Copying the board | 0.08 µs | | |
| One player's view, 4.8 kB | 1.1 µs | | |

WASM: 95 kB, 35 kB gzip, 1.2 MB of memory.

**Verdict:** the engine runs inside the page. No Web Worker.

**The board must hold no text.** ADR 0001's first test copied card names and rules text with the board, and one copy took about 95 µs. Without text it takes 0.08 µs.

**Keep in mind:** the test effect is simple. Real rules also recalculate lasting effects, look for triggers and check legality. There is room for about 600 times more work before a frame is at risk.

## Test 7: a game that crashes on purpose

A trap in Blood, such as a list index out of range, ends the whole process. With rules for every card in Magic, one bad card must not end every game. [`spikes/crash`](../../spikes/crash) tries four ways, with a 60 kB stand-in game and five faults: three ordinary traps, a stack overflow and an endless loop.

| | Direct call | Rules as a loaded library | One process per game | **Pool of workers** | Game as WASM |
| --- | --- | --- | --- | --- | --- |
| Faults contained | 0 | 4 of 5 | 5 | **5** | 5 |
| One answer, median | 18 µs | 16 µs | 35 µs | **27 µs** | 57 µs |
| One answer, 99th percentile | 25–28 µs | 24–32 µs | 76–80 µs | **55–61 µs** | 63 µs |
| Memory per idle game, 1,000 games | | | 581 kB | **120 kB** | |
| Starting a game | | | 0.2–0.45 ms | **0.08–0.11 ms** | 12 ms |

With 1,000 games on 4 workers, 80,000 answers and 20 crashes, every other game matched its crash-free run. After an ordinary trap the first game was playable again in 1.2 ms, and all 100 on that worker in 33 ms.

**Verdict:** a small pool of worker processes. What it means for Phase 3:

- **The server owns the save:** the seed, the last board and every answer since. Workers hold copies, so an idle game can be dropped and loaded again.
- **Each worker does one thing at a time.** The request without a reply is the one that crashed.
- **The crashed game goes back one answer,** and its player chooses again. The bad answer is not retried. After three crashes the game closes.
- **Every crash makes a report** with the seed and all answers. All 20 crashes happened again from their reports.
- **Endless loops** are stopped by a step limit, `@budget(max_steps: …)`, which had no measurable cost. A time limit is the second guard.
- Start the server with core dumps off (`prlimit --core=1:1`), or Ubuntu's crash reporter adds about 75 ms after a stack overflow.

**Not verified:** the real engine, saves in SQLite, a worker killed from outside, and whether workers can share one card table. At 52 MB for all cards, that matters before Phase 3.
