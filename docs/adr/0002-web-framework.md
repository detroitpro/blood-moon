# 0002: blood-web for the page

**Status: accepted**, 2026-12-29, by the result of [Phase 0 test 3](../audit/08-phase-0.md#test-3-the-html-card-table).

We build the page on [blood-web](https://github.com/anomalyco/blood-web), pinned at `49f7dca595`.

## Why

The same card table was built twice, with everything but the framework shared. Both versions passed in Chrome and Firefox, and speed doesn't separate them: bloodstream needs about a fifth of blood-web's time in Blood, but the difference is under 0.2 ms of a 16.7 ms frame.

- **Less can go wrong.** In blood-web you describe the table and it finds the changes. In bloodstream we write each change by hand. Phase 2 has many question widgets, where that matters most.
- **It has what we need next:** pointer capture, focus, measuring and resize events. bloodstream needed 12 extra lines in its host file for pointer events alone.

## What it costs

- 83 kB of compressed WASM for the table, against 49 kB, and 14.5 kB of host JavaScript, against 5.6 kB.
- Its README warns that it may change or be removed. We pin a commit. All table logic, input and positions live in our own packages; only 135 lines know the framework.
- The `browser` package needs a one-line hook in its host file.
- A card that moves to another list is rebuilt, so the app must put the focus back.

## When to look again

If blood-web is abandoned, if download size becomes critical, or if building the view passes about 4 ms on real games. The bloodstream version is in git at `d5d85dc`.
