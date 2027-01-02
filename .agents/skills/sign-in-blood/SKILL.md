---
name: sign-in-blood
description: Rules for writing Blood that still builds and runs fast when the code base is large, and for what the compiler lets through. Use before writing or reviewing `.blood` code, before a commit or a merge, when setting up a checkout, a machine or CI for Blood, when several agents share one machine, and when changing the Blood version.
---

# Sign in Blood

Blood keeps what it worked out in a store, so an edit costs only what it reaches. The shape of your code keeps that true or breaks it, and a small program never shows which. These rules come from agents that worked for more than 40 hours on one code base, until it had over 200,000 lines of Blood. The number behind a rule is what it cost there.

- They add to Blood's own skill and to `blood guide`. Syntax, idioms and `std` are there.
- Measured on Blood 0.0.26 to 0.0.30. A rule marked *(0.0.30)* describes a gap that a later version may close: try it before you rely on it.
- When a Blood command or a Blood program is slow, that is the other skill: `stitch-in-time`.

## Write for the large code base

**The code around you is not the pattern. These rules are.** Agents write the next case the way the last hundred were written, and each time it looks right. That is how one function went from 139 to 2,779 lines in three days, a few lines with nearly every change. When the code you extend breaks a rule, keep the rule in your part and say what you found.

- **A new case is a function of its own and one line in the `match`.** Keep every function below 300 lines. Blood analyses a function as one piece, on one core, and the time grows faster than the length: 300 cases took 8 seconds in one function and 0.4 in functions of their own. In the giant above, a new case cost 504 seconds.
- **Ask what happens with four times the data.** A walk over everything, inside something that runs once for each, takes 16 times as long. Find the answer once, before the loop, and hand it in as a `Set`, a `Map` or a short list. The same goes for a large value that is copied in a loop. In 22 places the same walk through everything looked for the few entries that mattered. One step took 410 seconds and takes 0.6 now, and 5,000 tests had passed, because tests are small. `stitch-in-time` has a test that catches it.
- **Functions that call each other are one piece.** After an edit in one of them Blood analyses the whole circle. Open a large circle at one door: call one of its functions through a capability (`needs { S }`, given with `provide { S } { .. }`). Such a call depends only on the signature, so the circle ends there. An edit went from 65 to 95 seconds down to 0.1 to 4.
- **A capability is a door, and a door is used seldom.** Behind a small question that is asked in many places it made one function grow from 27 to 167 kB, and the release build from 3 to more than 7 minutes. A `match` guard can't call a function that has `needs`.
- **A type that everything names stays narrow and still.** A new variant in such an enum makes Blood look again at all code that can see it: 201 of 201 tests ran again in a small program, and 1 of 201 when that code didn't name the type. Say a new case with the variants you have before you add one, and keep what changes often out of the types that everything imports.
- **No `Vec<Self>` directly in an enum variant.** Wrap it in a small struct, or `@derive(Eq)` makes a check take seconds to minutes *(0.0.30)*. Split a large enum that derives JSON.
- **Name a test as a sentence, and a test helper after its file.** A test and a function with the same name collide. Helpers in the test files of one package share their names, also when they are `priv`, and the compiler refuses the whole run with `duplicate_definition`. 27 agents ran into it.
- **Tools are Blood too.** A script that checks, measures or starts something belongs in the repository as a package, started with `blood run`. Left in a temporary folder, it is gone for the next person.

## What the compiler lets through

- **Two flags with one bit.** When two branches each add a flag with the same bit, Git joins them without a conflict, and Blood says nothing. Write one test per set of flags: every bit is used once, and the set fits its mask. Blood refuses a constant `1 << n` that doesn't fit its type, but a shift by a number that is worked out while the program runs traps there (`shift_out_of_bounds`).
- **An arm that never runs.** Blood refuses an arm below the same pattern without a condition. What it lets through is the same pattern with the same condition twice, and the second never runs *(0.0.30)*. Merges leave these behind, so after a merge read the arms of every `match` that both sides touched.
- **A narrow counter.** A `u16` that counts things traps at the 65,536th. Size a counter for the largest input, not for the usual one.
- **`blood check` is not `blood build`.** Twice the build refused what the check had accepted. Build before you say it is done.

