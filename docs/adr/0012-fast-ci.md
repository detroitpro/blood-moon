# 0012: CI takes minutes, on ten machines and from nothing

**Status: accepted**, 2027-01-01. Eric asked why CI took 14 minutes, and wants well under five.

## What we measured

One machine with four cores did everything in a row, from nothing:

| Step | Seconds |
| --- | ---: |
| `blood check` and `blood lint` | 50 |
| `blood test` | 390 to 650 |
| Release build for the count, with `--lto thin` | 220 |
| The count itself | 45 |

- **Running 5,025 tests takes 46 seconds.** The other 400 are analysis and machine code.
- **57 % of the release build is the last link,** which looks at the whole program.
- From 30 December to 1 January the whole grew from 7 to 19 minutes, and nothing said so.

## Decision

1. **Ten jobs at the same time:** the rules, the count of cards, and the tests in eight parts. The last part is everything that the others leave out, so no test can be forgotten.
2. **Each starts from nothing.** Blood's store of the last push isn't kept.
3. **The count of instructions runs once a night** (`speed.yml`). Only that needs the build that looks at the whole program. Cards, allocations and copies come out the same without it. Every landing counts the instructions before it, with the same LLVM.
4. **No job may take more than five minutes** (`timeout-minutes`). A part that reaches the limit gets split or faster. The limit stays.
5. **ARM machines.** They are free for a public repository too. The same count of cards took 155 and 246 seconds on two x86-64 machines, and 132 on ARM. The workstation and `speed.yml` are x86-64, so both are tested.

## Why not keep Blood's work from push to push

It was the first idea, and it works: after a small push the release build took 7 seconds instead of 218. But 72 of the last 99 pushes changed a basic type of the engine. After one of those the tests took 545 seconds with the store of the push before, and 489 without. Fetching and keeping several gigabytes comes on top.

Who tries it again: make the store with `BLOOD_DB` from the start. Blood ties a store in the usual place to its folder, so a new clone begins anew without a word (50 seconds instead of 0.1 for the same commit).

## When to look again

- When a part reaches four minutes.
- When Blood reuses the result of a test that reads a `std.cell.Cell` ([#3015](https://github.com/anomalyco/blood/issues/3015) is about the same for other types, and [our draft](../upstream/cell-stops-test-reuse.md) about this one). Today it doesn't, and 3,701 of 5,037 tests run again when nothing has changed, because the engine keeps its table of characteristics in cells.
