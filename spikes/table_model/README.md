# The card table spikes

Phase 0 test 3: one card table, built in two web frameworks.

| Package | What it holds |
| --- | --- |
| `packages/card_layout` | Card positions. No Magic, no HTML |
| `spikes/table_model` | Cards, dragging, keyboard, labels and styles. Both tables use it |
| `spikes/table_web` | The part that is specific to blood-web |
| `spikes/table_stream` | The part that is specific to bloodstream |
| `spikes/table_page` | Writes the HTML pages and their CSS |
| `vendor/bloodstream` | bloodstream's host file with pointer events added |

## Build

Pick a folder outside the repository; build output is never committed.

```sh
blood run table_page.main -- OUT
blood build table_web.root -o OUT/table_web.wasm --emit cdylib --target wasm32-unknown-unknown --opt z --lto full
blood build table_stream.root -o OUT/table_stream.wasm --emit cdylib --target wasm32-unknown-unknown --opt z --lto full
```

Then copy two host files into `OUT` and serve it with any static file server:

- `js/blood-dom.min.js` from blood-web at `49f7dca595`, as `blood-dom.js`. The package manager fetches only the Blood folder, not this file.
- `vendor/bloodstream/bs-host.js`.

Open `web.html`, `web400.html`, `stream.html` or `stream.html?cards=400`.

The browser drivers and the raw measurements are outside the repository, in `~/projects/reference/blood-moon-spikes/table/`.
