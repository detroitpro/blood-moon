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
| A new kind of `Effect` on 2027-01-01, with points 2, 3 and 6 below and Blood 0.0.30 | 22 s to check everything, then 54 s for two test files |

Of those 219 seconds 187 are analysis, before any code is made. For most of it one of twelve threads is busy.

## What we did wrong

1. **Giant functions.** `do_effect` had 2,732 lines with a case for every effect. Blood analyses a function as one piece, on one core. The time grows faster than the length: in a small test program 150 cases took 1.3 seconds and 300 took 8. The same 300 cases in functions of their own took 0.4. The circle of functions around it took 41 seconds, and everything else waited. A second circle, in the importer, took 75.
2. **Everybody knows every type.** The book of all cards holds the lists of effects, conditions and so on directly, and nearly nine tenths of the rules code takes the book. So a new kind of effect makes Blood look at nearly all of it again. In the small program a new kind reran 201 of 201 tests when the book names the type, and 1 of 201 when it doesn't.
3. **Too much at once, and cold folders.** Up to seven builds shared twelve threads, which doubled the time. Each agent had a folder of its own, and Blood's store stayed at its limit of 10 GB for more than fifty of them, so old results were thrown away.

What doesn't help: calling the giant through a function value (Blood sees through it), and moving kinds into a second list that the book also holds (446 s instead of 504).

## Decision

1. **No function of the engine grows beyond 300 lines.** A new case is a function of its own, and one line in the `match`. `house_rules` counts the longest function and all lines beyond 300 and compares them with `ratchet.txt`. Both can only go down.
2. **`do_effect` is split now**, by a script that moved its cases and changed none. Its part of the analysis went from 41 to 2.4 seconds.
3. **The circles of the importer are open** (2027-01-01). 141 of its functions called each other, so Blood analysed them as one piece after each edit, and that took 65 to 95 seconds. Now four of them are called through a capability (`Parts` in [`parts.blood`](../../engine/import/parts.blood)): `chain`, `property`, `static_ability` and `single_replacement`. A call through a capability depends only on its signature, so the circle ends there. One edit in these functions takes 0.1 to 4 seconds. A release build and the games take as long as before.

   **When to do this again:** when `BLOOD_QUERY_PROFILE=1` shows a long `stall` with a large `max_ring`. Look for the one function without which the circle falls apart, and give it a service. Not for what runs a million times in a game.

   **What we tried and left:**
   - *The card's record as a capability, so that a node is only a number* (`needs { records.Page }`). Analysis was faster still. But Blood gives each argument of such a call its own place and frees all of them on every way out: a function with 40 questions grew from 27 to 167 kB, and the release build went from 3 to more than 7 minutes and from 5 to 12 GB. **So no capability for small questions that are asked in many places.**
   - *The same door in `engine/rules`.* Its circle has 512 functions, but since `do_effect` is split it takes 3 seconds. It isn't worth 1,500 changed lines.
   - `one_trigger` (930 lines) takes 15 seconds on its own. It has to be split.
4. **The book stops naming the types of rules.** That needs care, because reading an effect must not get slower. It is tried with one list first, after the cards are in, and it stays only when a new kind reruns few tests and the games are as fast as before.
   **The clock decides here too.** The number of facts that Blood looks up is the same on every machine, so `count` watches it. But it isn't the time. On 2027-01-01 it went from 1,699 to 1,851 for ten lines, because 209 types got a mark that they are only kept as numbers (ADR 0011), and a mark costs Blood many cheap look-ups. Checking everything from nothing took 30.5 seconds before and after, three times each in turns. Without the mark there were fewer facts, and 7 % more computing. So: when the number goes up, measure both states in turns, and write the times into the commit.
5. **Few folders, and warm ones.** `BLOOD_CACHE_MAX_GB=60` on the workstation. A new folder starts with a copy of a full store: `cp -a` it, and give it with `--db`. At most three builds at a time.
6. **Release builds look at the whole program** (`--lto thin`, 2027-01-01). Without it Blood compiles in parts, and a small function in another part isn't inlined. Which one that hits changes with every larger change: 1 % slower, without a change there. With it ordinary games take 13 % less time, and a build from cold takes no longer on twelve threads. On the four of GitHub it takes twice as long, so `blood run work.main` asks for it only to count instructions ([ADR 0012](0012-fast-ci.md)). `--lto full` was not done after nine minutes.
7. **Before a landing every test runs once.** During work only what a change reaches.

## When a build is slow again

Run it with `BLOOD_QUERY_PROFILE=1`. `frontier_top ... kind=stall ms=74613 max_ring=130` means that everything waited 75 seconds for one circle of 130 functions. Look for its longest function with the most branches.

**First look whether Blood uses what it knows.** Run the same check twice with `BLOOD_QUERY_PROFILE=1`. The second one has to say `edits=0`.

**Only a check of everything is kept** (`blood check`, `blood lint` and `blood load .`, without a folder). After `blood check FOLDER` Blood writes nothing, so the next check repeats all work since the last one of everything, and the one after that again. After a merge that was 55 to 92 seconds each time, and 0.1 seconds after `blood load .`. Measured on 0.0.27 and 0.0.30, in this repository and in a program with 60 files. From 2026-12-31 our own instructions said to check only the packages one had touched, and some agents had done so on their own since the day before. So every check after a merge repeated its work. It doesn't explain the growth of the two days before that, when nearly every check was one of everything: that was the giant functions ([lessons.html](../lessons.html#not)). `house_rules` refuses such an instruction now, and `blood run work.main -- builds` checks that Blood keeps its results.

A check that finds an error keeps nothing either. So after a merge the first error goes before anything else.

Tests and builds have stores of their own, so a folder is fine there.
