# Audit 02: the client

Source: `phase-rs/phase` at commit `2111541` (client version 0.153.0). Audited 2026-12-28 by reading the code. Nothing was built, installed or run.

Scope: `client/`, `crates/engine-wasm`, `crates/draft-wasm`, `packaging/flatpak`, `scripts/build-wasm.sh`, `scripts/browser-*.mjs`, and the client side of accounts, sync and multiplayer. Rules core, servers and Blood itself are covered in other files.

How to read the numbers:

- Paths are relative to the phase repo. `src/` means `client/src/`.
- Line counts include comments and blank lines. This code base has very long comments, so real code is smaller.
- "Files" for a dependency means production files with an import statement for it, tests excluded, type-only imports included.
- **[inferred]** marks a conclusion I drew from the code. **[upstream]** marks a number I took from a comment in the source and did not measure.

## Summary

1. The client is 330,366 lines of production TypeScript in 1,091 files. It has 564,610 more lines of unit tests and 53,709 of browser tests. It is an application the size of a large product, not a thin UI.
2. The UI is DOM. Every card, prompt, menu and arrow is HTML or SVG. WebGL (three.js) only draws optional effects on top, and the "minimal" quality tier turns it off.
3. The engine runs in a Web Worker. State crosses the boundary as JSON: whole state, every action, no diffs locally. There is no SharedArrayBuffer.
4. The engine already describes each decision in a generic form (13 response shapes). The client uses it only in part and hand-writes UI for nearly all of the 153 prompt types. A port that renders the generic form needs far less UI. This is the biggest saving available.
5. Supabase does one job: optional cloud backup of decks and preferences. Two tables, one function, one realtime channel, two OAuth providers. It is easy to replace.
6. The desktop app is a thin shell that loads the website. Its real extra is downloading and running a native `phase-server`.

## 1. Size

| Category | Files | Lines | Bytes |
|---|---:|---:|---:|
| Production `.ts` in `src/` | 624 | 189,087 | 7,962,670 |
| Production `.tsx` in `src/` | 467 | 141,279 | 5,995,761 |
| **Production total** | **1,091** | **330,366** | **13,958,431** |
| Unit and integration tests, fixtures, helpers (`.ts`, `.tsx`) | 1,258 | 564,610 | 24,315,359 |
| Browser tests (`client/e2e`, `.ts`) | 92 | 53,709 | 3,076,834 |
| Storybook stories and config | 19 | 1,318 | 50,233 |
| Generated TypeScript in git | 3 | 2,144 | 118,682 |
| Locale JSON | 81 | 64,067 | 3,135,646 |
| CSS | 6 | 4,743 | 188,644 |
| Tauri Rust (`client/src-tauri`) | 15 | 9,479 | 346,361 |
| `crates/engine-wasm/src` (one file, includes 267 tests) | 1 | 21,594 | |
| `crates/draft-wasm/src` (4 files) | 4 | 19,340 | |

Notes:

- Test code is 1.9 times production code, counting browser tests.
- The three generated files are `src/adapter/generated/interaction/index.ts` (made by the `interaction-bindings` binary in the engine crate) and the two wasm-bindgen `.d.ts` files in `src/wasm/`. The `.js` and `.wasm` output and `src/generated/protocol-versions.ts` are git-ignored, so they are not counted.
- Most engine types are **not** generated. `src/adapter/types.ts` is 7,861 lines of hand-written mirrors of Rust types. Tests keep them in step with the Rust enums. In a single-language project this file disappears.
- Locales: 9 languages (de, en, es, fr, it, ja, pl, pt, zh), 9 files each, 5,793 strings each. No Arabic or Hebrew, so no right-to-left layout.
- `public/` holds 43.9 MB of audio, 5.7 MB of battlefield art and 5.4 MB of icons. Card art is not in the repo.

### Counts

| Thing | Count | How counted |
|---|---:|---|
| React components | about 1,037 | regex for top-level capitalised functions in `.tsx` |
| Routes | 15 | `src/App.tsx` |
| Page components | 15 | `src/pages/*.tsx` |
| Files in `src/hooks/` | 106 | |
| Exported `use…` functions, whole client | 232 | |
| Store files that create a Zustand store | 23 | `src/stores/` (28 files, 24,773 lines) |

### Where the lines are

| Directory | Files | Lines | Content |
|---|---:|---:|---|
| `adapter/` | 26 | 46,442 | Engine transports, wire types |
| `services/` | 127 | 32,837 | Storage, card art, decks, sockets, LLM, telemetry |
| `stores/` | 28 | 24,773 | App state |
| `components/animation/` | 73 | 22,296 | Animation layers, WebGL effects |
| `components/draft/` | 56 | 20,372 | Draft UI |
| `components/modal/` | 86 | 19,721 | Prompts and dialogs |
| `components/board/` | 57 | 15,630 | Battlefield |
| `pages/` | 17 | 15,043 | Screens |
| `hooks/` | 106 | 14,131 | Shared behaviour |
| `animation/` | 67 | 11,192 | Event-to-animation logic |

### Largest production files

