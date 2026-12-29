# Audit 09: our engine against phase's

Blood 0.0.26, phase `2111541`, on the workstation. How often our engine and phase's agree, and how fast ours is.

## How the comparison works

[`oracle/recorder`](../../oracle/recorder) plays games on phase's engine with random players and writes down each action and the board after it. [`engine/replay`](../../engine/replay) gives the same actions to our engine as answers, and compares the boards whenever both engines wait for the same thing: life, hands, libraries in order, graveyards, every permanent with its damage, power, tapping, summoning sickness and combat, and the stack.

```sh
cd oracle/recorder && cargo run --release -- CARDS.json OUT FIRST_SEED COUNT
blood run lab.main --release -- replay CARDS.json OUT
```

phase takes 9½ minutes to build the first time and 14 GB of memory. The same seeds gave the same games in three separate runs.

## Milestone 1A: creatures

Pool: 806 creatures with only printed numbers and combat keywords, Llanowar Elves, and basic lands. 60-card decks in two colours.

| Compared | Result |
| --- | --- |
| 100 games of 36 random creatures | **100 agree**, 60,438 boards |
| 1,000 games with three of each card | **1,000 agree**, 610,901 boards. 138 of them used the legend rule |
| Planted mistakes, one at a time, on the first 100 games | 10 of 11 caught. The missing legend rule was not, because no legend met itself there |

**The two engines ask almost the same questions.** That was the biggest risk of our own design ([ADR 0001](../adr/0001-rules-engine-shape.md)). Only two things need translating:

- Phase gives nobody priority in the declare attackers step when nobody attacks. The rules do (CR 508.2 and 508.8), and so do we.
- Phase asks for the cards to put back as soon as a player keeps after a mulligan. The rules have everyone decide first (CR 103.5).

Neither changes a game.

## Speed

| Two players, milestone 1A | |
| --- | ---: |
| One answer, with the re-run | 0.24 µs. It was 0.5 before the reviews |
| Copying the game | 0.03 µs |
| One player's view | 0.12 µs |
| A save | 1.7 µs |
| All 1,000 recorded games, 658,148 answers | 0.49 s |
| Phase, playing and recording the same games | about 650 steps a second in each process |

Phase's time includes listing legal actions and writing the board, so it is not a fair race. It shows that comparing is limited by phase, not by us.

## The performance reviews

Neon (`gemini-4-neon`) and Astra (`gpt-6.3-astra`) reviewed the speed of milestone 1A on 2026-12-29, each alone and with prototypes. **Both gave 7 out of 10, "pass with fixes", and both found the same two main problems.** Every row below was checked against the code and measured again here.

| Finding | Ruling |
| --- | --- |
| Each re-run builds every question again, only to throw it away (both) | **Fixed.** A rule asks `Ask.next()` first and builds its choices only when nobody has answered |
| The answer counter is behind a lock and on the heap (both) | **Fixed** |
| Mana looks at 63 sets of colours for a green spell (both) | **Fixed.** Only colours the cost asks for |
| Checking blocks is slow with 200 creatures on each side (both) | **Fixed.** One pass over the possible pairs |
| The board is copied when nothing has changed (Neon) | **Fixed** with a version number |
| 32 keywords are not enough (Astra) | **Fixed.** 64 |
| A loaded save trusts its answers (Astra) | **Fixed.** Each is checked again |
| Current power, toughness and keywords are worked out at every look (both) | **To do in 1C**, together with lasting effects: work them out once for each version of the board. Measured by both on made-up boards: 5 to 50 times faster |
| Triggers need an index by event (both) | **To do in 1C** |
| Keep only the save of an idle game (Astra) | **To do in Phase 3:** 4.6 kB instead of 29 kB for each four-player game |
| Reuse the lists inside questions (Astra) | **Not now.** It saves allocations but almost no time |
| One answer for all damage splits in a combat (Astra) | **Not now.** 200 splits take 0.8 ms |

**Result: 505 ns for each answer before, 235 ns after,** on the same games, and all recorded games still agree.

## What isn't covered

- Anything but creatures: spells, triggers, lasting effects and replacement effects come in 1B to 1D.
- More than two players.
- Players that do illegal things. `rules.fits` refuses those, and phase never sees them.
- What a random player seldom does, such as floating mana.
