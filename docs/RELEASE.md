# Releasing the packages

Everything short of publishing is done. Nothing has been published.

## How it works in Blood 0.0.26

There is no registry, no `blood pkg publish` and no dry run. A release is a public git repository with a tag, and others add `github:owner/repo@v0.1.0 --path packages/browser`. Names only have to differ inside one project. The manifest has a name, a version and the comment above it. It has no field for a licence, an author or a link.

`blood run work.main -- release` makes that repository in `dist/release`: `packages/`, `examples/`, a workspace file, a lock file and a README. It has nothing from `engine/`, `apps/`, `docs/` or `vendor/`, and `blood check` passes in it.

## For Eric

1. The licence is MIT, and it is in every package.
2. **Decide which repository goes public.** Then replace `OWNER/REPO` in all READMEs of `packages/`.
   - **This one, whole.** A package installs straight from it: 0.5 s and 20 MB, tried on 2026-12-29. Its history has no passwords, keys, card text or pictures. The one thing to read first is [audit 05](audit/05-rhystic.md), about how Rhystic is built. If that should stay private, take it out of the history before the push.
   - **A second one with only the packages.** `blood run work.main -- release` makes it.
3. For this one: push, and `git tag v0.1.0` with it. For a second one, in `dist/release`: `git init`, commit, tag, push.
4. From another folder, follow the README of `browser` once more. It's the only step that hasn't been tried with a real address.
5. Decide whether to tell people. The directory blood.so finds projects on GitHub. We don't know how to ask for a place there.

## Names

Checked on 2026-12-29 in the directory's data (3,553 projects) and in Blood's own packages. No project there is called like one of ours: `browser.native`, `card_layout`, `card_stage`, `chores`, `node_table`, `rand_compat`, `ratchet`, `rooms`, `rooms.client`, `rooms.server`. For `browser` there are three called `blood-browser`, which are web browsers.

## What was tried

In empty folders outside this repository, with a local git clone of `dist/release` in place of the address, and every command and file taken from the README by a script:

| README | Result |
| --- | --- |
| `browser` | Installed, tested and built in 1.2 s. In Chrome the page counted 1, 2, 3 with the browser closed in between |
| `rooms` | Built. Two players finished a game, and another one while the server was killed |
| `chores`, `ratchet` | Built and run, with the output the README shows |

## Each release after that

One version for all packages. Raise `version` in each `package.blood` and the tag in the READMEs, write "Tested with Blood X" when that changed, and do steps 3 and 4.
