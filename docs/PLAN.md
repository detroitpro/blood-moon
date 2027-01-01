# Blood Moon: the plan

Second version, updated 2026-12-29, against phase `2111541` and Blood 0.0.30. A page for reading and review is in [plan.html](plan.html); this file is the one to work from. How fast the engine is, and how that changed, is in [performance.html](performance.html).

| Phase | State |
| --- | --- |
| 0 Risky parts | **Done.** All seven tests pass ([audit 08](audit/08-phase-0.md)) |
| 1 Engine | **Done.** 5,048 of 5,120 recorded games in one run gave the same board at every step, and nearly all of the others are phase's mistakes ([audit 09](audit/09-engine.md)) |
| 2 Play in the browser | **Done.** One person plays both seats |
| 3 Two players | **Done**, except spectators. Clocks, rematches, recovery codes ([audit 10](audit/10-server.md)) |
| 4 Tooling and release | **Done.** This repository is public, and the packages install from it ([RELEASE.md](RELEASE.md)) |
| 5 Wider | **Under way.** 34,180 of 36,409 card faces, and the table in 3D ([audit 11](audit/11-table-3d.md)) |

**New here?** Read this page, then [AGENTS.md](../AGENTS.md) for the working rules. If you are about to work, go to [Next steps](#next-steps).

## Goal

Port the rules engine of [phase-rs/phase](https://github.com/phase-rs/phase) to Blood, redesigned to suit the language, and build everything around it ourselves. **The engine is the only part of phase we port.** There is no computer opponent. The game is the test load. The product is what we learn, and **the packages Blood is missing**, built here and usable by anyone.

We succeed if two people can play a real game in the browser, on a Blood engine that agrees with phase's engine over thousands of recorded games, and at least three packages exist that other projects can install.

We are not trying to match phase. It is about 1.4 million lines of production code with drafts, tournaments, desktop apps and 36,000 card faces.

## The parts, in one paragraph each

- **phase** is a Magic rules engine in Rust with a React client. Its engine plays a game as a list of actions: you send an action, it changes the state and says who must decide what next.
- **Blood** is the language we write in. It compiles to native programs and to WebAssembly (WASM) for browsers. It is days old in public, changes almost daily, and its makers don't take outside pull requests.
- **blood-web** is our web framework. It does what React does: build the HTML and keep it up to date ([ADR 0002](adr/0002-web-framework.md)).
- **three.js** is a 3D library, not a web framework. **ThreeBlood** is a port of it to Blood. We tried it and built our own small renderer, `card_stage`, instead.
- **A host file** is the small piece of JavaScript a browser needs to start WASM and hand it browser features. Blood can't avoid it, so we keep it tiny.
- **A Web Worker** is a background thread of the page. Phase runs its engine in one, because its AI can take seconds. Ours runs inside the page: one answer takes about 0.01 ms ([Phase 0 test 5](audit/08-phase-0.md)).

```
Browser page                                  Server (two players)
  table UI (blood-web)                          the same engine, one task per game
  card positions, as plain data                 rooms: seats, replay
  HTML painter  |  3D painter, its own module   accounts, decks, SQLite
  engine, for games on one screen
        \______ packages/browser: WebSocket, IndexedDB, worker ______/
```

## Decisions

| # | Decision | Why |
| --- | --- | --- |
| 1 | **HTML table first. 3D is a second painter, not a rewrite** | Phase draws all its cards in HTML; three.js only adds optional effects. Card text, scrolling, languages and screen readers come almost free |
| 2 | **Card positions are data.** Blood code computes where each card is; a painter only draws | This is what makes 3D cheap to add. It also removes phase's worst client problem: 110 files that measure the page to find their cards |
| 3 | **3D with our own renderer**, `card_stage` | ThreeBlood failed one of its two tests ([audit 08](audit/08-phase-0.md#test-4-the-card-table-in-3d)). Ours plays the whole game with 250 cards at 60 frames a second ([audit 11](audit/11-table-3d.md)) |
| 4 | **Not the original three.js** | It works, but the whole scene would live in JavaScript |
| 5 | **We build `browser`:** WebSocket, Web Worker, IndexedDB | Nobody has published one. All three work in our tests |
| 6 | **`rooms` is our own code**, after a start with blood-realtime | blood-realtime can't go on from a position after a restart, and its messages end at 64 kB. What was left to use was 30 lines ([audit 10](audit/10-server.md)) |
| 7 | **We fix what blocks us** instead of waiting for a maintainer | See the next section |
| 8 | **Rules ask the player and re-run**, instead of storing what is left to do | It worked in a small test engine, with less code than phase's way ([ADR 0001](adr/0001-rules-engine-shape.md)) |
| 9 | **No computer opponent** | Eric's decision, 2026-12-29. A random mover stays as a test tool |
| 10 | **Performance is a feature**, of the games and of our own builds and tests | Eric's decision, 2026-12-29, and again on 2026-12-31: it is the core requirement, and the reason for Blood. See [Performance](#performance) |
| 11 | **All cards, soon** | Eric's decision, 2026-12-29. Every card record loads from the start; rules coverage then grows block by block |

## Performance

Performance is a feature, so it is measured from the first engine code, not tuned at the end. It may not get worse over time, and that includes our own builds and tests: they grow in step with the code, never faster.

- **Every hot path has a benchmark** (`bench_*`) and a budget. The budgets are set from the Phase 0 numbers. `blood bench --compare` runs in CI, and a slower result needs a written reason.
- **The numbers we track:** one answer on a 400-card board, the player's view of it, copying the board, recalculating all cards, loading every card in Magic, memory for that card table, WASM size, and compile time after a one-line edit.
- **Random games are the measure for everything together:** 20,000 of them, with reading their cards, take 30 seconds with 8 at once on the workstation (2026-12-31).
- **What we missed:** "compile time after a one-line edit" was in this list from the first day, and nobody measured it for three days. In that time a new kind of effect went to nine minutes. Since then a number in this list has a check that refuses a worse one, or it isn't in the list ([ADR 0010](adr/0010-fast-builds.md)).
- **All cards live in one file, mapped into memory.** It opens in 22 µs, and the server's worker processes share one 24 MB copy. A browser gets only the cards in the game's decks.
- **The board holds numbers, not text** ([ADR 0001](adr/0001-rules-engine-shape.md), rule 8).
- **The rules never loop over every card in Magic**, only over cards in the game. Triggers and replacement effects are found by the kind of event, not by asking every card.
- **Hot paths don't allocate** once they are warm. `@budget(max_heap_allocs: 0)` tests check it.

**Outside review.** When milestone 1A plays whole games, two reviewers look at performance independently: Neon (`gemini-4-neon`) and Astra (`gpt-6.3-astra`). It comes that early because the shape of the state is cheap to change then and expensive later. They get the code, the benchmarks and the profiles, not our conclusions.

## How we treat other people's code

Start at step 1. Go one step up when a problem blocks a phase, not before.

1. **Pin.** Use it unchanged, at one commit.
2. **Patch.** Copy it to `vendor/<name>` with a `VENDORED.md`: source, commit, each change, and the upstream link for each.
3. **Trim.** Keep only what we reach, and own that part.
4. **Write our own**, as a package others can use.

Every fix is offered upstream, and we never wait for the answer. **The exception is Blood itself:** eight releases in seven days would make a compiler fork a full-time job. There we report bugs and work around them.

| Code | Step now | What we expect to change |
| --- | --- | --- |
| Blood 0.0.30 | Pin | Nothing. Upgrade about once a week, in its own commit |
| `blood-web` | Pin | One line so features can plug in: `js/blood-dom.js:1642` |
| `blood-realtime` | Only in `spikes/` | Nothing |
| `hyper-blood` | Pin | Plan B for server sockets |
| `systo`, `dialysis` | Not used | We wrote `chores` and `ratchet` instead ([ADR 0003](adr/0003-chores.md), [0004](adr/0004-ratchet.md)) |
| `blood-oath` | Pin | Development only: its author says it isn't for real users |

## Three lanes

The game lane decides the pace. The other two run beside it and never block it.

```
Game      Phase 0 ──► 1 Engine ──────► 2 Browser play ──► 3 Two players ──► 4 Release ──► 5 Wider
Packages  node_table, rand_compat ──► browser 0.1 ──► webdev ──► rooms ──► published docs
3D        card_stage, with the whole table and foil ──► in the app, as a full alternative (built)
```

## Phase 0: prove the risky parts

Small throwaway programs, each with a number and a verdict in `docs/audit/08-phase-0.md`.

**Already answered by audit 07:** IndexedDB, a WebSocket client and a worker with a 16 MiB stack all work from Blood; ThreeBlood runs on 0.0.26.

| # | Test | How | Passes if |
| --- | --- | --- | --- |
| 1 | Load every card | A new package, `node_table`, on phase's 10,771 test records and then on its full published file (36,409 faces, 102 MB of JSON). Building blocks we don't know become `Unsupported`, with their name kept | Every record loads. Nothing in a card we support is lost. A one-line edit checks in under 2 s. We know the load time, memory and packed size of all cards |
| 2 | Shuffle like Rust | Port `seed_from_u64` (PCG32), ChaCha20 and the shuffle from `rand` 0.9.5; a small Rust program in `oracle/` prints the expected order | 1,000 seeds, 60 and 100 cards, all identical |
| 3 | HTML card table, in both frameworks | 200 cards from one shared position module: hover, drag, a hand fan, keyboard | 95% of frames under 16.7 ms while dragging, in Chrome and Firefox. We pick one |
| 4 | The same table in ThreeBlood | Same position module; images sent straight to the GPU, small size | 400 card images visible in under 2 s, under 100 MB of WASM memory. Today: 13.7 s and 515 MB |
| 5 | The engine inside the page | A 400-card state in WASM: one answer, the re-run and the player's view | Under 8 ms, so no frame is dropped. If not, the engine moves to a worker, which already works |
| 6 | Two browsers, one drops and returns | `blood-realtime` first, because it isn't tied to a web framework; `hyper-blood` if it fails | Every message arrives once and in order. We know what `rooms` must add |
| 7 | A game that crashes on purpose | One process per game, or each game as WASM | Other games continue. We pick one |

Tests 1, 2, 3, 5 and 7 don't depend on each other. 5 can start any time from the ADR 0001 test engine. 4 needs the position module from 3. 6 needs `browser`.

**Stop and rethink** if test 1 can't reach a sane compile time, or if neither framework passes test 3. If test 4 fails, only the 3D lane changes.

## Phase 1: the engine slice

**Done.** The engine is 11,000 lines of Blood with its tests, and that is already with more than twice the cards of the four milestones below. The estimate was 14,000. Phase needs 649,000 for everything it does.

**The recorder comes first.** A small Rust program in `oracle/` plays seeded games on phase's engine and writes one line per step: the action, the legal actions, the events, and a reduced view (life, zones, tapped, counters, power and toughness, stack, phase, who decides). Our engine replays the file and compares the board. Because our engine asks its own questions, a `replay` package translates phase's actions into our answers. We compare whenever a player has priority, and in mid-effect where both ask the same thing. Two rules from the audit:

- Its first players choose at random from the legal actions. Phase's own AI can differ between runs (its issue #4878).
- Its first check is itself: the same seed twice must give the same file.

**Then the translation is tried on 100 games of milestone 1A** before more rules are written. It is the biggest open risk in the new design.

The engine then grows in four milestones. The recorder limits its decks to the cards of that milestone, so each one can be finished and checked.

| Milestone | Adds | Cards, for example | Lines, estimated |
| --- | --- | --- | ---: |
| 1A Creatures | Types, turns, priority, mulligan, mana, casting, combat, state-based actions, one player's view, legal actions, replay | Basic lands, Grizzly Bears, Llanowar Elves, Serra Angel | 9,300 |
| 1B Spells | Targets, filters, the stack, 15 effects | Lightning Bolt, Counterspell, Giant Growth, Murder | 2,500 |
| 1C Lasting effects | Layers, triggers | Glorious Anthem, Elvish Visionary | 1,500 |
| 1D Pausing | Replacement effects, zone moves, save and load in mid-effect | A land that enters tapped; a land that asks | 900 |

**Rules that shape the code**

The seven rules in [ADR 0001](adr/0001-rules-engine-shape.md): one package changes the game, rules ask, current values are always recalculated, cards are data, one package knows phase's format, questions carry their legal answers, and only a `SeatView` can be sent. Also:

- Effects are grouped by rules section, and hold places in the card table instead of each other.
- What a player may see is its own type, `SeatView`. Only that type can be sent, so the compiler stops a leak. Phase relies on nine correct call sites.
- The board is copied plainly for every answer: 0.08 µs for 400 cards, because it holds no text.

**Exit, and met:** 5,000 recorded games give the same board every time a player has priority. A game can be saved and restored in the middle of an effect. No opponent view ever contains a hidden card.

## Phase 2: play in the browser

**Built:** [`apps/table`](../apps/table). Whole games by mouse and by keyboard in Chrome and Firefox, and a game goes on after the browser was closed in the middle of a spell. All 26 kinds of questions have a widget, and nine ready-made decks use them. It grows with the engine: a new kind of question doesn't compile until someone has decided what it looks like, and a plain list always works.

One person plays both seats on one screen. That tests the whole table without a second player or a computer opponent.

| Part | What it is |
| --- | --- |
| Engine | Called directly from the page, through its five functions. No JSON in between |
| `card_layout` | The position module from Phase 0 as a package: rows that shrink to fit, fans, piles. Knows nothing about Magic |
| HTML painter | Draws the positions, card text and an SVG layer for arrows |
| Question widgets | **11 widgets for the 26 kinds of questions** our engine asks: click things where they are, a list, a number, two sides and so on. Phase's engine gets by with 13 kinds, but its client hand-writes 153 prompts |
| Card images | Small size on the table, large on hover. Always `crossorigin="anonymous"`; mana symbols and card backs from our own server ([why](audit/07-3d-and-browser.md#card-images)) |
| Saved game | In IndexedDB, through `browser`. Closing the tab loses nothing |
| `webdev` | Watch, build, reload, compiler errors on the page. Starts here because we will feel the need |

**Build order:** the board from a saved state, then a live engine with plain buttons, then hand and targets, then combat, then previews and arrows.

**Exit:** a person plays a full game from both seats, once by mouse and once by keyboard, and resumes it after closing the tab.

## Phase 3: two players, accounts, saved decks

**Built:** two people play at the same table page over [`apps/server`](../apps/server/README.md). Sign in, choose a deck, send a link, play. In real browsers the games survive broken connections, reloads, a killed server and a frozen worker, and either player can give up. A game can have a clock, which no restart and no short drop takes time from. After it both can play again, with the same deck or another one. There is a new password for whoever is signed in, and a recovery code for whoever forgot theirs. A player who isn't there any more is noticed within eight seconds. No player can find out anything about hidden cards from what they are sent, also not that a card that comes back is one they have seen.

**More than two players:** the engine, `rooms` and `duel` can do it, and the others go on when one gives up. The table is for two.

**Still open:** spectators, and more than one server process.

| Part | What it is |
| --- | --- |
| Server | Typed HTTP API with Blood's `http`. One task owns each worker process, so there are no locks to order |
| `rooms` | **Built** ([README](../packages/rooms/README.md), [audit 10](audit/10-server.md)). One feed per seat, which gives private views and ordered replay. Seats that survive a drop, history that survives a restart, and a Blood browser client |
| Crash safety | A small pool of worker processes. A crash costs one answer in one game ([Phase 0 test 7](audit/08-phase-0.md)) |
| Clocks | The room counts and is told what time it is. The game says whom it waits for ([decisions](audit/10-server.md#clocks-playing-again-passwords-silence)) |
| Accounts | `blood-oath`, development only. A seat belongs to an account. Recovery codes, because there is no mail |
| Data | SQLite with `sql.migrate`: `users`, `sessions`, `decks`, `games`. Tokens and codes are stored as hashes; phase stores seat tokens in plain text |
| Joining | Private rooms by link, as in Rhystic Table. No lobby |

**Exit:** two browsers finish a game, with one refresh and one dropped connection on the way. Restarting the server loses nothing.

## Phase 4: tooling and release

**Built and published on 2026-12-29:** [docs/RELEASE.md](RELEASE.md).

| Part | What there is |
| --- | --- |
| Work that isn't Blood code | [`chores`](../packages/chores), a small runner of our own ([ADR 0003](adr/0003-chores.md)), and our jobs in [`apps/work`](../apps/work/work.blood). `systo` solves another problem |
| Checks that only get better | [`ratchet`](../packages/ratchet) ([ADR 0004](adr/0004-ratchet.md)), our rules in [`apps/house_rules`](../apps/house_rules/rules.blood), and the numbers in [`ratchet.txt`](../ratchet.txt) |
| The number of cards | `blood run work.main -- count`. It is in [`ratchet.txt`](../ratchet.txt) |
| CI | [`check.yml`](../.github/workflows/check.yml): ten jobs at the same time, each under five minutes ([ADR 0012](adr/0012-fast-ci.md)). [`speed.yml`](../.github/workflows/speed.yml) counts instructions once a night |
| Packages | A README for each, with examples that are compiled, and whole programs in [`examples/`](../examples) |

**Exit:** a stranger can install `browser` and `rooms` from the README alone.

## Phase 5: go wider

**The rules engine comes first.** This is research: how much of Magic can one engine in Blood play, how fast, and where does it break? The table and the server wait, except for what testing needs.

### The map: what every other card needs

Counted on 2026-12-29, on all 36,354 card names in phase's file. Not only the first thing the importer stops at, but everything a card has that no card we play has. A "word" is one such thing: an effect, a condition, a way to count.

| Part of the engine | Words to write | Words for 80% of the uses | Cards that work after it | All together |
| --- | ---: | ---: | ---: | ---: |
| Today | | | | 17,396 |
| **A. The language of cards:** numbers, conditions, "which objects", "which player", in every place and not only where we met them | 1,137 | 332 | +4,096 | 21,492 |
| **B. Cards that move:** casting from anywhere, searching, revealing, "the cards exiled this way" | 369 | 104 | +2,291 | 23,783 |
| **C. Change and time:** replacement effects, prevention, extra turns and steps, what lasts how long, layers | 380 | 113 | +2,469 | 26,252 |
| **D. Mechanics with rules of their own:** face-down cards, dice, Rooms, Classes, battles, Station, dungeons, emblems, day and night | 300 | 94 | +2,404 | 28,656 |
| **E. Mana and costs:** mana for some things only, taxes, "can't", wards | 181 | 55 | +1,589 | 30,245 |
| **F. Copies:** of spells, of permanents, Storm, new targets | 66 | 19 | +826 | 31,071 |
| **G. More than two players and Commander:** votes, monarch, partners, "each opponent" | 70 | 20 | +944 | 32,015 |

What is left after that is another kind of work:

| | Cards |
| --- | ---: |
| **H. Texts that phase can't read.** Its data says `Unimplemented` or `Unknown` there. It takes a reader of our own, from the text to our rules. [`engine/reader`](../engine/reader) agrees with phase on all 8,355 parts that it reads, so it checks phase's data. See below for the cards themselves | 3,483 |
| **I. Planes, schemes, vanguards** (Planechase, Archenemy, Vanguard). In the plan since 2026-12-30. Without Un-cards and avatars that only existed online, 285 are left, and 265 of those play (93 schemes, 128 planes, 12 phenomena, 32 vanguards), each met in the coverage storm, with games for two to six players | 464 |
| Left out, by Eric's decision of 2026-12-30: Conspiracy, the Un-cards that Commander doesn't allow (the 113 of Unfinity that it does are part of the plan since the same day, with stickers and Attractions), and what exists only in the digital game (conjure, seek, perpetual). Also games inside a game (Shahrazad), which every format bans ([ADR 0007](adr/0007-restarts-and-subgames.md)) | about 390 |

- **Real cards count.** 33,517 of the names are allowed in Vintage, Commander or another paper format, and on 2026-12-30 we play 33,480 of those. The others are jokes, playtest cards and digital cards: the table above still has them.
- **Part H works with written records.** Of the unread cards 1,876 are real, and each says something unusual. A grammar for sentences that occur once doesn't pay: the reader completed 31 faces in two rounds. So two models write the record of such a card, independently, and a program compares what both mean. Only where they agree the card gets in ([how](../engine/reader/WRITING.md)). The trial with the 120 most played ones took 17 minutes. 47 of them say nothing new, only in a way that phase can't read: those get in as soon as the engine knows their parts. On 2026-12-31 there are 1,984 records of which 1,609 play. The others wait for a rule: [one list](../engine/reader/written/needs.md) has 289 mechanisms with their cards, the most useful ones first. Half of the records correct a card that phase itself reads wrongly ([how that came to light](adr/0009-what-we-check-against.md)).
- **The order** is what unlocks the most, and A helps all the others. 2,151 of its cards have nothing new in them at all: only things we play, in a combination that the importer doesn't accept. There are 390 reasons for that, so it isn't one fix. It is why A means **one reader for each kind of word that works everywhere**, and not more accepted shapes.
- **The tail is long.** About 1,000 of the 2,500 words are used by one or two cards each. They come last.
- The most played cards still go first inside each part.

### The storm: testing without phase

Phase is wrong about more and more cards that we get right, and it can't play what it can't read. So there is a second test that needs nobody: `lab storm CARDS.json FROM TO` plays random games with decks from **all** of Magic. A part of a card that the engine doesn't know is left out, for this test only. It can't find wrong rules. It finds crashes, questions that nobody can answer, saves that load as another game, endless games and slow boards. With `known` it uses only the cards we play whole.

Its first day, 34,776 cards and about 60,000 games:

| Found | How bad | Now |
| --- | --- | --- |
| "Half that player's life" outside of a player | Ended the game (Heartless Hidetsugu) | Fixed |
| A first target that leaves nothing for "another target" | Froze the game | Fixed: it isn't offered |
| A spell that turns out to have nothing to aim at | Froze the game | Fixed: it goes back |
| "Seven target creatures" were tried in every order | 25 ms for one answer | They are counted: under 1 ms |
| 400 attackers on a board of 1,179 | 1.2 s for one answer | 36 ms |
| 8,192 tokens at once | 21 s for one answer | 0.46 s |

The last 20,000 games had no crash and no stuck question. An answer takes 2 to 6 µs on average.

**Always the same boards:** `lab stress CARDS.json` measures absurd ones with real cards. On the workstation, busy with other work, the slowest of three runs at `43813b6`: 400 attackers that each set off a trigger in 15 ms; the same with 400 blockers that also set one off in 41 ms; 30,000 attackers in 56 ms; from 1 squirrel to 8,192 in 7.8 ms, and to 32,768 in 30 ms; and a stack of 5,747 abilities, resolved one by one, in 0.9 s. 20,000 random games took 85 s, four at a time, while ten agents used the computer. How these numbers changed over time is in [performance.html](performance.html).

**Limits we know:** objects have 32-bit numbers, and one random game made 196,016 permanents. There the slowest single answer took about one second. The two weak spots are attacks with tens of thousands of creatures (10 ms before 17:32 on 29 December) and long stacks.

### Next to it, all the time

1. **Storm and replay after each group.** Any crash or stuck question goes first.
2. **Performance: a thousand of the same.** Work out again only what a change touched, and keep equal tokens as one group. Goal: 10,000 permanents, and no answer over 16 ms.
3. **Who checks us?** The more we play, the less phase can. The official rulings and the examples in the official rules are the next judge.

**The 3D table is built**, as a full alternative: [below](#the-3d-table).

## The `browser` package

Blood services for what a page can do and Blood can't reach. Each has an in-memory version, so app tests need no browser. These signatures compile and pass four native tests:

```blood
pub service WebSocket {
    fn open(url: str, delay_ms: u32) -> Socket      // the delay makes a retry timer-free
    fn send(socket: Socket, data: [u8]) -> Sent     // Queued | Full | NotOpen
    fn close(socket: Socket)
    fn next() -> Option<SocketEvent>                // Opened | Text | Binary | Closed
}
pub service IndexedDb {                             // each call is one transaction
    fn open(name: str, version: u32, stores: [str]) -> Request
    fn get(db: Database, table: str, key: str) -> Request
    fn write(db: Database, batch: [Write]) -> Request
    fn next() -> Option<StoreEvent>                 // Opened | Read | Written | Failed
}
pub service Workers {
    fn spawn(module_url: str) -> WorkerId
    fn post(worker: WorkerId, data: [u8])
    fn terminate(worker: WorkerId)
    fn next() -> Option<WorkerEvent>                // Message | Failed
}
```

| Version | Contains | Used by |
| --- | --- | --- |
| 0.1 | **Built.** WebSocket, Worker, IndexedDB, and one line for `blood-web` | Phase 0 test 6, saved games. The worker is for other projects first |
| 0.2 | Images decoded by the browser and passed by handle, Cache API, online and visibility events | 3D images, Phase 2 |
| 0.3 | Service worker, so the app installs and works offline; locks between tabs | Phase 2 or later |
| 0.4 | WebRTC data channels | Phase 5, if we want games without a server |

Host JavaScript stays under 10 kB, one file per feature, so an app ships only what it uses. The `bloodstream` adapter was left out: we use blood-web.

## The 3D table

**Built:** a switch in the menu, or the D key, changes between the flat table and the one in 3D at any moment of a game. Everything about it is in [audit 11](audit/11-table-3d.md), and how it is put together in [`apps/table`](../apps/table/README.md#in-3d).

We draw it with our own package, [`card_stage`](../packages/card_stage): 820 lines of Blood and one 290-line host file, on WebGL2. ThreeBlood failed one of its two tests: it can't work without changing Blood's standard library ([Phase 0 test 4](audit/08-phase-0.md#test-4-the-card-table-in-3d)).

- **The rules of what can be clicked exist once**, in `table_ui`. The painter gets places and marks, and says which card was used.
- **It is a WebAssembly module of its own**, 68 kB gzip with its host file, and loads only when somebody turns it on.
- **HTML stays on top** for prompts, menus, lists, long texts and the large card, and for the keyboard and screen readers.
- It draws nothing while nothing moves.

**Not here:** dissolve, dice and other shapes, and trying again when an image doesn't load. Touch, Safari and phones aren't tested.

The 3D table stays optional for players. The HTML table works without it, and takes over when the graphics card is lost.

## What's missing

The gaps we found in the Blood ecosystem and the packages we expect to build. A package starts only when a phase needs it. What exists for every other need is in [audit 04](audit/04-blood-ecosystem.md).

| # | Package | What it does | What exists today | Needed in |
| --- | --- | --- | --- | --- |
| 1 | `browser` | WebSocket, worker, IndexedDB and more, as Blood services | **Built**, Phase 0 test 6 | Phase 0 |
| 2 | `node_table` | Trees such as card effects in one flat block of numbers, read from serde-shaped JSON | **Built**, Phase 0 test 1 | Phase 0 |
| 3 | `rand_compat` | Same numbers as Rust's `rand` 0.9 with ChaCha20 | **Built**, Phase 0 test 2 | Phase 0 |
| 4 | `card_stage` | Hundreds of cards in 3D with one draw call: a table that leans, cards that fly and turn over, picking, text without image files, a module of its own | **Built**, Phase 0 test 4 and [audit 11](audit/11-table-3d.md) | Phase 5 |
| 5 | `card_layout` | Positions for hands, rows and piles | **Built**, Phase 0 test 3 | Phase 0, 2 |
| 6 | `webdev` | Watch, build WASM, serve, show compiler errors | **Built**, without JavaScript. It doesn't reload a page that is fine | Phase 2 |
| 7 | `rooms` | Seats, private views, lasting history | **Built**, with `rooms.server`, `rooms.client` and `browser.native` | Phase 3 |
| 8 | `chores` | Work that isn't Blood code, done once and again when something changed | **Built** | Phase 4 |
| 9 | `ratchet` | Rules of your own, numbers that only get better, waivers with a reason | **Built** | Phase 4 |
| 10 | `mtg_*` | Card data, mana, deck formats, Oracle text | One GPL engine; we don't copy from it | Phase 5 |
| 11 | `voice` | Reads a text aloud, and says when each word starts | Nothing. The [video skill](../.agents/skills/blood-video/SKILL.md) uses two command line tools from outside, kokoro-tts and Whisper | Films, no phase waits for it |

**Not worth building:** a formatter, coverage, i18n, an ORM, S3 or email. They exist, or Blood is likely to add them.

## Repository layout

```
workspace.blood        one toolchain pin, members: apps/* engine/* examples/* packages/* spikes/*
apps/
  table/               the web client
  table_ui/            what is shown and what a click means; paints HTML and describes the scene for 3D
  table_scene/         that scene, as plain data
  table_stage/         paints it in 3D, in a WebAssembly module of its own
  server/              HTTP, WebSocket, accounts, decks, games
  lab/                 command line: replay recorded games, compare, benchmark
  bench/               the workbench for the rules: missing cards, recorded games, random games, speed
  work/                the jobs around the code: card file, recorder, replay, pages
  house_rules/         the rules of AGENTS.md that a program can check
  pages/               the page about speed, and the count of cards in the documents
engine/                caps: [] in every package; no I/O, clock or randomness of its own
  state/               the game as data, and the only way to change it
  cards/               our effects as data
  rules/               turn, casting, stack, combat, layers, triggers, replacement, state_based
  seat/                what one player is allowed to see
  game/                the five functions apps use
  import/              phase's card records to our card table file
  replay/              phase's recorded games to our answers, and the comparison
packages/              things other projects can install; nothing here knows about Magic
examples/              whole programs that use them, from their READMEs
vendor/                other people's code that we changed, each with VENDORED.md
spikes/                Phase 0 throwaway programs
oracle/                the Rust recorder, outside the Blood workspace
docs/                  this plan, the audit, decisions (docs/adr/)
```

The compiler enforces the arrows: `apps` may use `engine` and `packages`, `engine` may use `packages`, `packages` use nothing above them.

## Stack

| Part | phase | Blood Moon | Source |
| --- | --- | --- | --- |
| Rules engine | Rust | `engine/*` | We write it |
| Web framework | React | `blood-web` | Community |
| Card table | HTML and SVG | The same, or 3D | We write it |
| 3D | three.js, for effects | `card_stage` on WebGL2 | **Ours** |
| API | axum | `http` with `@derive(http.Api)` | First-party |
| WebSocket | axum, `WebSocket` | `rooms.server` on the server, `browser` on the page | **Ours** |
| Database | SQLite, Supabase | `sql` on SQLite. PostgreSQL only if we need it | First-party |
| Accounts | Supabase | `blood-oath`, development only | Community |
| Tests | cargo test, insta, Playwright | `blood test`, `verify`, [thirtyfour-blood](https://github.com/stevepryde/thirtyfour-blood) | First-party, community |
| TLS | Caddy, Cloudflare | Caddy. Blood's TLS is unaudited | |
| CI | GitHub Actions | GitHub Actions with Blood's own `setup-blood` | First-party |

## Risks

| Risk | Guard |
| --- | --- |
| Blood breaks something almost daily | One pin per workspace. Upgrade in its own commit, about once a week |
| Large types get slow as the engine grows | Measure check time in CI. If a one-line edit takes over 10 s in Phase 1, move effects from enums to data |
| 3D eats the project | It never blocks the game lane. The renderer is small and does only cards |
| We end up maintaining too much | `VENDORED.md` lists every change. Review the list at each phase exit |
| Community packages vanish | Pinned commits and our own copies |
| phase changes daily | We stay on `2111541` and one card-data file |
| Security of Blood's cryptography and `blood-oath` | No public accounts and no real user data until that changes |
| Rights | Card text, images and the rules document stay out of the repository. phase is MIT or Apache-2.0; we credit it in [NOTICE.md](../NOTICE.md). Copy nothing from GPL, AGPL or unlicensed projects |

## What to report upstream

Sent on 2026-12-29, each with a test that proves it: [Blood 12018](https://github.com/anomalyco/blood/issues/12018), [blood-web 42](https://github.com/anomalyco/blood-web/pull/42) and [ThreeBlood 36](https://github.com/ThreeNativeHQ/threeblood/issues/36). When blood-web takes ours, `vendor/blood-web` can go.

| What | Verdict |
| --- | --- |
| Blood: `@derive(Eq)` is slow on enums with `Vec<Self>` in a variant | **A real defect, and no report exists** (all 11,951 issues searched on 2026-12-29). [Draft issue](upstream/derive-eq-vec-self.md) |
| Blood: a derive on a type that mentions `Id<Other>` is handed the whole web of types | Slow at 319 types: 5.1 s for one change instead of 1.6 s ([audit 08](audit/08-phase-0.md)). Needs a small reproduction before we know if it is a defect |
| Blood: JSON derive refuses `Box<T>` | Already reported: [#5627](https://github.com/anomalyco/blood/issues/5627) |
| Blood: JSON derive has no `content` option | A missing feature. `node_table` covers what we need |
| Blood: `@budget` can't raise the JSON derive's limit | Works as documented. [#5979](https://github.com/anomalyco/blood/issues/5979) reports the misleading hint |
| Blood: `blood build` refuses a slice of a `str` as an argument of a service call, `blood check` accepts it | Already reported: [#7543](https://github.com/anomalyco/blood/issues/7543). It needs a layer that holds a `u64`, as ours does |
| Blood: `blood build` refuses a function that `blood check` accepts: "UseUninit: reading from an uninitialized or already-moved slot" | Found in Phase 2, in a generic painter whose closure had `let all = t.list`. Smaller functions got around it. We have no small reproduction, and a dozen reports of `UseUninit` are open, so we don't file it |
| Chrome 158: after an element's class changes, a rule about its child (`.tapped .face`) sometimes keeps applying. `getComputedStyle` shows the old value too | Found in Phase 2, about once in a thousand cards, headless. We put each state on the element it styles. Not Blood's fault; needs a small reproduction |
| `blood-web`: hand commands it doesn't know to the page | A few lines, in [`vendor/blood-web`](../vendor/blood-web/VENDORED.md). The page takes one command number at a time |
| `blood-web`: an example fails on 0.0.26 | Not a bug: it targets 0.0.23, and `allow_ffi: true` fixes it |
| ThreeBlood: the source rewriter mistypes `std.f64.from_bits` | A real bug, still there at `ebdc4bd`, with a one-line fix |
| ThreeBlood: large images are scrambled when an output pass runs | They have replaced that code since `23c7011`. Nothing to report |
| Blood: storing a value of a generic type in a loop is refused as "cannot mutate … through an immutable borrow" | Fixed in 0.0.26: the hint now names `std.Storable` ([#967](https://github.com/anomalyco/blood/issues/967)) |
| Blood: a `for` over a local inside `defer` is refused as "cannot mutate `p` while iterating over it" when a `?` follows. Nothing changes `p`: `let p = make(); defer { for c in p.list { say(c) } }; risky()?` | Already reported: [#7032](https://github.com/anomalyco/blood/issues/7032). The same loop in a function that `defer` calls is accepted |
| Blood: `fork` can't take ownership of a value, not even of a list made for it in a loop | Works as documented: send it through a channel. An example in the guide would help |

## Next steps

**Set up**

1. Work in `~/projects/active/blood-moon` on the workstation. `blood --version` should print 0.0.30. If the command isn't found, use `~/.blood/bin/blood`.
2. Reference clones are in `~/projects/reference/`, now including `threeblood` (`23c7011`), `bloodstream` (`59bf845`), `hyper-blood` (`69b1644`) and `bloodshot`. `blood-realtime` is there too.
3. Working test programs from audit 07 are in `~/projects/reference/blood-moon-spikes/`: the `browser` services and their tests, the linker program, the card scene, and the ThreeBlood patches. `rules-architecture/` there is the test engine of ADR 0001. Start from these instead of rewriting them.
4. phase pins its own Rust nightly (`2026-11-19`), which is not installed. `rustup` should download it on the first build in that clone.

**Then**, in this order (2026-12-31):

1. **The last cards.** Done on 2027-01-01: 33,480 of the 33,517 cards that a paper format allows. The other 37 stay out: Conspiracies, cards for ante, cards that are thrown, and the subgame.
2. **Builds that stay short, for good** ([ADR 0010](adr/0010-fast-builds.md)): the book stops naming the types of rules, and the functions above 300 lines are split. The importer is done, and its longest function was split on 2027-01-01: a small edit in it takes 0.1 to 1.6 seconds to check instead of 6.1, and a quick build of the lab after it 12 seconds. Each one is tried on one file or one list first, and stays only with a measurement.
3. **Cards in a format of our own** ([ADR 0009](adr/0009-what-we-check-against.md)). The random games read each card once since 2027-01-01, and 20,000 of them take 10.0 seconds instead of 21.7 ([ADR 0011](adr/0011-cards-read-once.md)). On the same day every card was compared with its printed text in ten ways, and 258 were read in full: about 40 cards were wrong and are right now ([how](ENGINE.md#the-importer-drops-nothing-without-a-word)). What is left is card data of our own, read from the printed text.
4. **Tests for rules, not for cards**, so that the test run grows with the rules.
5. **What the table misses:** touch, phones and Safari, spectators, more than two players.

## Decisions by Eric

**2026-12-29:** the rules engine comes first, in big parts and not card by card. The goal is every card, to stress the engine, find what goes wrong and measure how far it can go. This whole repository is public. `main` stays up to date: work goes there as soon as our own tests, the count and a replay pass. We don't wait for CI. The most played cards come first. Nothing goes to phase: its mistakes stay in [a note of our own](upstream/phase-rules-mistakes.md). The licence is MIT. Reports and patches may go out from Eric's GitHub account, each one after they have reviewed it with its proof. A trimmed ThreeBlood, yes; if it has problems, we build our own renderer. Small JavaScript files, one per browser feature, yes. The engine design of ADR 0001, yes. One person plays both seats until online play exists, yes. Performance is a feature. All cards are added soon. Neon and Astra review performance once there is a good proof of concept. Port only the rules engine, no computer opponent, and build everything around it ourselves.

**2026-12-28:** start Phase 0, yes. HTML table first, with 3D kept open. Fix, rework or replace what isn't working, and offer patches upstream.