## Commands and the store

- **While you work: `blood test` for the test files you touched.** The whole suite runs once, on the joined state, before a merge. When every agent ran all of it before every report, 91,000 tests were picked in 42 runs and 7,900 came from the store.
- **Before a commit: `blood check` and `blood lint`, always of everything** *(0.0.30)*. Blood only keeps the result of a check of everything. After a check of one folder it writes nothing, so each later check repeats all work since the last check of everything: 55 to 92 seconds each time instead of 0.1. A check of one folder also says `ok` while its callers elsewhere are broken.
- **The first error after a merge goes before anything else.** A check that finds an error keeps nothing either.
- **While new code still has errors, compile only the new code.** `blood run NEW.main` or `blood test NEW_FILE` shows the next error in under a second. Check everything when the new part is clean.
- **In doubt, check before you test.** `blood test` on code with a type error stayed silent for 9 minutes once and for an hour once *(0.0.30)*. `blood check` says it in seconds, and `blood map FILE` finds a lost brace in 4.
- **Where tests run, nothing else happens.** An edit, together with a Blood command in that folder that picks it up, cancels the run. The tests that are left say "superseded before execution", and the last line still says `failed=0` *(0.0.30)*. Read `refused=0` as well, or the exit status: it is 2, and a pipe such as `| tail` loses it. Give a long run a checkout of its own at a fixed commit.
- **A time limit belongs to a test, not to the run.** `BLOOD_TEST_TIMEOUT_MS=60000` names the test that hangs. A limit around a whole run threw the run away at least eight times.
- **Build with `--dev` while you work.** One tool ran after 26 seconds instead of 6 minutes. `blood test` is a dev build already.
- **Read Blood's warnings, they name the cure.** One about the limit of the store was printed 155 times before anybody raised the limit.

## A new checkout or machine

- **Give the store room: `BLOOD_CACHE_MAX_GB`.** Blood's limit is 10 GB for all checkouts of a machine together. With 55 checkouts of 2 GB each they kept throwing each other's results away, until the limit was 60. A low value in a single shell throws away results for every checkout. `blood --json cache prune --dry-run` says the size and the limit, and deletes nothing.
- **A new checkout starts cold, so give it a warm store.** In a large code base the first check and build took 7 to 15 minutes. Copy a full store with `cp -a` and pass the copy with `--db DIR` or `BLOOD_DB`.
- **For CI, set `BLOOD_DB` from the very first run** *(0.0.30)*. Only a store that was made that way is used again in a fresh clone. Otherwise Blood starts over without a word. Then measure whether the kept store pays: after a push that changed a basic type, the tests took 545 seconds with it and 489 from nothing.
- **Several agents on one machine share one queue for heavy commands, and it looks at the free memory.** One test run took 6 to 9 GB. With 18 jobs at once the kernel killed three runs.
- **Fewer agents when their parts touch.** Going from 13 to 4 emptied the queue within two minutes. Join their work once, with one check, one build and one test run for all of it.

## A new version of Blood

- **A commit and a checkout of its own.** `blood rewrite --to X.Y.Z`, `blood pkg update`, then check and test. `blood guide upgrading` has the rest.
- **Then run everything that starts `blood` itself.** A program that `blood run` starts gets the default version and not the pinned one *(0.0.27)*. Start Blood from it as `env -u BLOOD_TOOLCHAIN_ACTIVE blood`. The code took two minutes, and this took 45.
- **Read the notes of every version you skip.** From 0.0.27 to 0.0.30 four places needed a change, and one package of somebody else had no version for it.
- **Compare speed only between builds of the same compiler.** Versions install side by side, so an old commit is built with the version it pins.
- **An old number keeps its version.** "Measured with 0.0.26" stays true, so don't replace the version number everywhere.

## Make a rule a check

Reading a rule isn't keeping it: an agent that had read "tools are Blood too" still left a script in a temporary folder. What holds is a program that fails. Where a program can see the mistake, write it in Blood, let it run before every merge, and compare with a number that can only get better: the longest function, the lines beyond 300, flags that share a bit, the time at four times the size.
