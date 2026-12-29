# The card table spikes

Phase 0 test 3: a card table on blood-web. A second version on bloodstream was measured beside it and then removed; it is in git at `d5d85dc`.

| Package | What it holds |
| --- | --- |
| `packages/card_layout` | Card positions. No Magic, no HTML |
| `spikes/table_model` | Cards, dragging, keyboard, labels and styles. No framework |
| `spikes/table_web` | The part that is specific to blood-web |
| `spikes/table_page` | Writes the HTML pages and their CSS |

## Build

Pick a folder outside the repository; build output is never committed.

```sh
blood run table_page.main -- OUT
blood build table_web.root -o OUT/table_web.wasm --emit cdylib --target wasm32-unknown-unknown --opt z --lto full
```

Then copy `js/blood-dom.min.js` from blood-web at `49f7dca595` into `OUT` as `blood-dom.js`, and serve the folder with any static file server. The package manager fetches only the Blood folder, not this file.

Open `web.html` or `web400.html`.

The browser drivers and the raw measurements are outside the repository, in `~/projects/reference/blood-moon-spikes/table/`.
