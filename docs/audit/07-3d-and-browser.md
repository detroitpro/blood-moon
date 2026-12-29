# Audit 07: 3D, browser APIs and sockets, tested by hand

2026-12-28, on the workstation (Intel gen-12lp GPU, Chrome 158, Firefox 162), Blood 0.0.26 unless noted. Eric asked three things: is the three.js port usable, what do Blood games really draw with, and can we build IndexedDB, Web Workers and a WebSocket client ourselves?

**[measured]** was run here. **[read]** comes from source. **[inferred]** is judgement.

## Verdicts

| Question | Answer |
| --- | --- |
| Is ThreeBlood maintained? | Yes, very actively, by one person: 71 commits on 26 and 28 December, the last a few hours before this audit |
| Can we use it? | Yes, as a trimmed copy in our workspace. Not as a package dependency |
| Do Blood games use three.js? | Mostly not. Of 30 that draw in a browser, 3 use the original JavaScript three.js. The others have their own WebGL2, WebGPU or canvas code |
| Can Blood do IndexedDB, workers and a WebSocket client? | Yes. All three work in Chrome, Firefox and a Linux WebKit build |
| Is there really no WebSocket client? | Blood's `http` package has one, for native programs. The browser client and the server side of a connection are what's missing |

The working test programs are in `~/projects/reference/blood-moon-spikes/` on the workstation, outside this repository because they contain JavaScript test drivers.

## ThreeBlood

