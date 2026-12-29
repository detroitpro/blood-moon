# Audit 08: Phase 0 results

Blood 0.0.26 on the workstation (12 threads, 61 GB). Each test has a number and a verdict. The tests and their pass marks are in [the plan](../PLAN.md#phase-0-prove-the-risky-parts); the programs are in `spikes/`.

| # | Test | Verdict |
| --- | --- | --- |
| 1 | Load every card | **Pass.** 36,397 of 36,409 load in 1.0 s and come back out identical. The other 12 are explained |
| 2 | Shuffle like Rust | **Pass.** 2,000 decks and mixed draws identical, at Rust's speed |
| 3 | HTML card table, in both frameworks | **Pass.** No late frame in either framework or browser. We use blood-web |
| 4 | The same table in 3D | **Pass, with our own renderer.** ThreeBlood needs a changed standard library. `card_stage` shows 400 images in half a second |
| 5 | The engine inside the page | **Pass.** About 0.01 ms per answer in Chrome and Firefox; the limit was 8 ms |
| 6 | Two browsers, one drops and returns | **Pass**, with `blood-realtime` and our `browser` package. 60 drops, no message lost or doubled |
| 7 | A game that crashes on purpose | **Pass.** A pool of worker processes. A crash costs one answer in one game |

## Test 1: load every card

**Question:** can Blood hold every card effect in Magic at a sane compile time? The last audit's 600-variant recursive enum never finished checking.

**Answer:** yes, with a different shape. Card effects live once in a flat table of numbers ([`packages/node_table`](../../packages/node_table)). An effect is a small value whose parts are places in that table, so no type is recursive.

We tested the final scale at once. A throwaway script wrote a Blood type for every shape that occurs in phase's published file of 2026-12-27: 319 types with 2,049 variants.

| Measured, all 36,409 cards, 102 MB of JSON | Result |
| --- | --- |
| Loading from JSON, release build | 1.1 s |
| **Opening the finished table from a file** | **22 µs** to the first card |
| Written back as JSON and compared field by field | 0 differences in the 36,397 cards that loaded |
| Table | 49 MB. 24 MB without rulings, legality and print data, 7 MB gzip |
| Memory when four processes map that 24 MB file | about 6 MB each: one shared copy |
| Reading three linked nodes | about 4 ns, no allocation |
| `blood check` from cold | 2.6 s |
| Check after changing a type | 1.6 s |
| Check after changing a function | 0.01 to 0.3 s |
| Release build from cold | 7 s |

**The 12 cards that don't load** use a second form of an effect, such as "exile X cards", where the count is the word `X` and not a number. The script could describe only one form for each effect. Types written by hand can allow both.

**What we learned**

- **Ids must be plain types.** With `Id<Effect>`, changing one type took 5.1 s, because the compiler shows every derive all 319 types. With a plain `EffectId` it takes 1.6 s. The output is byte for byte the same.
- **Browsers shouldn't load every card.** 24 MB is fine for a server. A game needs only the cards in its decks.
- **False, zero, missing and empty fields take one bit.** That halved the table. Reading is as fast as before.
- `json_shapes` from the plan isn't needed. `node_table` covers those shapes.

The script and the generated types are in `~/projects/reference/blood-moon-spikes/cards-schema/`, outside the repository because the script is Python.

### How should cards be stored?

Eric asked whether everything could live in Blood itself, if that is faster. We compared the table with one compiled Blood function for each card, on 500 and 2,000 made-up cards of six kinds of effect.

| | Table | One Blood function per card |
| --- | --- | --- |
| Playing one card, 500 cards | 41 ns | 27 ns |
| Playing one card, 2,000 cards | 54 ns | 49 ns |
| Size of one card | 70 bytes | about 190 bytes of program |
| `blood check` | doesn't change | 1.8 s for 2,000 cards, so about 30 s for all of Magic (estimated) |
| Fixing one card | rebuild the table, about 1 s | compile and release again |

**Verdict: the table.** Compiled cards save at most 14 ns, and less as cards are added, because the code no longer fits in the processor's cache. One answer in a game takes thousands of nanoseconds. The rules themselves are compiled Blood code; only the cards are data.

## Test 2: shuffle like Rust

[`packages/rand_compat`](../../packages/rand_compat) gives the same numbers as `rand` 0.9.5 with `ChaCha20Rng`, which phase uses. The expected values come from a small Rust program, `oracle/shuffle`.

| Compared with Rust | Result |
| --- | --- |
| 1,000 decks of 60 cards and 1,000 of 100 | Identical |
| Dice, coins, ranges, 64-bit numbers and shuffles mixed, 4 seeds, 1,400 draws each | Identical, and at the same position afterwards |
| A generator resumed from a saved position | Carries on correctly |
| New generator and a 100-card shuffle | 0.36 µs. Rust takes 0.35 µs |

Phase also uses `choose_multiple` in a few places. It is not ported yet.

## Test 3: the HTML card table

200 and 400 cards on two battlefields, a hand fan and piles, with hover, drag, drop and keyboard. Built in `blood-web` and `bloodstream` with everything else shared: [`packages/card_layout`](../../packages/card_layout) works out the positions, and [`spikes/table_model`](../../spikes/table_model) holds the input and the page.

Measured in normal browser windows at 1280×800 on the Intel GPU, dragging one card for 3 seconds with real input. Each pair is **blood-web / bloodstream**, in ms.

| | Chrome 158 | Firefox 162 |
| --- | --- | --- |
| Time between frames, 60 Hz: 95% and worst | 16.7 / 16.7 | 17 and 20 / 17 and 20 |
| Time between frames, 240 Hz: 95%, worst run | 6.1 / 6.1 | 6 / 6 |
| Page work per frame, 95%: 200 cards, hand moving | 1.5 / 1.2 | 4.5 / 3.7 |
| Page work per frame, 95%: 400 cards, hand moving | 2.4 / 2.6 | 10.3 / 8.0 |
| Blood per pointer move: 200 cards, hand moving | 0.16 / 0.03 | 0.20 / 0.03 |
| First table | 48 / 40 | 51 / 50 |

| | blood-web | bloodstream |
| --- | ---: | ---: |
| WASM, gzip | 83 kB | 49 kB |
| Host JavaScript, gzip | 14.5 kB | 5.6 kB |
| Rebuild after one line, development | 0.2 s | 0.2 s |
| Blood that knows the framework | 135 lines | 173 lines |

**Verdict:** both pass, and we use blood-web ([ADR 0002](../adr/0002-web-framework.md)). A 60 Hz frame is 16.67 ms by definition and Firefox rounds to whole milliseconds, so the 240 Hz runs are the real evidence: they have time to spare.

`card_layout` lays out 130 cards in 2.1 µs and never allocates once warm.

**Not verified:** real screen readers, touch, Safari, dense screens, real card images. Firefox's own overhead is included in its page-work numbers.

## Test 4: the card table in 3D

**ThreeBlood fails gate B.** It must work without changes to Blood's `std`, and it can't. Small test programs on 0.0.26 showed that `std.rt` and `@intrinsic` are refused outside `std`, that Blood has no public mutable globals, that `std.Unsafe` can't pass through its 26 trait implementations and 50 stored callbacks, and that the public `std.hot` holds at most 1,023 values. Removing the file means redesigning how ThreeBlood stores everything. We stopped there, so gate A (images) was never run on it: its numbers stay 13.7 s and 515 MB.

**Our own renderer passes.** [`packages/card_stage`](../../packages/card_stage) draws all cards with one WebGL2 draw call. Images go from the browser's decoder straight to the GPU. [`spikes/table_3d`](../../spikes/table_3d) is the same table as in test 3, from the same positions.

| 1280×800, Intel GPU | Chrome 158 | Firefox 162 |
| --- | ---: | ---: |
| 400 images visible (must be under 2 s) | 0.22–0.38 s | 0.32–0.49 s |
| WASM memory (must be under 100 MB) | 1.5 MB | 1.5 MB |
| GPU memory added by 400 images | 107 MB | 169 MB |
| Time between frames at 240 Hz, 400 cards, hand moving: 95% and worst | 4.4 and 8.3 ms | 5 and 9 ms |
| Page work per frame, same drag, 95% | 0.46 ms | 0.70 ms |
| The same for the HTML table, in the same session | 2.2 ms | 6.7 ms |
| Drawing while nothing moves | none | none |

It costs 425 lines of Blood and a 160-line host file (3.1 kB gzip). The table's WASM is 99 kB gzip, against 83 kB for HTML.

The drag numbers are medians over rounds. In one Chrome round, on a busy machine, some gaps reached 66 ms.

**Not verified:** Safari, phones, touch, other GPUs, real Scryfall images, a real GPU crash, and a GPU with fewer than 400 texture layers. WebGL2 promises only 256.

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

## Test 6: two browsers, one keeps dropping

**Question:** can a page lose its connection at any moment and come back to exactly the right game, with only Blood packages?

**Answer:** yes. Chrome and Firefox played each other through 60 drops: socket killed, page refreshed, network off for up to 3.5 seconds, connection silently dead, and the server's answer lost. Every message arrived once and in order, about 7,000 to each seat. No hidden card went to the other player. A separate check read every recorded byte, and was itself tested with planted faults.

The server side is [`blood-realtime`](https://github.com/bri-bytes/blood-realtime), unchanged. The page side is our new package [`browser`](../../packages/browser): WebSocket, IndexedDB and workers as Blood services, without a WebAssembly import, so it works inside blood-web. 63 checks pass in both browsers. The programs are `spikes/two_browsers*` and `spikes/browser_*`.

| Measured on one machine | Chrome | Firefox |
| --- | ---: | ---: |
| Round trip, median / 99th percentile | 0.2 to 0.3 / 0.7 ms | 0.3 / 1.3 ms |
| Socket killed to playing again, median | 11 ms | 297 ms |
| Silent loss to playing again, median | 5.9 s | 5.6 s |

| Server | |
| --- | ---: |
| Memory for an idle game: new / both connected / after 50 moves | 3 / 15 / 28 kB |
| 2,000 idle connections | 0.5% of one core |
| Host files of `browser`, all four | 9.7 kB |

Silent loss takes five seconds because the page waits that long before it gives up. blood-web needed one added line in its host file, so we keep a copy in [`vendor/blood-web`](../../vendor/blood-web/VENDORED.md).

**What `rooms` has to add in Phase 3:**

- Seats with a key, where the newest connection wins. A dead one otherwise keeps its place for up to 20 seconds.
- History that survives a restart. `blood-realtime` can't reload a feed at a given position.
- Numbered moves, so each counts once, and a "caught up" mark in the answer to a join.
- A heartbeat the page can see.
- Messages over 64 kB, which is the limit for one now.
- Its own socket loop. The library's example looks at every connection each time it wakes up.
- Random delays before reconnecting, so a restart isn't a stampede.

**Not checked:** Safari, phones, a trusted certificate, and a real bad network (a proxy played that part).

**New Blood bug:** `blood build` refuses a slice of a `str` as an argument of a service call, though `blood check` accepts it. `.clone()` works around it.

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
- **Endless loops** are stopped by a time limit: the server ends a worker that takes too long. *Corrected in Phase 5:* the step limit `@budget(max_steps: …)`, which had no measurable cost in this small test, makes everything it can reach count its steps. With the real engine an answer took 3,700 ns instead of 560. So we don't use it.
- Start the server with core dumps off (`prlimit --core=1:1`), or Ubuntu's crash reporter adds about 75 ms after a stack overflow.

**Not verified:** the real engine, saves in SQLite, and a worker killed from outside. Workers can share one card table: see test 1.
