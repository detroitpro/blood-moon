# 0003: our own small runner for work that isn't Blood code

**Status: accepted**, 2026-12-29.

We write [`chores`](../../packages/chores), about 350 lines, and don't port [systo](https://github.com/BURN43/systo).

## What we need it for

| Job | What makes it more than one command |
| --- | --- |
| phase's card file | 102 MB, once, checked by its hash, never in git |
| The recorder | Rust with its own compiler version. 26 minutes on two cores |
| Games of phase, and their replay | Need the three above, in the right order. Again when the engine plays other cards |
| Pages | WebAssembly and four files from three folders |
| The number of cards | Needs the card file |
| The packages as a repository of their own | A copy, a new workspace file, and a check |

Blood code isn't on the list. Blood remembers what it has checked, tested and built: a build without changes takes 0.1 s.

## Why not systo

Looked at in version `5fc502c`, on Blood 0.0.26.

- **It solves another problem.** Its 9,900 lines make `blood test` and JavaScript workspaces faster: it reads `turbo.json`, lock files of npm, and Turborepo's rules for environment variables. We'd use a small part and maintain the rest.
- **What we need isn't in it.** It has no downloads with a hash, and a task is a line for `sh`. We have no shell in this repository.
- **The port isn't small.** The four calls that Blood 0.0.26 refuses are a one-line fix, and behind them are six more, because paths have another type now. Then come its 7,500 lines of tests.
- Its licence, MIT, would have been fine.

## What we took from it

Contents decide and not times, a chore that makes the same thing again doesn't wake those after it, and a log for each.

## What it costs

- No shared cache, no patterns in paths, no "only what this branch changed". Nothing here needs them today.
- A file that a chore doesn't name can change without anyone noticing. That is true of every tool of this kind.

## When to look again

When CI spends more than a few minutes on work that another machine has already done, or when Blood gets a cache for that ([#6522](https://github.com/anomalyco/blood/issues/6522)).
