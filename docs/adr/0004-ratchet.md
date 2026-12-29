# 0004: rules as a small program, not on dialysis

**Status: accepted**, 2026-12-29.

[`ratchet`](../../packages/ratchet) keeps the numbers, and [`apps/house_rules`](../../apps/house_rules/rules.blood) has our rules. We don't extend [dialysis](https://github.com/andcross-studio/dialysis).

## Why

- **`blood lint` can't take rules of our own.** `blood-lint.json` only turns its rules off, and that for the whole project.
- **dialysis asks another question:** who names what, one definition at a time. Seven of our eight rules are about files: which languages are where, how large the host files are, what a README has. For dialysis they don't exist. It was written for Blood 0.0.20 and reads the compiler's JSON in four ways, and a new Blood can break each.
- **Capabilities already do what dialysis is best at.** `caps: []` keeps clocks and files out of the engine, and the compiler checks it.

## How it works

- `ratchet.txt` has a number for each rule that still finds something, and the number of cards. A worse number fails. A better one is written to the file, and CI fails until that is committed.
- What `blood lint` advises is counted by code, so advice can't pile up either.
- A waiver is a line in `house_rules.blood` with a reason. One that nothing needs any more is an error.

## What it can't see

- It compares numbers: one fixed and one new is the same number.
- `vec_self` reads text. A list inside another type, such as `Option<Vec<Self>>`, is found too, and one behind a type alias isn't.
- "Every new action has a test that an opponent's view does not contain the hidden card" stays a rule for people.

## When to look again

When we want a rule about who may call what. Then dialysis, beside this.
