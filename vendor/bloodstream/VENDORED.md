# bloodstream host file

| | |
| --- | --- |
| Source | <https://github.com/anttikissa/bloodstream>, `host/bs-host.js` |
| Commit | `59bf845c9c58e3f8997778c9e7dcac83f135ea22` |
| Licence | MIT, see [LICENSE](LICENSE) |

Only the JavaScript host is copied. The Blood package is unchanged and pinned by commit in `spikes/table_stream/package.blood`.

## Changes

Each is marked `Blood Moon` in the file. None has been offered upstream yet.

| # | Change | Why |
| --- | --- | --- |
| 1 | Event kinds 9 to 12: `pointerdown`, `pointermove`, `pointerup`, and `pointercancel` with `lostpointercapture`. The payload is `x\|y\|pointerId\|buttons`. A press captures the pointer | The original has only HTML drag and drop, which cannot move a card with the pointer |
| 2 | A page can say `<main data-bs-src="app.wasm">` instead of calling `mountModule` from a script | Our pages contain no JavaScript of their own |
