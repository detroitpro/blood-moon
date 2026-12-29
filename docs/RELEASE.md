# Releasing the packages

How the packages get to other people.

## How it works in Blood 0.0.26

There is no registry, no `blood pkg publish` and no dry run. A release is a public git repository with a tag, and others add `github:owner/repo@v0.1.0 --path packages/browser`. Names only have to differ inside one project. The manifest has a name, a version and the comment above it. It has no field for a licence, an author or a link.

`blood run work.main -- release` makes that repository in `dist/release`: `packages/`, `examples/`, a workspace file, a lock file and a README. It has nothing from `engine/`, `apps/`, `docs/` or `vendor/`, and `blood check` passes in it.

## The first release

This repository is public as a whole, under MIT, since 2026-12-29. The packages install straight from it, so there is no second one. `blood run work.main -- release` still makes a repository with only the packages, should we ever want that.

1. Push `main`, and wait until the `check` workflow has passed.
2. `git tag v0.1.0` on that commit, and push the tag.
3. From an empty folder, follow the README of `browser` with the real address.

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

One version for all packages. Raise `version` in each `package.blood` and the tag in the READMEs, write "Tested with Blood X" when that changed, and do the three steps again.
