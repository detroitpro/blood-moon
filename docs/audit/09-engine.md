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

Those four milestones ended with 8,017 cards, and 297 of 300 games with all of them agreed.

## Since then

**On the evening of 2026-12-29 we play 30,716 of the 33,517 cards that a paper format allows.** What came in that day, part by part of [the map](../PLAN.md#the-map-what-every-other-card-needs): numbers, conditions and "which objects" that work in every place; casting from other places; replacement effects whose order the player chooses; face-down cards, dice, Rooms and Classes; mana that is only for some things; copies; and up to six players with commanders. Before each merge every recorded game is played again: 5,138 of 5,780 agree, and no merge may make one of them worse. The other 642 stop at a mistake of phase, at a question that the two ask in another order, or at a card that we refuse again since the game was recorded. New next to that are [170 tests from the official rules](12-rule-examples.md) and [55 groups of official rulings](13-card-rulings.md). They found mistakes that no comparison with phase could show, because phase makes some of them too.

Before that day:

`ratchet.txt` has today's number, and `lab cards` prints what the other cards need first. New since milestone 1D: planeswalkers, cards with two faces, Sagas, copies, control of other players' permanents, damage that is divided or prevented, exile and playing from there, protection, ward, energy, convoke, improvise and delve, other ways to cast a card, delayed triggers, and choices that a card remembers, such as a colour or a creature type. The latest group is lands and spells that many decks play: 88 of 97 games with it agree, and the other nine are two mistakes of phase (White Orchid Phantom and Horn of Plenty). The group after it has twice as many tokens and counters, cheaper abilities and Rhystic Study. Its games showed two old mistakes of ours about discarding, which are fixed: a trigger for "one or more cards" happened once for each card, and "you may pay {1} and discard a card" was offered to an empty hand. When one card adds a counter and another doubles them, the player may choose the order. We always take the one that gives the most.

After each group of new cards, long runs with random decks from all of them:

| Run | Cards it draws from | Agree |
| --- | ---: | --- |
| 1 | 8,017 | 2,821 of 2,880 |
| 2 | 10,003 | **5,048 of 5,120** |
| 3 and 4 | 13,845 | 1,324 of 1,400 |
| 5 | 15,143 | 3,067 of 3,184 |
| 6, stopped early | 16,371 | 848 of 873 |

**That is Phase 1's goal: more than 5,000 games with the same board at every step.** Every game that differed was looked at. Nearly all of the differences are phase's mistakes, or places where the two ask in another order and `replay` can't translate it. The others were ours. They are fixed, and the most useful ones are listed below.

Two more checks run without phase:

- **Random games with made-up cards** (`blood test`) that use every kind of question, with a save and a load in the middle of effects.
- **`lab listen`** plays both seats and reads every byte that each of them is sent. In more than 2,000 games with real decks nobody could find out anything about a hidden card.

## Where phase is wrong

A comparison shows mistakes on both sides. Ours were fixed. These are phase's, at `2111541`. More than 120 cards are in [`phase-is-wrong.txt`](../../oracle/recorder/phase-is-wrong.txt), each with what goes wrong, and the recorder leaves them out of its decks. The kinds of mistakes that are behind most of them:

| What | Rule | Cards |
| --- | --- | --- |
| Some spells and abilities that hit "any target" also offer lands and artifacts | 115.4 | Master the Way, Lightning Cloud and six more |
| "Another target card" can be the card itself, once it has died | 603.10 | Junk Diver, Myr Retriever and four more |
| An Aura goes to the graveyard together with its creature instead of one check later | 704.3 | Ashiok's Reaper, Wicked Visitor |
| "You may pay. If you do, it gains flying" does nothing | | Skyline Scout and two more |
| "Sacrifice this artifact" after another effect never happens | | Goblin Cannon |
| "Each other enchantment" counts the Aura itself | | Ancestral Mask |
| "Whenever this creature deals damage" triggers once for each creature it hit, and not once for all of it | 510.3 | Olivia's Attendants, Armadillo Cloak, Banshee's Blade |
| An Aura that was sacrificed for its own ability doesn't know any more what it was attached to | 608.2h | Choking Restraints, Path to Redemption, Phantom Wings, Uneasy Alliance |
| "If you do" after something that nobody was asked about never happens | | Bob, Reluctant HYDRA Agent; Flame-Kin War Scout |
| Of several tokens that go away at the end of the turn, only the last one does | 603.7c | Determined Iteration |
| A step whose condition wasn't true still counts for the step after it | | Impossible Inferno |
| A player who isn't the active one and chooses a trigger's target gets priority first | 117.3b | Translated in `replay` |
| The kicker is asked for after the targets | 601.2b, c | Translated in `replay` |

Phase also marks 401 supported-looking cards as not fully understood (`parse_warnings`). We refuse those.

**Phase's card data has mistakes too,** and a comparison can't show them, because both engines read the same data. One kind we can find: a text that aims at more things than it says "target". The importer refuses those seven cards, such as Incite.

## What these games found in our engine

Worth knowing, because each was a rule we had read and still got wrong:

- When all attackers are gone, the block and damage steps still happen (CR 508.8).
- A creature that loses first strike between the two damage steps doesn't hit again (CR 510.4).
- "Creatures with power 3 or greater don't untap" looks at the finished board (CR 613.11).
- "Enchanted creature gets +1/+1 for each other creature": other than the creature, not the Aura.
- "If you don't, sacrifice it and it deals damage equal to its counters": the counters it had when it left.
- Something that left the battlefield is looked up as it last was: its power, its counters, its controller, what it was attached to, and also whether it was kicked (CR 603.10a, 608.2h). This was the most common kind of mistake by far.
- A creature whose power counts something has power 0 when it has lost its abilities (CR 613.4a).
- "Lands you control don't untap" is a rule and not a change to those lands, so it goes for a land that comes later too (CR 611.2c).
- Attackers are tapped at the same moment. One by one, a trigger could see half of an attack.
- Two Auras that both say "you control enchanted creature" passed the creature back and forth for ever. The newest one decides. Random games found this one, and not phase.
- A changeling is an Army.
- A spell with "up to two target creatures" and then "target creature" can't be cast when there is no creature (CR 601.2c).
- What became a creature later didn't enter as one.

## Speed

| Two players | |
| --- | ---: |
| One answer in games with every kind of card (`lab play 60`) | 0.65 µs |
| The largest recorded boards, with 55 to 72 permanents | 8 to 33 µs, with reading and comparing phase's board |
| One answer in milestone 1A, with only plain creatures | 0.24 µs |
| Copying the game | 0.03 µs |
| One player's view | 0.12 µs |
| A save | 1.7 µs |
| All 1,000 recorded games, 658,148 answers | 0.49 s |
| Phase, playing and recording the same games | about 650 steps a second in each process |

Phase's time includes listing legal actions and writing the board, so it is not a fair race. It shows that comparing is limited by phase, not by us.

### 2026-12-29

In twelve interleaved `lab play 60` runs, the best thread CPU time at `ba3b098` was 1,136 ns per answer on this machine. That reference and the following measurements use the same 15,749 answers.

| Change | Before | After |
| --- | ---: | ---: |
| Skip bestowed characteristics when the book has no Bestow | 1,838 ns | 1,646 ns |
| Bytes passed to libc copy and fill calls over the 60 games | 221.9 MB | 138.3 MB |

B4's common printed-card lookup copied a 312-byte record into a local value before testing for Bestow, then copied it again into the result. Calls reached from mana discovery, legal plays, and board characteristics accounted for most of the added copy volume. The uncommon lookup now runs out of line.

Borrowing the printed record in those loops brought the best of twelve alternating `play 60` runs from 1,699 to 1,502 ns per answer with both builds pinned to the same CPU. All runs produced 15,749 answers. Battlefield looks still apply the characteristic change from Bestow.

State-based actions now read the looks already computed for that board and skip looking for control Auras and final Saga chapters when those cannot be present. With 5,747 abilities on the stack, the best of three alternating runs took 1.434 s to resolve them, down from 3.076 s. The pinned `play 60` comparison went from 1,502 to 1,431 ns per answer.

Recording damage to a player can keep a settled board when looks are stable. Life, poison and commander damage still have separate loss checks. Measured independently of the state-based action change, this brought the 5,747-ability resolution from 2.478 s to 1.301 s across three alternating runs. Pinned ordinary play went from 1,502 to 1,481 ns per answer.

When a whole token batch is ready to enter, its staging zone is reversed once and the tokens enter in their original order by removing the last entry each time. This replaces repeated searches and shifts. In three alternating `lab stress` runs, the best total for the four answers that doubled the Squirrel board to 16,384 fell from 20 ms to 7.443 ms. At 32,768 it fell from 72 ms to 14 ms. Pinned ordinary play took 1,699 and 1,695 ns per answer.

A single guard now skips copying 16 rarely populated state lists when both copies of the game have none. A load recovers the guard from the lists. On the borrowed-print build, best pinned `play 60` CPU time dropped from 1,502 to 1,360 ns per answer in twelve alternating runs. A second series went from 1,605 to 1,538 ns with heavier machine load.

Above 1,024 permanents, priority questions reuse a list of printed mana and activated ability sources in battlefield order. Granted abilities and changes to land types still use the full battlefield where those effects can add candidates. The best stack resolution time on the borrowed-print build went from 2.652 s to 1.925 s over three alternating runs. Pinned `play 60` measured 1,605 and 1,602 ns per answer.

A batch of triggers that can all go on the stack without intervening choices or state triggers uses swap removal from its waiting list. Their original positions map to the player's chosen order. The best of three alternating runs put 5,747 abilities on the stack in 19 ms, down from 134 ms. The longest setup answer in those runs fell from 127 ms to 13 ms. Best pinned ordinary play measured 1,396 and 1,405 ns per answer.

`work.main -- count` now checks `lab play-work` for the same 60 games. Three release runs each counted 15,749 answers, 70,167 heap allocations and 1,909 buffer copies. Lowering either budget by one reported the increase and failed the check.

Three small-board storm outliers from the earlier campaign (9799329, 9794252 and 9795715) stayed below 1 ms in two isolated reruns each. Game 9797253 reached 92 permanents and repeatedly crossed 1 ms, with isolated maxima of 4.663 and 4.373 ms. In the sampler, the most frequent engine function was `activate_forbidden`. It searches the battlefield for static restrictions each time an available mana or activated ability is checked.

The historical build at `c07be65` reproduced game 9619884. The storm's card pool has since changed, so the comparison kept the original decks and seed. Both builds reached 196,016 permanents. Answer 1734 doubled the board to 196,015 and took 8.416 s before and 537 ms with the speed changes and the third damage-rules merge. Answer 1778 took 2.494 s before and 983 ms after. It was the longest answer in the newer run, which completed all 1,784 answers.

After the multiplayer merge, the best of three `lab stress` runs took 662 ms to resolve 5,747 abilities, with a longest setup answer of 13 ms and a longest resolution answer of 1.371 ms in that run. The best longest answer in the 10,000-attacker combat was 4.595 ms. Growing to 16,384 Squirrels had a best longest answer of 9.246 ms, and growing to 262,144 took 169 ms at best.

In twelve alternating `play 60` runs pinned to the same CPU, the best time per answer was 1,840 ns on main at `2c144ac` and 1,416 ns with the speed changes. The afternoon reference `ba3b098` took 1,274 ns in the same series. Every run played 15,749 answers. Three post-merge release runs of `play-work` counted 68,898 allocations and 1,909 buffer copies. The checked storm found zero anomalies in 67,527 board checks across 1,000 games.

### 2026-12-30

The 30,000-attacker regression started with the multiplayer merge `1760f6f`. Its attack-target triggers built an event list by searching the full choice of attackers for each attacker in play. The best of the workbench's three to six runs rose from 10 ms at `ba3b098` to 34 ms at `1760f6f` and 55 ms at `9a895de`. The pinned samples below isolate declaring attackers from damage across the later builds. Every build dealt 60,000 damage in nine answers.

| Build | Whole combat | Declaring attackers | Damage |
| --- | ---: | ---: | ---: |
| `ba3b098` | 6.711 ms | 3.056 ms | 3.655 ms |
| `3ad869d` | 39 ms | 36 ms | 3.504 ms |
| `b15b8aa` | 45 ms | 38 ms | 6.919 ms |
| `9ad89a7` | 50 ms | 43 ms | 7.602 ms |

The declaration now prepares attack events only when a permanent, command-zone, graveyard, or delayed ability can hear them. Against `c5bd223`, the best of three alternating runs took 13 ms for the 30,000-attacker combat, down from 45 ms. The best longest answer fell from 38 ms to 6.554 ms and the best declaration phase from 39 ms to 6.930 ms. With 10,000 attackers the best longest answer fell from 4.193 ms to 1.256 ms. Over the same 15,749 ordinary answers, allocations fell from 68,898 to 68,285. Buffer copies stayed at 1,909. Across 150 alternating pairs of those games, the median ratio was 1.001 for wall time and 0.993 for thread CPU time.

Last known characteristics now live in the state, so a stack entry occupies 88 bytes instead of 520. Consecutive abilities can share an identical snapshot. In three alternating runs against `8c7c4f1`, the best time to resolve 5,747 abilities fell from 801 ms to 256 ms. Both builds took 11,494 answers and dealt 5,747 damage. The fixture resolves before combat, where the attack-event guard could take effect. In a state-only benchmark that copied a stack of 5,747 abilities sharing snapshots, the first measured medians were 229 µs and 24.8 µs per copy. The checked storm reported zero anomalies in 67,500 board checks.

An attack declaration now records the attackers' incarnations only when paying a tax can remove one of them from combat. The best of three alternating 30,000-attacker runs fell from 7.489 ms to 6.883 ms for the whole combat and from 3.278 ms to 3.163 ms for the longest answer. Ordinary play used 67,802 allocations, down from 68,324 over the same 15,749 answers. The median wall-time ratio was 1.005 over 150 pairs.

Three speed-point runs of the attack-event build gave median paired ratios of 1.1701, 1.1572 and 1.1731 against `ba3b098`. The highest was 1.38% above the lowest.

Eight seeds from the unrestricted storm were rerun individually. The table ranks the ten slowest baseline answers by thread CPU time. Each build played the same decks and the same number of answers. In game 16627, the profiler most often sampled the engine's object filters and characteristic layers. Game 11299 peaked at 1.216 ms before and 1.145 ms after and often re-evaluated continuous effects. The other six seeds stayed below 1 ms during the isolated wall-time reruns.

| Game | Answer | Permanents | Before | With ability snapshots |
| --- | ---: | ---: | ---: | ---: |
| 16627 | 5128 | 127 | 4.248 ms | 2.587 ms |
| 16627 | 5903 | 137 | 3.232 ms | 3.058 ms |
| 16627 | 5657 | 135 | 3.185 ms | 3.136 ms |
| 16627 | 5988 | 138 | 3.102 ms | 2.966 ms |
| 16627 | 5734 | 135 | 3.024 ms | 2.949 ms |
| 16627 | 5814 | 136 | 2.986 ms | 2.874 ms |
| 16627 | 5205 | 127 | 2.935 ms | 2.594 ms |
| 16627 | 5387 | 131 | 2.931 ms | 2.702 ms |
| 16627 | 5578 | 133 | 2.821 ms | 2.628 ms |
| 16627 | 5008 | 126 | 2.757 ms | 2.631 ms |

Ordinary play was compared across the rule merges with Blood 0.0.26 and the same 53,508 answers per run. In 75 shuffled rounds the median paired ratio to `ba3b098` was 1.143 for `43813b6`, 1.171 with J and E, 1.217 after A4, D, F and the second J merge, and 1.223 for `291b748d`.

Legal play discovery skips the permission, preparation and flash checks when their inputs are empty. Over 150 shuffled pairs, median thread CPU time fell from 1,678 to 1,605 ns per answer against `291b748d`, with a median paired ratio of 0.958. Both builds allocated 68,032 times and copied buffers 1,909 times over the 15,749 answers in `play-work`.

Battlefield, graveyard and exile scans decode the filter once for the whole scan. With Blood 0.0.26, three alternating pairs of known storms over seeds 16000 through 16511 gave the following changes in thread CPU time. The answer counts and game summaries agreed in every pair.

| Players | Answers per run | Change in average | Change in median | Change in 99th percentile | Change in longest |
| --- | ---: | ---: | ---: | ---: | ---: |
| 2 | 333,461 | −4.7% | −2.7% | −5.8% | −19.4% |
| 4 | 1,316,350 | −4.3% | +2.1% | −4.0% | −3.8% |

Each change is the median of the paired ratios. The two-player runs stayed below 2 ms of thread CPU time per answer. The four-player runs still had answers over 2 ms. In 24 paired rounds of ordinary play, the median ratio was 0.973.

The fixed-deck game 9619884 still reached 196,016 permanents with Blood 0.0.27 and finished in 1,784 answers. Answer 1738 selected 97,985 creatures to crew. Validation now uses an ID set for large crew choices. The best thread CPU time for the answer across two runs of each build fell from 6.463 s to 4.475 s. In 24 paired ordinary-play rounds the median ratio was 1.002.

Large crew payments now check each helper against one index of the turn's crew history. They record helpers in choice order and advance the version for each helper as before. In two runs of the same fixed deck, the best thread CPU time for answer 1738 fell from 4.475 s to 187 ms. Answer 1778 was then the longest, at 957 ms in the faster run for that answer. The game still finished in 1,784 answers. The median paired ratio in 24 ordinary-play rounds was 0.994.

In random game 8008433 a Vehicle that counts permanents of its own name copies itself each turn, until 500 of them are in play. The filter check built a whole `Resolving` for every permanent it looked at, whether or not a test needed it. It is built in a function of its own now. One run of each build, `bb77504d` and `ebab8783`, with the same cards and the same decks, on a busy machine:

| Permanents | Answers over 1 ms in both | Median before | Median now |
| --- | ---: | ---: | ---: |
| 100 to 199 | 176 | 19.3 ms | 7.5 ms |
| 200 to 299 | 179 | 69.0 ms | 25.6 ms |
| 300 to 399 | 100 | 175 ms | 68.1 ms |
| 400 to 499 | 77 | 249 ms | 110 ms |

**Open:** the time still grows with the square of the board, because each of these Vehicles counts all the others for its own condition. Remembering that count for the length of one pass over the board would make it linear. It is only right when the condition reads nothing that the pass itself changes.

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
| Current power, toughness and keywords are worked out at every look (both) | **Fixed** in 1C: once for each version of the board |
| Triggers need an index by event (both) | **Fixed** in 1C: each card and each board know which events matter to them |
| Keep only the save of an idle game (Astra) | **Fixed** in Phase 3: the workers get the save with each answer |
| Reuse the lists inside questions (Astra) | **Not now.** It saves allocations but almost no time |
| One answer for all damage splits in a combat (Astra) | **Not now.** 200 splits take 0.8 ms |

**Result: 505 ns for each answer before, 235 ns after,** on the same games, and all recorded games still agree.

## What isn't covered

- **The faces that are still missing.** The [plan](../PLAN.md) says what they need.
- **One effect that changes what another applies to in the same layer** (CR 613.8). It is done for card types, and in no other layer.
- More than two players: the others go on when one leaves, but "the opponent" is always the only one, and there is no table for it.
- Mana from several colours for a generic cost: the engine chooses which stays in the pool.
- A filter that asks for the power of a target that is gone.
- Counters stop at 65,535.
- Cards that somebody reveals are shown to nobody but the players the rules ask something. The other player only sees where they go.
- Players that do illegal things. `rules.fits` refuses those, and phase never sees them.
- What a random player seldom does, such as floating mana.