| Lines | File |
|---:|---|
| 9,320 | `src/adapter/p2p-adapter.ts` |
| 7,861 | `src/adapter/types.ts` |
| 7,443 | `src/adapter/p2p-draft-host.ts` |
| 7,066 | `src/stores/multiplayerDraftStore.ts` |
| 5,834 | `src/pages/GamePage.tsx` |
| 5,434 | `src/adapter/ws-adapter.ts` |
| 4,794 | `src/stores/multiplayerStore.ts` |
| 4,337 | `src/components/modal/CardChoiceModal.tsx` |
| 3,644 | `src/adapter/server-draft-adapter.ts` |
| 3,394 | `src/adapter/draft-adapter.ts` |

Multiplayer and draft own most of this list. A single-player client avoids seven of these ten files.

## 2. Architecture

### Routes

| Path | Screen | Purpose |
|---|---|---|
| `/` | `MenuPage` | Home dashboard; warms up the card database |
| `/setup` | `GameSetupPage` | Choose format, deck and AI opponents |
| `/multiplayer` | `MultiplayerPage` | Lobby: host, join, server list |
| `/my-decks` | `MyDecksPage` | Deck library with folders |
| `/deck-builder` | `DeckBuilderPage` | Card search and deck editing |
| `/coverage` | `CoveragePage` | Which cards the engine supports |
| `/draft` | `DraftLandingPage` | Choose a draft type |
| `/draft/quick` | `DraftPage` | Draft against bots |
| `/draft-pod` | `DraftPodPage` | Multiplayer draft pod |
| `/draft-spectator` | `DraftSpectatorPage` | Watch a draft |
| `/tournament` | `TournamentLandingPage` | List, create or join tournaments |
| `/tournament/:code` | `TournamentPage` | One tournament |
| `/game/:id` | `GamePage` | The game. All modes: `ai`, `native-ai`, `online`, `local`, `p2p-host`, `p2p-join`, `draft-match`, `spectate` |
| `/replay` | `ReplayPage` | Step through a recorded game |
| `/open-desktop` | `OpenDesktopPage` | Hand a link to the desktop app |

Twelve routes share one shell (`AppShell`). The game and the replay are full screen. All pages but the menu are lazy-loaded.

### State management

- Zustand stores hold everything. Five persist to localStorage: preferences, multiplayer, cloud sync, connectivity, LLM.
- React context is used little (15 `createContext` calls).
- The game store holds a full copy of the engine state plus the legal actions. Components select from it. No component computes rules.
- Non-React code (dispatcher, AI controller, animation director) reads and writes the stores directly.
- What a port needs: a store with selector subscriptions, shallow comparison, use outside the component tree, and persistence with version migration.

### The engine adapter

`EngineAdapter` in `src/adapter/types.ts:7212` is the seam between UI and engine. It has 26 methods, 18 of them optional. The core is small:

| Method | Purpose |
|---|---|
| `initialize`, `initializeGame` | Start the engine, start a game |
| `submitAction(action, actor)` | Apply one `GameAction` |
| `submitInteraction(submission, actor)` | Answer the generic form of a decision |
| `getSnapshot()` | State and legal actions as one consistent pair |
| `getAiActionProposal`, `submitAiActionProposal` | AI move, bound to a one-time token |
| `restoreState`, `exportPersistenceState`, `undoToCheckpoint` | Save, load, undo |
| `dispose` | Clean up |

| Adapter | File | Transport |
|---|---|---|
| `WasmAdapter` | `wasm-adapter.ts` | Web Worker. Falls back to the main thread if the worker cannot start |
| `WebSocketAdapter` | `ws-adapter.ts` | `phase-server` over WebSocket; also the native engine, through a Tauri IPC bridge that acts as a socket |
| `P2PHostAdapter`, `P2PGuestAdapter` | `p2p-adapter.ts` | WebRTC. The host runs the WASM engine; guests get filtered state |
| Replay | `replay-adapter.ts` | Reads a recorded game |
| Draft adapters | five files | The same transports for drafting |

There is no direct Tauri IPC adapter for the engine. The desktop app talks to a local `phase-server` process with the same protocol as online play.

### Crossing the WASM boundary

| Question | Answer |
|---|---|
| Exports | `engine-wasm` 106 functions plus a codec handle class; `draft-wasm` 64 |
| Rust to JS | `serde_json` to a string, then `JSON.parse` (`to_js`, `engine-wasm/src/lib.rs:808`). About 90 mentions |
| JS to Rust, engine | `serde_wasm_bindgen::from_value`, 68 places |
| JS to Rust, draft | JSON strings. `draft-wasm` declares `serde-wasm-bindgen` but never uses it |
| Card database | Raw bytes passed as `Vec<u8>` |
| Worker to main thread | `postMessage` with structured clone. Request and response with an id, 74 request types |

What one action costs in a local game (`mutateLocal` in `engine-worker.ts`, `runLocalMutationInline` in `types.ts:6123`):

1. Main thread posts one message to the worker.
2. The worker may first capture an undo checkpoint: the whole state as a JSON string.
3. `submit_action` returns the events as JSON.
4. The worker reads the **full** state and the **full** legal actions, each as JSON.
5. Everything is cloned to the main thread in one reply.

So the full state is sent after every action, including each priority pass and each AI move. The store then replaces its copy.

Measured size, from saved states in `client/e2e/`:

| File | Objects | JSON | gzip |
|---|---:|---:|---:|
| `casualty.state.json` | 4 | 41.7 kB | 5.3 kB |
| `bargain.state.json` | 4 | 72.0 kB | 6.2 kB |
| `resolution-Delegated.state.json` | 20 | 149.4 kB | 12.4 kB |
| `auraCopyChoiceControl.state.json` | 183 | 376.5 kB | 12.6 kB |

