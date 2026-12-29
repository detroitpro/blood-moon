# Audit 09: our engine against phase's

Blood 0.0.26, phase `2111541`, on the workstation. How often our engine and phase's agree, and how fast ours is.

## How the comparison works

[`oracle/recorder`](../../oracle/recorder) plays games on phase's engine with random players and writes down each action and the board after it. [`engine/replay`](../../engine/replay) gives the same actions to our engine as answers, and compares the boards whenever both engines wait for the same thing: life, hands, libraries in order, graveyards, every permanent with its damage, power, tapping, summoning sickness and combat, and the stack.

```sh
blood run lab.main --release -- cards CARDS.json > NAMES
cd oracle/recorder && cargo run --release -- CARDS.json OUT FIRST_SEED COUNT NAMES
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

## Milestone 1B: spells

Pool: 1,836 cards. New: targets, the stack, removal, damage, counterspells, card draw, discard, scry, tokens, +1/+1 counters.

| Compared | Result |
| --- | --- |
| 1,002 games, 733,924 boards, 1,795 different cards cast 31,848 times | **996 agree.** In the other 6, phase offered an illegal target |
| Twelve planted mistakes on 250 games | 11 caught |

From here on the comparison also covers how many spells, lands and abilities each engine allows at every decision, the legal targets, what every spell aims at, and what can be sacrificed, discarded or found.

## Milestones 1C and 1D: permanents, triggers, choices

New in 1C: static abilities in layers, triggers, activated abilities, Auras, Equipment, keywords until end of turn. New in 1D: "you may", "if you do", conditions, "up to two targets", modes, X, kicker, costs such as sacrificing and discarding, "unless they pay", searching a library, entering tapped or with counters, counters of any kind, spells that cost more or less, cycling, flashback.

**The engine now plays 8,017 of the 36,409 card faces.** `lab cards` prints the number, and what the others need first.

| Set | Cards it draws from | Agree |
| --- | ---: | --- |
| Permanents and triggers | 5,421 | 476 of 480 |
| Choices and costs | 7,010 | 476 of 480 |
| Modes, X, counters | 8,017 | 297 of 300 |

<!-- campaign -->

## Where phase is wrong

A comparison shows mistakes on both sides. Ours were fixed. These are phase's, at `2111541`. The cards are in [`phase-is-wrong.txt`](../../oracle/recorder/phase-is-wrong.txt), and the recorder leaves them out of its decks.

| What | Rule | Cards |
| --- | --- | --- |
| Some spells and abilities that hit "any target" also offer lands and artifacts | 115.4 | Master the Way, Lightning Cloud and six more |
| "Another target card" can be the card itself, once it has died | 603.10 | Junk Diver, Myr Retriever and four more |
| An Aura goes to the graveyard together with its creature instead of one check later | 704.3 | Ashiok's Reaper, Wicked Visitor |
| "You may pay. If you do, it gains flying" does nothing | | Skyline Scout and two more |
| "Sacrifice this artifact" after another effect never happens | | Goblin Cannon |
| "Each other enchantment" counts the Aura itself | | Ancestral Mask |
| A player who isn't the active one and chooses a trigger's target gets priority first | 117.3b | Translated in `replay` |
| The kicker is asked for after the targets | 601.2b, c | Translated in `replay` |

Phase also marks 383 supported-looking cards as not fully understood (`parse_warnings`). We refuse those.

## What these games found in our engine

Worth knowing, because each was a rule we had read and still got wrong:

- When all attackers are gone, the block and damage steps still happen (CR 508.8).
- A creature that loses first strike between the two damage steps doesn't hit again (CR 510.4).
- "Creatures with power 3 or greater don't untap" looks at the finished board (CR 613.11).
- "Enchanted creature gets +1/+1 for each other creature": other than the creature, not the Aura.
- "If you don't, sacrifice it and it deals damage equal to its counters": the counters it had when it left.

## Speed

| Two players, milestone 1A | |
| --- | ---: |
| One answer in a game of plain creatures, with the re-run | 0.4 µs. It was 0.5 before the reviews and 0.24 after them, with fewer rules |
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

- The other 28,392 faces. The largest groups are two-faced cards (1,679), planeswalkers, effects chosen when they resolve, and things phase itself couldn't read (716).
- More than two players.
- One effect that changes what another applies to in the same layer (CR 613.8).
- Players that do illegal things. `rules.fits` refuses those, and phase never sees them.
- What a random player seldom does, such as floating mana.
