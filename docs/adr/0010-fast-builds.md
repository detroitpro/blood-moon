# 0010: Builds stay fast

**Status: accepted**, 2026-12-31. Eric asked why a new kind of effect cost nine minutes, and how that never happens again.

## What we measured

422 rules tests, in a folder that had just run them. Blood's own profile (`BLOOD_QUERY_PROFILE=1`, `BLOOD_TEST_PROFILE=1`) says where the time goes.

| Change | Time |
| --- | ---: |
| Nothing | 18 s |
| A small function (how coins are flipped) | 19 s |
| A new kind of `Effect`, next to five other builds | 504 s |
| The same, with less going on besides | 219 to 251 s |

Of those 219 seconds 187 are analysis, before any code is made. For most of it one of twelve threads is busy.

## What we did wrong

1. **Giant functions.** `do_effect` had 2,732 lines with a case for every effect. Blood analyses a function as one piece, on one core. The time grows faster than the length: in a small test program 150 cases took 1.3 seconds and 300 took 8. The same 300 cases in functions of their own took 0.4. The circle of functions around it took 41 seconds, and everything else waited. A second circle, in the importer, took 75.
2. **Everybody knows every type.** The book of all cards holds the lists of effects, conditions and so on directly, and nearly nine tenths of the rules code takes the book. So a new kind of effect makes Blood look at nearly all of it again. In the small program a new kind reran 201 of 201 tests when the book names the type, and 1 of 201 when it doesn't.
3. **Too much at once, and cold folders.** Up to seven builds shared twelve threads, which doubled the time. Each agent had a folder of its own, and Blood's store stayed at its limit of 10 GB for more than fifty of them, so old results were thrown away.

What doesn't help: calling the giant through a function value (Blood sees through it), and moving kinds into a second list that the book also holds (446 s instead of 504).

## Decision

1. **No function of the engine grows beyond 300 lines.** A new case is a function of its own, and one line in the `match`. `house_rules` counts the longest function and all lines beyond 300 and compares them with `ratchet.txt`. Both can only go down.
2. **`do_effect` is split now**, by a script that moved its cases and changed none. Its part of the analysis went from 41 to 2.4 seconds.
3. **The importer holds numbers instead of borrowed pieces.** Splitting its two longest functions, `effect` and `chain`, changed nothing, and neither did the 166 fields of `Reading`. What costs is `std.json.DocNode`, which borrows from the card's record: Blood proves for each piece that it is still valid, on each way through the function. In a small program 20 functions with 40 such pieces and 80 branches took 3.9 seconds, and 0.7 with plain numbers that say where in the record something is. So the importer gets a node of its own that is a number. That touches all of it and comes after the cards, first in one file, measured.
4. **The book stops naming the types of rules.** That needs care, because reading an effect must not get slower. It is tried with one list first, after the cards are in, and it stays only when a new kind reruns few tests and the games are as fast as before.
5. **Few folders, and warm ones.** `BLOOD_CACHE_MAX_GB=60` on the workstation. A new folder starts with a copy of a full store: `cp -a` it, and give it with `--db`. At most three builds at a time.
6. **Before a landing every test runs once.** During work only what a change reaches.

## When a build is slow again

Run it with `BLOOD_QUERY_PROFILE=1`. `frontier_top ... kind=stall ms=74613 max_ring=130` means that everything waited 75 seconds for one circle of 130 functions. Look for its longest function with the most branches.