- An object averages about 2 kB. A 100-card Commander game with four players has 400 or more objects, so expect roughly 0.8 MB or more per snapshot **[inferred]**. A comment in `src/network/wireEnvelope.ts` says a full viewer state is "multiple MB" **[upstream]**.
- These files are save states. They include fields the viewer snapshot may leave out. In `bargain.state.json`, 47.5 kB of 72 kB is one field, `resolved_rules_journal`.
- Over the network the state is gzipped. A separate binary codec (`crates/state-codec`) sends full or delta frames from the server. The local worker path does not use it.

If UI and engine are both Blood compiled to WASM, the UI could read engine state in place. That removes JSON, the clone and `types.ts`. It only works if both run in the same thread or share memory. See trap 4.

### Workers

| Worker | File | Job |
|---|---|---|
| Engine | `adapter/engine-worker.ts` | One WASM instance, owns the game |
| AI pool | `adapter/ai-worker-pool.ts` | 2 to 4 more engine instances. Only for the `VeryHard` difficulty, at a priority decision. Each gets the whole state as JSON |
| Save | `services/gamePersistenceWorker.ts` | Parses the save and writes it to IndexedDB |

Memory shapes this design. The source says one loaded engine is about 90 MB and compiling the module is a 40 MB step **[upstream]**. A test enforces one engine per tab, because a second one crashed iOS Safari. Phones never get the AI pool.

`scripts/build-wasm.sh` also checks that the engine has a 16 MiB stack. The default 1 MiB overflows in deep loops. Blood's WASM target must allow a custom stack size.

### From events to animation

1. `submitAction` returns a list of `GameEvent` (102 kinds).
2. `src/animation/eventNormalizer.ts` (1,611 lines) turns them into steps. It drops 38 kinds with no visual, groups simultaneous damage, pairs draws with moves, and collapses long runs.
3. `src/animation/director.ts` owns the only clock. It plays steps in order, scaled by the speed setting and by stack depth.
4. `AnimationOverlay.tsx` draws each step from per-event code in `src/animation/choreography/`.
5. **The new state is shown only after the steps finish.** The board stays on the old state while animations run over it.
6. Dice, the turn banner and regeneration rings skip the queue.

The logic in steps 2 and 3 is mostly data in, data out. It ports well. Step 4 does not: it finds start and end points by measuring DOM elements.

## 3. Rendering

### What is used

| Technique | Where | Needed to play? |
|---|---|---|
| HTML and CSS | Everything: board, hand, stack, prompts, menus | Yes |
| SVG | Arrows (`src/arrows/`), mana symbols, icons | Yes |
| CSS transforms, framer-motion | Tap, hover, fan, drag, flights in the "classic" style | Partly |
| WebGL (three.js) | Card effects overlay, arena background, dice, coins. 5 places create a renderer | No |
| Canvas 2D | Particles, shatter effect, captured card pictures. About 10 files | No |
| WebGPU, OffscreenCanvas | Not used | |

The "minimal" quality tier creates no card-effects canvas or renderer (`src/animation/types.ts:13`). The "classic" style plays the same events with DOM animation. So the source itself proves the game works without WebGL.

### What each surface needs

| Surface | What it does | What the renderer must provide |
|---|---|---|
| Battlefield | Rows of cards that shrink to fit (`boardSizing.ts`, a line-breaking optimiser), grouped tokens, attachments, tapped cards rotated, badges, P/T boxes | Rotation, nested scale, z-order, scroll when full, live size measurement |
| Hand | Overlapping fan, hover lift, reorder by drag, play by dragging up, opens as a drawer on phones | Hit testing on rotated overlapping cards, pointer capture, spring motion |
| Stack | Staggered pile with text, target callouts, collapse, scroll | Text wrap, scroll, layering |
| Arrows | Quadratic curves from card to card or player. A mask fades lines over names and P/T boxes. They follow moving cards | Paths, masks, the position of any element on any frame |
| Drag and drop | Pointer events and framer-motion drag, not the HTML5 drag API. Cancels on second finger, hidden tab, undo or prompt change | Raw pointer events, capture, cancel events |
| Card art | `<img>` from Scryfall's servers. Two widths, 146 and 488 px, chosen by `srcset`. Fallback tile with text if art fails | Image decode and cache, smooth downscaling of rotated images |
| Zoom and preview | Hover on desktop, hold on touch (400 ms), sideways scrub across the hand | Hover without focus, long press, scrollable text beside the image |

### What decides DOM or canvas

| Need | Measured |
|---|---|
| Text | 5,793 strings in 9 languages, including Japanese and Chinese. Truncation or line clamp in 97 files |
| Scrolling | Scroll containers in 72 files, sticky headers in 35 |
| Text input | 177 `<input>`, `<select>` and `<textarea>` elements: search, deck import, chat, settings |
| Accessibility | 972 `aria-*` attributes in 255 files, 293 roles, 144 live regions or status roles, focus handling in 49 files |
| Layout | 6,542 `className` uses. Container queries in 13 files, safe-area insets in 34 |
| Visual effects | Backdrop blur in 102 files, drop shadows in 19, 3D transforms in 28 |
| Measurement | `getBoundingClientRect` in 110 files, `querySelector` in 105, `ResizeObserver` in 53 |

