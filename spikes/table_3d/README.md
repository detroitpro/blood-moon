# The card table in 3D

Phase 0 test 4. The same cards, places and input as the HTML table (`table_model`, `card_layout`), drawn by [`packages/card_stage`](../../packages/card_stage). blood-web draws the zones under the canvas and the text over it.

## Build

Pick a folder outside the repository; build output is never committed.

```sh
blood run table_3d.page.main -- OUT ADDRESS_OF_THE_IMAGES
blood build table_3d.root -o OUT/table_3d.wasm --emit cdylib --target wasm32-unknown-unknown --opt z --lto full
```

Then copy into `OUT`: `packages/card_stage/card-stage.js`, a 146×204 picture `back.jpg`, and `js/blood-dom.min.js` from blood-web at `49f7dca595` as `blood-dom.js`. Serve the folder with any static file server.

The images are at `ADDRESS0.jpg?170`, `ADDRESS1.jpg?171` and so on, 146×204, from a server that allows other origins.

| Page | Shows |
| --- | --- |
| `3d200.html`, `3d400.html` | The table, libraries face down |
| `open200.html`, `open400.html` | Every card with its own image, for measuring |

The browser drivers, the test images and the raw measurements are outside the repository, in `~/projects/reference/blood-moon-spikes/table-3d/`.