[ThreeNativeHQ/threeblood](https://github.com/ThreeNativeHQ/threeblood) at `23c7011`, MIT. It ports the three.js r188 API to WebGPU, with no WebGL fallback by design. Its README claims every member of its v1 API is checked against r188; we did not run those tests.

The old plan said it needs a patched Blood and has no custom shaders. **Both are out of date.** The compiler is stock, and both TSL and raw WGSL work. What remains is one 97-line file added to `std`.

| Measured | Result |
| --- | --- |
| Refused definitions on 0.0.26 | 6, all in the Draco and glTF loaders. 7 edited lines fix them |
| 200 textured cards, 1280×800 | 201 draws, 0.6 ms of JavaScript and WASM per frame, 60 fps |
| WASM size for that scene, `--opt z` | 1.47 MB, 567 kB gzip |
| Host JavaScript | 65 kB, 18 kB gzip |
| 200 card images at 488×680 | **7 s to appear, 265 MB of WASM memory** |
| 400 card images | **13.7 s, 515 MB** |
| Lines the card scene reaches | 24,111 of 65,908, in 145 of 234 files |

| A card table needs | State | Evidence |
| --- | --- | --- |
| Rounded cards, picking, drag | Present | `raycaster.blood:54,87`; dragged a card |
| Foil, glow, dissolve | Present | `wgslFn` at `flow.blood:350`; a foil shader ran |
| HTML over and under the canvas | Present | `exec.js:35`, screenshot |
| Images from another site | Missing | `manager.blood:246-256` refuses `:`. A small patch worked |
| Images straight to the GPU | Missing | Pixels are read back and sent through WASM in 4 kB chunks |
| Drawing only when something changes | Partial | Nothing is drawn, but the frame loop never stops (`main.js:58`) |
| Sharp on high-density screens, resizing to a container | Partial | The host never passes the pixel ratio, and assumes the full window (`main.js:47`) |
| Recovery when the GPU is lost | Partial | The app is told, then stops for good (`main.js:52`) |
| Crisp text | Partial | Geometry text only. Use HTML |

**Why images are slow [inferred].** A 488×680 image is 1.3 MB of raw pixels, so 400 of them are 531 MB, which matches the memory we saw. Two fixes: send the decoded image straight to the GPU, and use Scryfall's small size (146×204, 0.12 MB each, about 48 MB for 400) on the table.

**Two bugs found.** Large images come out scrambled, because a nested render processes image chunks twice (`output.blood:134`, `renderer.blood:334`, `image.blood:212-230`). The app-source rewriter mistypes `std.f64.from_bits` (`rewrite.blood:1078`). Each has a one-line fix, saved in `fixes-on-23c7011.diff`.

**How it would live here**

- As a dependency it is refused: a package named `threeblood` may not declare names under `three`. As a workspace member it works.
- Its apps are written in a dialect that a rewriter turns into plain Blood. We would write plain Blood.
- `blood-web` and the card scene link into one WASM module with no imports. Checked in Node, not in a browser.
- The 97-line `std` file uses private runtime calls and a spare byte in the thread block. Any Blood release could take that byte. This is the biggest risk.
- About 7,000 of the 24,111 lines are lights, controls and similar that a card table doesn't need **[inferred]**. That leaves about 17,000, more than our own first engine (14,000 to 16,000).

## What Blood games draw with

We read 39 codebases, 30 of which draw in a browser. No game was run.

| Route | Projects | Scene lives in | Host JavaScript |
| --- | ---: | --- | --- |
| Own JavaScript renderer reads WASM memory | 11 | Mostly JavaScript | about 700 to 7,500 lines |
| Blood calls imported GPU functions | 9 | Blood | 140 to 1,009 |
| Blood writes one command buffer per frame | 6 | Blood | 458 to 1,083, reusable |
| The original three.js reads game state | 3 | JavaScript | 826 to 2,655, plus three.js |
| Blood draws pixels, JavaScript copies them | 1 | Blood | 297 |

We found nobody outside ThreeBlood's own organisation using it. The Blood team's film studio, Bloodshot, has no browser target.

**The original three.js** works from Blood: [fast-and-serious](https://github.com/viveknaskar/fast-and-serious) shares 640 numbers per frame. But all meshes, materials, animation and picking then live in JavaScript (750 to 2,000 lines in the projects we read), plus 265 kB gzip for the library. That breaks "Blood only" at its core.

**Worth reusing** (all MIT): the instanced rounded boxes and glow in [blood-web-games](https://github.com/nearbycoder/blood-web-games) (472 lines for renderer and shaders), and the WebSocket service in [bones-games-engine](https://github.com/spacemandev-git/bones-games-engine). **Don't copy from** `blood-of-duty`, `brightwick`, `blood-beat`, `bfps`, `bladewheel`, `blood-bonk`, `blood-starter`, `bloody`, `integra` or `rail-rush` (no licence), `nako-renderer` (its README grants none), `blood-squared` (GPL) or `kicker-game` (non-commercial).

## IndexedDB, Web Workers and WebSocket from Blood

| Test | Result **[measured]** | Host JavaScript, minified and gzipped |
| --- | --- | ---: |
| IndexedDB: write, restart the browser, read | 4-byte and 1 MB records came back | 715 B |
| WebSocket: echo, drop, reconnect | Works. The drop arrives as code 1006 | 510 B |
| Worker: 100 kB there and back | 0.17 ms mean in Chrome, 0.18 in Firefox, 0.23 in WebKit | 539 B |
| 16 MiB stack | 4 KB frames go from depth 255 to 4,095. Memory at start rises from 1.1 to 16.8 MB | |
| Crash inside a worker | The page is told and starts a new one | |
| WebSocket inside unmodified `blood-web` and `bloodstream` | Works, with no WASM imports | 430 B bridge |

**The shape that works: request ids and a pump.** Blood sends a request and gets an id. Later the app asks "anything new?" and gets typed events. The alternatives failed:

- **Suspending calls:** the browser can pause a Blood call, but two overlapping ones corrupted memory in all three engines.
- **Callbacks:** `blood check` refuses a service call inside a stored function value.

**No WASM imports.** `blood-web` and Blood's own `ui.web` refuse modules that have any. So messages must cross as bytes. Only WebSocket has been tested that way; IndexedDB and workers used imports behind the same Blood services.

**Each IndexedDB call is one transaction.** The browser closes a transaction when control returns to it. A second request after that failed with `TransactionInactiveError`.

**The linker wrapper can be Blood.** The 16 MiB stack needs a wrapper around `wasm-ld`. A 17-line Blood program does it, so no shell script is needed.

**Known holes:** no backpressure signal yet, no error for "another tab upgraded the database", and a blocked database open can report failure and then success.

## WebSocket, piece by piece

| Piece | State |
| --- | --- |
| Client in a native program | **Exists.** `ws_client.blood` in the published `http` 0.0.26. Audit 06 missed it |
| Client in a browser | **Missing** as a package. We have it working. `bones-games-engine` has one inside its engine |
| Server side of a connection | **Missing** from `http` ([#7673](https://github.com/anomalyco/blood/issues/7673), open). `hyper-blood` and `blood-realtime` each have one |

[blood-realtime](https://github.com/kevinkliimask/blood-realtime) (MIT, 56 commits) already has ordered replay after a drop, a snapshot when the gap is too old, permission checks and presence. Its core passes `blood check` and 32 of 32 tests on 0.0.26 **[measured]**. It has no seats, no per-player view and no Blood browser client, and it keeps history in memory only.

## Card images

Scryfall's `cards.scryfall.io` answers with `access-control-allow-origin: *`, checked for one card in two sizes, so card images can be GPU textures. Phase recorded a trap in `client/vite.config.ts:588-601`: if one part of a page loads an image without `crossorigin` and another with it, the cached copy can fail. So every card image uses `crossorigin="anonymous"`, and mana symbols and card backs come from our own server.

## Not verified

- Real Safari, phones, `wss://`, storage limits, private windows, service workers.
- ThreeBlood in Firefox, and GPU time.
- Whether the maintainers of ThreeBlood, `blood-web` or `bloodstream` take outside patches. ThreeBlood's pull requests are all from its author's account. `blood-web` has several open ones from others.