**Conclusion: render to DOM.** Add an SVG layer for arrows and, later, a separate WebGL or WebGPU canvas for effects.

- A canvas renderer would have to rebuild text shaping, CJK fonts, input methods, text selection, scrolling, focus and a screen-reader tree. That is a bigger project than this client.
- Only the battlefield and hand would gain from canvas. They hold at most a few hundred cards, and DOM already handles that here.
- Canvas would remove one real pain: this client measures the DOM constantly to find where cards are. A port that computes card positions itself, and uses the DOM only to draw them, gets that benefit without leaving DOM **[inferred]**.
- Card images load from Scryfall without CORS headers in some cases (`vite.config.ts`, note on issues #4822 and #4855). WebGL and WebGPU need CORS to read an image. DOM does not.

## 4. Browser features used

Production files only, comments excluded.

| Feature | Used | Files | Main paths and purpose |
|---|---|---:|---|
| Web Workers | Yes | 2 | `adapter/engine-worker-client.ts`, `services/gamePersistence.ts` |
| SharedArrayBuffer, Atomics | No | 0 | |
| WebAssembly | Yes | 5 | Loaded through `@wasm/engine` and `@wasm/draft` |
| IndexedDB | Yes | 15 | Saves, drafts, P2P sessions, audio cache, sleeves, card art records |
| localStorage | Yes | 27 | Decks, preferences, feeds (`constants/storage.ts`) |
| sessionStorage | Yes | 13 | Session tokens, update markers |
| Cache API | Yes | 1 | `services/visualPacks/browser/scryfallBackend.ts`: offline card art |
| Service worker, PWA | Yes | 4 | `src/pwa/`; caching rules in `vite.config.ts` |
| WebRTC data channels | Yes | 5 | `src/network/` |
| WebSocket | Yes | 12 | `adapter/ws-adapter.ts`, `services/openPhaseSocket.ts`, `services/brokerClient.ts` |
| Fetch | Yes | 36 | Card data, Scryfall, feeds, LLM providers, telemetry |
| Streams | Yes | 3 | `services/scryfall.ts`, `services/llm/llmClient.ts` |
| CompressionStream (gzip) | Yes | 3 | `network/wireEnvelope.ts` |
| Web Audio | Yes | 1 | `audio/AudioManager.ts`: decode, gain, oscillators |
| Audio element | Yes | 1 | `audio/AudioManager.ts`: music with crossfade |
| WebGL | Yes | 5 | `components/animation/cardVfx/`, `dice3d/`, `components/board/arenaBackgroundScene.ts` |
| Canvas 2D | Yes | 10 | Particles, shatter, picture capture |
| Web Animations API | Yes | 15 | `components/hud/`, `animation/choreography/` |
| `requestAnimationFrame` | Yes | 68 | |
| Pointer events | Yes | 66 | Drag, hover, press |
| Pointer capture | Yes | 8 | |
| Touch events | Yes | 9 | `components/hand/PlayerHand.tsx` and others |
| Keyboard events | Yes | 97 | `hooks/useKeyboardShortcuts.ts` |
| Resize, mutation observers | Yes | 53, 31 | Layout, live positions |
| `matchMedia`, `visualViewport` | Yes | 14, 7 | Phone layout, reduced motion |
| Page visibility | Yes | 50 | Skips animation in hidden tabs |
| Online and offline events | Yes | 23 | `stores/connectivityStore.ts` |
| Fullscreen | Yes | 1 | `components/chrome/FullscreenButton.tsx` |
| Clipboard | Yes | 2 | `services/copyText.ts`, `components/lobby/LanServers.tsx` |
| Notifications | Yes | 1 | `providers/GameProvider.tsx`: tells a host that an opponent joined, in a hidden tab |
| Web Locks | Yes | 1 | `services/customSleeves.ts` |
| Web Crypto | Yes | 29 | Random ids, digests |
| File input, Blob, downloads | Yes | 17 | Deck import, exports, backup |
| File System Access | Yes | 1 | `services/fileDownload.ts` |
| `createImageBitmap` | Yes | 1 | `services/customSleeves.ts` |
| Intl | Yes | 4 | Number and list formats |
| OAuth redirect | Yes | 1 | `services/cloudSync/supabaseProvider.ts` |
| Wake lock, gamepad, vibration, share | No | 0 | |
| BroadcastChannel, SharedWorker | No | 0 | |
| Speech, media session, storage quota | No | 0 | |

## 5. Dependencies

This is the "what must exist in Blood" list. "Weight" is my judgement of how much the client depends on it **[inferred]**: core, important, small, or dev only. Versions are the locked ones where I looked them up.

### npm: runtime

| Role | Package | Files | Weight | Used for here |
|---|---|---:|---|---|
| Framework | `react` 19.2.6 | 444 | Core | All UI |
| Framework | `react-dom` | 51 | Core | Mounting; 45 files use portals for overlays |
| Framework | `react-router` 7.18.2 | 32 | Important | 15 routes, search params, navigation. No loaders or server features |
| State | `zustand` 5.0.13 | 34 | Core | All stores; `persist` in 5, `subscribeWithSelector` in 2 |
| Styling | `tailwindcss` 4.3.0 | 1 import, 6,542 `className` uses | Core | Nearly all styling |
| Styling | `@tailwindcss/vite` | build config | Core | Tailwind compiler step |
| Animation | `framer-motion` 12.38.0 | 127 | Core | `motion` elements (98 files), exit animation (50), reduced motion (38), drag controls (6), reorder lists (5), layout animation |
| Animation, 3D | `three` 0.184.0 | 20 | Optional | WebGL card effects, dice, coins, backgrounds. About 8,500 lines depend on it |
| i18n | `i18next` 26.2.0 | 83 | Core | String lookup, interpolation, plurals (686 plural keys) |
| i18n | `react-i18next` | 349 | Core | `useTranslation` hook, a few rich-text strings |
| Fonts | `@fontsource-variable/newsreader` | 1 | Small | Display serif font |
| Fonts | `@fontsource-variable/jetbrains-mono` | 1 | Small | Codes and numbers |
| Fonts | `mana-font` | 1 | Important | Mana, loyalty and counter glyphs. An icon font with CSS classes |
| Networking | `peerjs` 1.5.5 | 1 | Important | WebRTC and signalling. Isolated behind `network/transport.ts` |
| Storage | `idb-keyval` 6.2.2 | 12 | Important | Simple IndexedDB key-value storage |
| Storage | `idb` 8.0.3 | 2 | Small | IndexedDB with indexes: card art packs, sleeves |
| Compression | `fflate` 0.8.3 | 4 | Small | Zip for debug exports, gunzip of Scryfall bulk data |
| Auth, sync | `@supabase/supabase-js` 2.106.2 | 2 | Small | Cloud backup. To be dropped, see section 6 |
| Desktop | `@tauri-apps/api` | 12 | Small | `invoke`, events, channels, window |
| Desktop | `@tauri-apps/plugin-opener` | 2 | Small | Open links in the system browser |
| Desktop | `@tauri-apps/plugin-process` | 2 | Small | Exit and restart |
| Desktop | `@tauri-apps/plugin-updater` | 1 | Small | Self-update |
| Build | `vite-plugin-wasm` | build config | Dev only | WASM imports |

### npm: development

"Test files" is the number of test, story or end-to-end files that import it.

| Role | Package | Test files | Used for here |
|---|---|---:|---|
| Language | `typescript` 5.7.3 | 4 | Type check. Tests also use its parser to compare unions with Rust enums |
| Build | `vite` 6.4.5 | 6 | Dev server and bundler. Config is 671 lines with 6 custom plugins |
| Build | `@vitejs/plugin-react` | config | JSX and fast refresh |
| Build | `vite-plugin-pwa` | 2 | Service worker and 14 caching rules |
| Build | `workbox-window` | 0 | No direct import. Needed by the PWA plugin **[inferred]** |
| Build | `vite-plugin-compression2` | config | Brotli output |
| Deploy | `wrangler` | 0 | Cloudflare CLI. No import in the client |
| Desktop | `@tauri-apps/cli` | 0 | Runs and builds the desktop app (`tauri:dev`, `tauri:build` scripts) |
| Testing | `vitest` 5.0.5 | 1,233 | Unit test runner |
| Testing | `@vitest/coverage-v8` | config | Coverage; threshold is only 10% |
| Testing | `@testing-library/react` | 738 | Component tests |
| Testing | `@testing-library/user-event` | 108 | Simulated input |
| Testing | `@testing-library/jest-dom` | 1 | DOM assertions |
| Testing | `happy-dom` | config | Default fake DOM |
| Testing | `jsdom` | 7 by annotation | Second fake DOM for a few tests |
| Testing | `fake-indexeddb` | 67 | IndexedDB in tests |
| Testing | `fishery` | 2 | Test data factories |
| Testing | `@playwright/test` 1.64.1 | 92 | Browser tests |
| Docs | `storybook`, `@storybook/react-vite` 10.6.2 | 5, 16 | Component catalogue |
| Docs | `@storybook/addon-docs`, `@storybook/addon-a11y` | config | Prop tables, accessibility checks |
| Lint | `eslint`, `@eslint/js`, `typescript-eslint` | config | Recommended rule sets |
| Lint | `eslint-plugin-react-hooks` | config | Hook rules |
| Lint | `eslint-plugin-react-refresh`, `eslint-plugin-storybook`, `globals` | config | Minor |
| i18n | `i18next-parser` | config | Extracts strings. No script runs it |
| Types | `@types/node`, `@types/react`, `@types/react-dom`, `@types/three` | | Type definitions |

The lock file has roughly 1,800 package entries.

### Rust: `crates/engine-wasm`

All code is in one file, so "uses" counts references in it, tests included.

| Crate | Uses | Role |
|---|---:|---|
| `phase-engine` (as `engine`) | 674 | The rules engine |
| `phase-ai` | 18 | AI player |
| `phase-llm` | 48 | Optional LLM opponents |
| `seat-reducer` | 5 | Lobby seat changes for P2P |
| `state-codec` | 21 | Binary full and delta frames |
| `wasm-bindgen` | 112 | JS bindings |
| `js-sys` | 2 | `JSON.parse` from Rust |
| `serde` | 31 | Derives |
| `serde_json` | 418 | JSON both ways, mostly in tests |
| `serde-wasm-bindgen` | 69 | JS values to Rust |
| `rand`, `rand_chacha` | 15, 1 | Seeded randomness. Replays need the same sequence |
| `getrandom` | 0 | No direct use; enables the browser random source |
| `console_error_panic_hook` | 1 | Readable panics |
| `flate2` (dev) | 5 | Reads gzipped test data |

### Rust: `crates/draft-wasm`

| Crate | Files | Uses | Role |
|---|---:|---:|---|
| `draft-core` | 4 | 131 | Draft rules |
| `phase-engine` | 3 | 75 | Card data |
| `phase-ai` | 3 | 14 | Deck and pick evaluation |
| `phase-llm` | 1 | 50 | LLM drafters |
| `wasm-bindgen`, `js-sys` | 2, 1 | 66, 1 | JS bindings |
| `serde`, `serde_json` | 3, 3 | 34, 270 | JSON |
| `rand`, `rand_chacha` | 2, 2 | 15, 2 | Seeded randomness |
| `getrandom`, `console_error_panic_hook` | 0, 1 | 0, 1 | As above |
| `serde-wasm-bindgen` | 0 | 0 | Declared, not used |

### Rust: `client/src-tauri`

| Role | Crate | Files | Used for |
|---|---|---:|---|
| Shell | `tauri` 2 (and `tauri-build`) | 9 | Window, IPC, events |
| Shell | `tauri-plugin-opener` | 1 | External links |
| Shell | `tauri-plugin-dialog` | 2 | Consent dialog before joining a LAN server |
| Shell | `tauri-plugin-process` | 1 | Restart, exit |
| Shell | `tauri-plugin-single-instance` | 1 | One running copy; passes links on |
| Shell | `tauri-plugin-deep-link` | 2 | `phase://` links |
| Update | `tauri-plugin-updater` | 1 | App self-update |
| Update | `minisign-verify` | 1 | Checks the signature of downloaded servers |
| Update | `sha2`, `semver` | 2, 2 | Hashes, version comparison |
| Network | `reqwest` (rustls, brotli) | 1 | Downloads the native server |
| Network | `tokio`, `futures-util` | 3, 2 | Async runtime |
| Network | `tokio-tungstenite` | 2 | WebSocket to the local or LAN server |
| Network | `mdns-sd`, `if-addrs` | 1, 1 | Finds LAN servers |
| Data | `serde`, `serde_json` | 9, 8 | IPC payloads |
| Data | `time` | not counted | Timestamps. My count could not tell it from `std::time` |

### The short list for Blood

| Must exist for a first playable client | Can come later |
|---|---|
| Component UI library with DOM output, keyed lists, portals, refs | Client-side router |
| Selector-based stores | Exit, layout and reorder animation |
| CSS: scoped styles, or Tailwind-style utility output | i18n with plurals |
| DOM and pointer event bindings, element measurement | IndexedDB, service worker |
| SVG elements | WebSocket, WebRTC, gzip streams |
| Springs, tweens, drag | WebGL or WebGPU scene library |
| Web Workers with typed messages, or threads | Web Audio |
| JSON, seeded random numbers, fetch | Desktop shell |
| Component test runner with a fake DOM, and a browser test driver | Component catalogue |

## 6. Supabase

Everything is in `supabase/schema.sql`, `src/services/cloudSync/` (876 lines) and `src/stores/cloudSyncStore.ts` (852 lines).

| Area | What is used |
|---|---|
| Purpose | Backup and sync of one user's decks and preferences between devices. Nothing else |
| Auth providers | Discord and Google, by redirect. No passwords, no email login |
| Session | Stored in localStorage by the SDK. Token refresh is started and stopped by the app |
| Tables read | `user_backups`: `payload`, `revision`, `updated_at` |
| Tables written | None directly. All writes go through the `upsert_backup` function |
| Function | `upsert_backup(payload, expected_revision)`: compare-and-set. A stale revision raises error `P0001`, shown as a conflict |
| Realtime | One channel on `user_backup_revisions`, a small table with only the revision, so the payload is never broadcast |
| Storage buckets | Not used |
| Edge functions | Not used |
| Row-level security | One policy per table: `auth.uid() = user_id`. The public key ships in the bundle, so this is the only protection |

The payload is one JSON document (`PhaseBackupV1` in `src/services/backup.ts`): preferences, decks, deck metadata, folders, active deck and feed subscriptions. Game saves, custom sleeve images and LLM API keys are kept on the device on purpose.

Multiplayer, lobbies, tournaments and telemetry do not use Supabase. Identity there is a session token from the server or broker.

Without Supabase settings the feature is off and file export is the only backup. So the client already works without it.

What a replacement needs:

1. Sign-in with Discord and Google (server-side code flow), and a session cookie or token.
2. `GET /backup`, `GET /backup/meta`, and `PUT /backup` with an expected revision that answers 409 on conflict.
3. A push signal with the new revision: one WebSocket or server-sent event. Checking when the tab becomes visible would also do **[inferred]**.
4. Storage: one row per user.

`CloudSyncProvider` in `src/services/cloudSync/types.ts` is already an interface, so the design carries over. The hard part is the conflict and merge logic in the store, not the backend.

## 7. Desktop and mobile

### What the shell is

The app bundles only a small start page (`client/bootstrap/`, 97 lines of TypeScript). That page sends the webview to `https://phase-rs.dev` or the preview site. The game itself is the website. Desktop needs a network connection until the site has loaded once.

### What Tauri adds

| Feature | File | Notes |
|---|---|---|
| Native engine | `native_engine.rs` (4,151 lines) | Downloads `phase-server`, checks signature and hash, refuses downgrades, starts it on a local port, watches its health |
| Bridge | `native_bridge.rs` (1,390) | WebSocket client in Rust, exposed to the page over IPC. Splits large frames at 1 MiB |
| LAN play | `lan.rs` (388) | Hosts a server for the local network, finds others with mDNS |
| Self-update | `update_authority.rs`, updater plugin | Signed updates. Disabled inside Flatpak |
| Deep links | `deep_link.rs` (389) | `phase://open?…`, limited to known sites |
| Linux audio checks | `audio_probe.rs`, `media_stack.rs` | Work around WebKitGTK freezing or staying silent |
| Storage migration | `migration.rs` | Moves data from older app versions; stores the release channel |
| Downloads | `lib.rs` | Reports where an exported file went |

There are 24 IPC commands on desktop and 14 on mobile. Permissions are split by local page, remote page and platform (`capabilities/`).

### Platforms

| Platform | State |
|---|---|
| macOS arm64, Windows x86_64, Linux x86_64 and arm64 | Listed in `packaging/desktop-platforms.txt` |
| Android | Same webview shell. Native engine commands are stubs (`mobile_compat.rs`), so it plays with WASM. CI builds a debug APK. `MainActivity.kt` only enables edge-to-edge drawing |
| iOS | No project in the repo. iOS users get the website |
| Flatpak | Repackages the released binary on the GNOME 50 runtime. X11 only, because Tauri crashes on the Wayland backend |

For Blood this means the desktop shell can wait. If Blood compiles to native, the engine can be linked in and most of `native_engine.rs` is not needed. A webview binding is still required, unless desktop stays a website.

## 8. Tests and quality tools

| Tool | Size | Notes |
|---|---|---|
| Vitest | 1,216 test files, about 18,000 `it` or `test` calls (by regex) | Fake DOM. English strings only |
| Integration tests | 49 files | Separate config. Many use the real WASM engine |
| Playwright | 82 specs, 783 `test(` calls | CI comments say about 2,100 tests and 210 minutes, split over 8 runners **[upstream]** |
| Storybook | 14 story files | Small. Card art and engine hooks are replaced with doubles |
| Visual tests | No image comparison | No `toHaveScreenshot`. 66 of the 82 specs check element geometry, and 26 read pixels |
| Lint | 43-line ESLint config | Recommended sets plus hook rules. 22 exceptions for hook dependencies |

### Worth keeping

| Practice | Where | Why |
|---|---|---|
| Boundary guardrail tests | `src/adapter/__tests__/boundary-guardrails.test.ts` | Adapters may not import stores. One engine per tab. TypeScript unions must match Rust enums (free in one language) |
| Locale parity tests | `src/i18n/__tests__/` | Every language has the same keys |
| Translate only what the client wrote | `src/i18n/README.md` | Card text comes from the engine and card data, never from the translation files |
| Fail loudly on unknown prompts | `src/game/waitingForRegistry.ts`, `UnhandledWaitingForModal.tsx` | A new engine prompt shows a diagnostic instead of hanging |
| Geometry tests | `client/e2e/` | Check that cards do not overlap and buttons can be reached. Less brittle than screenshots |
| Test tiers by changed path | `scripts/browser-gate.mjs` | None, smoke or full browser suite for each change |
| Sharding by measured time | `scripts/browser-shards.mjs` | Keeps the slow suite usable |
| Real saved states as fixtures | `client/e2e/*.state.json` | Useful as test data for Blood Moon too |

## 9. Smallest playable slice

Goal: one person plays a real game against the AI, two players, fixed decks, desktop browser, English. No undo, saves, sound, animation or phone layout.

### Two ways to do prompts

The engine has 153 prompt types (`WaitingFor`). The client registers 152 of them as handled by its own UI. The engine also sends a `viewerInteraction` for the current decision, in a generic form with these answers: `choose`, `select`, `sequence`, `relations`, `assignAmounts`, `assignDamage`, `manaGroups`, `number`, `text`, `deckPartition`, `libraryTopArrangement`, `shortcut`, `shortcutReply`.

- `human_response_model` in `crates/engine/src/game/interaction.rs:202` maps every prompt to one of 22 internal models behind these forms. The match has no catch-all arm, so the Rust compiler forces new prompts to be covered. At run time the engine can still answer "unsupported". I did not check when.
- A slice built on this form needs about 13 generic widgets, not 40 or more dialogs. It would be plainer but nearly complete.
- Recommended for the slice. **Test it first**: play full AI games using only `submitInteraction`, without a UI.

### Components

| Component | Source to study | Source lines |
|---|---|---:|
| Start screen: two preset decks, difficulty | `pages/GameSetupPage.tsx` | 874 |
| Mulligan and opening hand | `MulliganPanel` in `pages/GamePage.tsx` | about 600 |
| Board layout for two players | `board/GameBoard.tsx`, `board/PlayerArea.tsx` | 1,351 |
| Rows that shrink to fit, token groups | `board/BattlefieldRow.tsx`, `board/GroupedPermanent.tsx` | 2,096 |
| Permanent: art, tap, counters, damage, P/T | `board/PermanentCard.tsx`, `board/PTBox.tsx` | 2,006 |
| Card image and text fallback | `card/CardImage.tsx`, `CardArtFallback.tsx`, `CardBackFallback.tsx` | 471 |
| Large preview on hover | `card/GameCardPreview.tsx`, `card/CardPreview.tsx` | 3,032 |
| Own hand, click to play | `hand/PlayerHand.tsx` | 2,182 |
| Opponent hand (backs) | `hand/OpponentHand.tsx` | 204 |
| Stack | `stack/StackDisplay.tsx`, `stack/StackEntry.tsx` | 2,930 |
| Life, mana pool, name | `hud/PlayerHud.tsx`, `OpponentHud.tsx`, `PlayerBar.tsx`, `controls/LifeTotal.tsx` | 2,467 |
| Phase bar and stops | `controls/PhaseStopBar.tsx` | 439 |
| Pass and confirm button | `board/ActionButton.tsx` | 1,069 |
| Target, attacker and blocker selection | `targeting/TargetingOverlay.tsx`, `arrows/` | 1,295 and 1,633 |
| Mana payment, X value | `mana/ManaPaymentUI.tsx`, `ManaSymbol.tsx`, `ChooseXValueUI.tsx` | 1,081 |
| Prompts: list, multi-select, order, number, amounts | `modal/` (10 files), `combat/DamageAssignmentModal.tsx` | 7,702 |
| Graveyard, exile, library and a viewer | `zone/` (4 files) | 990 |
| Game over | `GameOverScreen` in `pages/GamePage.tsx` | about 650 |

The 40 component files behind this slice total 29,315 lines. The supporting code (four stores, worker adapter, dispatcher, AI controller, view models) adds 17,382. A first version needs a small part of both, because most of those lines are multiplayer, phone layout, animation and edge cases **[inferred]**.

Non-UI parts of the slice:

1. An engine client with four calls: start, submit, snapshot, AI proposal.
2. A loop: if the AI must act, ask for its proposal and submit it; if only a pass is possible, pass.
3. A card art lookup from card id to Scryfall image URL.
4. A card data file for the two decks. The engine can already export a subset (`build_ai_card_subset`). The full file is about 80 MiB **[upstream]**.

Order to build: board from a saved state file (no engine), then live engine with buttons only, then hand and targeting, then combat, then preview and arrows.

## 10. Traps

Hardest first.

| # | Trap | Why it is hard | What to do |
|---|---|---|---|
| 1 | Animation that measures the DOM | Flights, arrows, veils and landings start and end at live element positions. 110 files call `getBoundingClientRect`. Much of the client's complexity is keeping this in step with React updates **[inferred]** | Make card positions data that the client computes. Do not port `components/animation/` as it is |
| 2 | 153 prompt types | Each has its own rules for what can be chosen and how it is shown. `CardChoiceModal.tsx` alone is 4,337 lines | Use the generic interaction form first. Add special UI only where it is poor |
| 3 | No framer-motion | 127 files depend on springs, exit animation, layout animation and drag. Exit animation needs elements to stay after they leave the tree, so it touches the core of the UI library | Decide early whether Blood's UI library owns removal timing |
| 4 | Threads and memory | The engine must not block the UI: AI moves may take seconds and time out only after 5 minutes. Sharing state needs SharedArrayBuffer, which needs cross-origin isolation headers. Those can block card images from another site **[inferred]** | Keep the worker. Use a compact binary format with deltas, not JSON |
| 5 | Dispatch and undo | `game/dispatch.ts` (2,611 lines) handles queues, stale answers, lost workers, undo and hidden tabs. These are real bugs that were found and fixed | Read it before writing the Blood version. Start with a strict one-at-a-time queue |
| 6 | Fitting the board | Card size depends on the count, the tilt of tapped cards, attachments, zoom levels and screen. It mixes maths (`boardSizing.ts`) with repeated DOM probing (`useFitSeatZoom.ts`) | Port `boardSizing.ts`. Replace the probing with computed layout |
| 7 | Touch | Tap, hold, scrub, drag and scroll share one surface. Phones have separate hand and preview components | Leave out of the first slice, but use pointer events from day one |
| 8 | P2P | 9,320 lines in one adapter, 56 message types, reconnection, versioning, hidden information. PeerJS uses a public signalling server (`0.peerjs.com`) | Do server multiplayer first. P2P is optional |
| 9 | Draft | 62,423 production lines in the 84 files with "draft" in their path | Treat as a second product |
| 10 | Tailwind | 6,542 class strings. Without a Tailwind-compatible compiler every style is rewritten | Decide the styling approach before writing components |
| 11 | Offline and updates | The service worker has 14 caching rules, and several carry notes about past failures | Start without a service worker |
| 12 | Test volume | 618,000 lines of tests encode behaviour nobody wrote down elsewhere. They cannot run against Blood | Reuse the saved states and the geometry checks. Read tests as a specification |
| 13 | Legal and hosting | Card art is linked from Scryfall. The site keeps a DMCA page. Audio and art files in `public/` need a licence check | Check before publishing anything. I did not review licences |

## What I could not determine

- WASM file sizes, load time, frame rate and real message sizes. That needs a build and a run.
- Whether the generic interaction form covers all 153 prompts in practice.
- How often a real game sends snapshots. The code shows one per action; I did not record a game.
- The exact share of multiplayer code. The directories mix it with the rest.
- Licences of the bundled audio, fonts and art.
