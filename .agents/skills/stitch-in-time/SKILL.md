---
name: stitch-in-time
description: Find why Blood is slow and fix the cause, for builds, tests and the program itself. Use when `blood check`, `blood test` or `blood build` waits for more than a minute or repeats work it did before, when a Blood program runs slower than it should, before you tell anybody a speed gain, and when you design a function or a type that much code will depend on.
---

# Stitch in time

**A wait is a fault, not weather.** Blood keeps what it worked out in a store. So a second run of a command has nothing to do, and an edit of ten lines costs seconds. When that isn't so, one specific thing is wrong, and Blood can say which.

The stitch is the profile, and it takes a minute. In the project behind these numbers nobody made it for 69 hours, and 201 of 363 agent-hours of two days passed inside a Blood command. Everybody wrote "the machine is busy". That was true, and it hid the rest. The first profile named three causes within 35 minutes.

- This adds to `blood guide perf`, which has the tools. Here is the order to use them in, and what we found.
- Measured on Blood 0.0.26 to 0.0.30. A line marked *(0.0.30)* describes a gap that a later version may close.
- The habits that keep you out of here are the other skill: `sign-in-blood`.
- The evidence for every number: [lessons.html](https://github.com/detroitpro/blood-moon/blob/main/docs/lessons.html).

## A Blood command is slow

Do the steps in this order. The machine comes last.

1. **Run the same command twice with the profile, and change nothing between the runs.** `BLOOD_QUERY_PROFILE=1 blood check`, and for tests `BLOOD_TEST_PROFILE=1 blood test`. `--self-profile` says which stage of `blood` takes the time. You are done when you have the output of both runs.
2. **The second run has to say `edits=0` and end within seconds.** If it worked again, Blood has stopped using its store. Go through this table until one line fits, repair it, and start again at step 1.

   | What you see | Why | Cure |
   |---|---|---|
   | The check before this one was of a folder, or it found an error | Blood keeps only a check of everything that passes *(0.0.30)* | Fix the first error, then check everything once |
   | `shared cache remains at .. (above .. cap)` | The store is full and throws results away. The limit is 10 GB for all checkouts together | `BLOOD_CACHE_MAX_GB=60`, or what your disk allows. `blood --json cache prune --dry-run` says the size and the limit, and deletes nothing |
   | A new checkout, or a fresh clone in CI | It has no store. The first check and build took 7 to 15 minutes | Copy a full store with `cp -a` and pass it with `--db DIR`. In CI, set `BLOOD_DB` from the very first run *(0.0.30)* |
   | "superseded before execution", or `refused` above 0 | An edit, and a Blood command in the folder that picked it up, cancelled the run. Its exit status is 2 | Leave the folder alone, or give the run a checkout of its own |
   | Most tests run again with nothing changed | A test that reads a `std.cell.Cell` isn't taken from the store *(0.0.30)*, and Blood's issue 3015 names more such types. With us that was 3,701 of 5,037 | We have none yet. `blood test --json` says for each test whether it was `cached`, so you know it is this and not your edit |

3. **If the second run was free, the time is in the shape of the code.** Make a small edit, run the profile again, and read the line `frontier_top`. `kind=stall ms=74613 max_ring=130` means that everything waited 75 seconds for one circle of 130 functions.

   | What you see | Why | Cure |
   |---|---|---|
   | A long `stall`, and a function of many hundred lines in it | A function is analysed as one piece, on one core. 300 cases in one function took 8 seconds, in functions of their own 0.4 | One function per case, and one line in the `match`. Splitting one giant took its part from 41 to 2.4 seconds |
   | A long `stall` with a large `max_ring` | Functions that call each other are analysed as one piece | Find the one function without which the circle falls apart, and call it through a capability (`needs { S }`). 65 to 95 seconds became 0.1 to 4 |
   | One small edit runs nearly all tests again | The edit changed a type that everything names. 201 of 201 tests ran again, and 1 of 201 when the code didn't name the type | Say the new case with the kinds you have. Keep what changes often out of the types that everything imports |
   | Tests are slow from nothing | Tests are mostly compiling: of 451 seconds, running 5,025 tests was 46 | The three lines above. Fewer tests don't help |
   | The release build is slow | `--lto thin` looks at the whole program at the end. On four cores that was 57 % of the build | Build with `--dev` while you work: 26 seconds instead of 6 minutes. In CI, ask for `--lto thin` only in the job that needs it |

4. **Only now look at the machine.** Load, free memory, other jobs. One test run took 6 to 9 GB, and 18 jobs at once gave a load of 109 and three killed runs. Send heavy commands through one queue that looks at the free memory.
5. **Repair one cause, then do step 1 again.** You are done when the second run says `edits=0` and an edit of ten lines costs seconds. Write the time before and the time after into the commit.
6. **Make it a number that can only get better.** The longest function, the lines beyond 300, the wait after an edit of ten lines. A program compares them before every landing, so the cause can't come back quietly. One way to do it: [house_rules](https://github.com/detroitpro/blood-moon/tree/main/apps/house_rules) and [ratchet.txt](https://github.com/detroitpro/blood-moon/blob/main/ratchet.txt).

## The program is slow

Profile first: `blood profile ENTRY --lines`, and `--alloc` for what allocates. These are what we found, with the largest gain first.

- **Work out once what doesn't change.** When a record is added and not at every question, once per board, once per game. 20,000 random games took 10.0 seconds instead of 21.7. Before an event is written down, ask whether anything listens.
- **Look at a record in place, don't copy it.** A record of 320 bytes was copied to read one flag: 8 % of all work. One of 400 bytes was built in a function that is called often and thrown away again: 15 % per answer. A record that went from 520 to 88 bytes took a workload from 801 to 256 ms. `lint` reports a large struct that is `Copy`, and a test can hold the size of the main records.
- **What only a rare case needs lives apart.** A function of its own with `@cold`, and the caller asks one cheap question first: a flag, or whether a list is empty. A rare list goes into a side record, and not into the state that is copied with every answer.
- **A small helper on a hot path says `@inline(always)`.** A helper stops being inlined when it gets more callers, grows, or is split. That was the most frequent reason a landing was refused: at least nine times in two days.
- **Release builds use `--lto thin`.** Then it no longer depends on which part of the program a helper lands in: 13 % less time. `--lto full` was not done after nine minutes.
- **No `@budget(max_steps)` in code that ships.** One of them on one function made every answer 6.6 times slower, because a budget stops inlining. Put it on a private test wrapper, and stop a run from outside with a time limit.

## Before you tell anybody a number

- **Two builds, the same input, in turns.** `blood profile --against CMD` runs them in pairs. A change that was told as 11 % faster was 5 % slower over 285 rounds. On a busy machine the same two builds gave 1.24 and 1.09 within ten minutes.
- **Instructions are the alarm, the clock decides.** Count them with `--symbols`, or the count is zero. The same program needs up to 2 % more or fewer with another LLVM (we had 18 in CI and 21 at home, and CI was red for a day), so compare only what the same LLVM built.
- **One change, all its costs.** One edit, a check of everything, a release build (time and memory) and the program, each with and without the change. Three gains were told and taken back in one night.
- **The quick checks come first.** A speed limit at the end of a full run cost three full runs for one slowdown of 2.8 %. Right after the build it takes 70 seconds.
- **A proof has to be able to fail.** Feed a new check one case that is known to be wrong before you trust it. Our first comparison of two sides found no difference and was wrong, because both sides had the same fault.

## Tried and left

- All tests without machine code (`blood test --engine vm`): not done after 20 minutes, against 3.3 with it.
- A capability for a small question that is asked in many places: one function grew from 27 to 167 kB, and the release build from 3 to more than 7 minutes and from 5 to 12 GB.
- Calling a giant function through a function value, so that Blood doesn't look into it: it sees through it.
- A zeroed array on the stack in place of a list that is used again: slower.
