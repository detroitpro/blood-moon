# Audit 11: the table in 3D

2026-12-29, Blood 0.0.26, on the workstation (Intel gen-12lp GPU, 12 threads, Chrome 158, Firefox 162). What was built is in [`apps/table`](../../apps/table/README.md#in-3d) and [`packages/card_stage`](../../packages/card_stage/README.md). The drivers and pictures are outside the repository, in `~/projects/reference/blood-moon-spikes/table-3d-app`.

## Verdict

The 3D table is a full alternative. Whole games were played in it in Chrome and Firefox, by mouse, by keyboard, and online between the two.

| Goal | What was checked |
| --- | --- |
| A whole game in 3D, with clicks only where cards are | A driver clicks in the canvas, and the painter says which card it was. With the final code: 4 whole games in Chrome and 4 in Firefox with all nine decks, 662 cards used in the canvas, 46 of them dragged, and none missed |
| The switch loses nothing | 76 switches there and back in three of those games, in the middle of choices. The question, the marks, the chosen cards, the life and the number of cards were compared each time |
| Keyboard and screen readers | A game with D, Tab and Enter alone. Each card has an empty button in its place, with the same name as in HTML. No real screen reader was tried |
| Online | Chrome against Firefox over the real server, 151 steps, with one reload in the middle |
| Without a graphics card | Its loss was forced: the table is in HTML at once, and in 3D again when it is back |
| Pictures | None is asked for while they are off. When they are on, only the image host is. It was played by a local stand-in, so nothing left the machine |

## Measurements

A real game in the real page: goblins that double each turn, until there are more than 200 cards. Then the whole table turns around nine times, so every card flies, and the pointer runs over the hand for three seconds. A private display with the real GPU, 60 Hz, 1280×720, input from outside the page. Other people's work ran on the machine meanwhile: load 6 to 12.

| | Chrome, 230 cards | Firefox, 386 cards |
| --- | ---: | ---: |
| Time between frames while all cards fly: median, 95%, worst | 16.7, 20.5, 33.3 ms | 17, 17, 17 ms |
| Frames later than 25 ms | 1 of 254 | 0 of 264 |
| Page work in each frame: median, 95%, worst | 0.3, 0.5, 1.8 ms | 0.3, 2.0, 5.4 ms |
| The pointer over the hand: 95% between frames, late frames | 16.7 ms, 0 | 17 ms, 0 |
| Two seconds at rest: times drawn, calls into Blood | 0, 0 | 0, 0 |
| 2560×1400 with 300 cards, all fly: 95%, late frames | 20.7 ms, 5 of 259 | 17 ms, 0 of 267 |
| 144 Hz with 384 cards, all fly: median, 95%, worst | 6.9, 7.0, 20.8 ms | |

The HTML table with 250 cards, turning in Chrome: page work 1.5, 6.5 and 10 ms, and one late frame of 264.

| Size | Bytes | gzip |
| --- | ---: | ---: |
| `table.wasm` before | 1,482,348 | 533,320 |
| `table.wasm` now | 1,516,003 | 548,551 |
| Only when 3D is on: `table_stage.wasm` | 149,393 | 62,671 |
| Only when 3D is on: `card-stage.js` | 13,743 | 5,115 |

The start screen appears as fast as before: 37 and 33 ms in Chrome, 44 and 44 ms in Firefox (medians of 15, before and now, without a network). Switching to 3D for the first time takes 0.2 s.

## Decisions

- **The painter is a WebAssembly module of its own.** The page loads it when somebody turns 3D on. It costs a second copy of Blood's runtime, and saves everybody else up to 68 kB. It also draws the line where it belongs: rules aren't among its packages.
- **The page tells it everything as one scene** (`table_scene`): what lies where, with which light, where new cards come from. The painter says "card 17 was clicked". What that means is decided in `Table.on`, as for a click in HTML.
- **`card_layout` and `Desk` still place every card.** In 3D the battlefield is longer, because it leans away, and `Sprite.place` stays what is seen in the window. So arrows, the keyboard and the large card didn't change.
- **The battlefield lies, the hand and the stack face the player.** Text on them is as sharp as in HTML.
- **The tray, menus, prompts and the large card stay HTML.** They are lists and long texts.
- **The browser draws the faces, Blood lays them out.** Blood gets the width of each letter once, and sends a list of boxes, shapes and lines of text. A small text renderer in Blood would be larger than the whole painter.
- **A card counts where it is going, not where it is seen on its way.** The first version did the opposite. A quick player then hit the card that was flying off, and a driver that clicks within 10 ms got stuck.
- **A card has one number for both players.** Each player has other names for the cards. What lies open lies in the same order for both, and that is how a card stays the same when the table turns.
- **Legendary cards shine a little.** Nobody asked for it.
- D turns 3D on and off. A click on a graveyard or on exile opens it.

## What testing found

1. A click on a moving card ended its movement between press and release, and hit the neighbour. Random games in a native test showed it in five seconds.
2. A shader that didn't compile left an empty table. Now that counts as a lost graphics card, and the table is in HTML.
3. A card stayed raised when the pointer left it while it moved.
4. A spell under another one on the stack showed only a thin strip of itself. It shows its whole name now.

## Not here

- Safari, phones, touch and real screen readers aren't tested.
- When the painter's file can't be loaded, the menu says "One moment" for ever, and the table stays in HTML.
- At most 48 to 240 different faces at once, as many as fit into 100 MB of the graphics card. The one that wasn't seen for the longest time makes room. With more than that on the table, the rest are plain.
- One GPU was measured.
