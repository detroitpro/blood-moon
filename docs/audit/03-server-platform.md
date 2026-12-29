# Audit 03: server and platform

Source: `phase-rs/phase` at commit `2111541` (2026-12-28), version 0.153.0. All paths are relative to that repo.

How to read this:

- Numbers are measured with scripts over the source unless marked **(inferred)** or **(their claim)**. "Their claim" means a comment or README says it and I did not check it.
- "Prod" lines exclude `#[cfg(test)]` items, test files, blank lines and comments. The splitter is my own brace matcher, so treat line counts as accurate to about 1%.
- Nothing was built or run. There are no binary sizes, no timings and no load numbers of my own.
- What Blood already has is not covered here. This file says what is needed. The Blood audit says what exists.

## 0. The short version

1. **The official site does not run games on a server.** The default server is `wss://lobby.phase-rs.dev/ws` (`client/src/config/multiplayerServerUrls.ts:10`). It is a Cloudflare Worker that only introduces two browsers to each other. The game then runs in the host's browser over WebRTC. The full game server is used by self-hosters and by the desktop app as a local process.
2. **The game server has no accounts.** A seat is a random 32-character token. A ranked rating is stored under the player's lowercased display name. Supabase is used only by the client, only to back up decks and settings.
3. **The server is about 39,300 prod lines of Rust, plus the engine and AI, which it links in-process.** 63,551 lines sit in one file, `crates/phase-server/src/main.rs`; 44,463 of them are tests.
4. **The full-game protocol only works between exact versions.** It has been bumped 532 times since the last baseline reset.
5. **The hardest needs for Blood** are: an async runtime with timers, cancellation and a blocking pool; a WebSocket server; a JSON codec with Rust-serde-level control of tagged unions; SQLite; and AST-level custom lint rules.

### Size of the scope

| Part | Total lines | Prod code lines | Tests |
|---|---:|---:|---:|
| `crates/phase-server` | 99,769 | 21,315 | 983 |
| `crates/server-core` | 47,445 | 10,634 | 729 |
| `crates/lobby-broker` | 26,670 | 5,660 | 360 |
| `crates/state-codec` | 1,266 plus tests | 1,112 | 50 |
| `crates/seat-reducer` | 1,096 | 331 | 21 |
| `lobby-worker/broker-wasm` (Rust) | 1,251 | 291 | 9 |
| `lobby-worker/src` (TypeScript) | 3,498 | not split | 134 |
| `scripts/card-bot` (Bun) | 6,448 | not split | 144 |
| `.github` | 8,303 | n/a | n/a |
| `deploy` | 7,187 | n/a | n/a |
| `Tiltfile` | 798 (462 comment lines) | n/a | n/a |

`crates/draft-core` (9,709 prod lines, 464 tests) holds the draft rules. It belongs to the rules side, but the server cannot run drafts without it.

## 1. Server architecture

### 1.1 One binary, three roles

| Role | Flag | Who uses it | What it does |
|---|---|---|---|
| Full server | none | Self-hosters | Runs games, drafts, AI seats, tournaments |
| Lobby only | `--lobby-only` | `deploy/deploy.sh`, `deploy/push.sh` | Matchmaking for browser-to-browser games. No game state |
| Desktop sidecar | `--single-user`, `--exit-on-stdin-close` | The desktop app | One local game. Never expires a session |

The lobby logic (`lobby-broker`) is compiled twice: natively into this server, and to WASM for the Cloudflare Worker.

### 1.2 HTTP routes

Main port (default 9374), built in `build_router`, `crates/phase-server/src/main.rs:6083`:

| Method and path | Auth | Purpose |
|---|---|---|
| `GET /ws` | Optional `Origin` check | The only WebSocket endpoint. Kept outside the compression layer |
| `GET /health` | none | Returns `ok`. Checks nothing else |
| `GET /info` | none | Server identity: mode, version, protocol versions |
| `POST /p2p-draft-backup` | none | Stores a draft snapshot, up to 1 MiB of JSON |
| `GET`, `DELETE /p2p-draft-backup/{code}` | `host_peer_id` must match | Reads or deletes that snapshot |
| `POST /jev/systemone` | API key in the body | Relay to a third-party AI API that blocks browser CORS |
| `GET /admin/drafts` | Bearer token | Lists drafts |
| `GET`, `DELETE /admin/drafts/{code}` | Bearer token | Reads or force-deletes a draft |

The admin routes exist only when `PHASE_ADMIN_TOKEN` is set. `GET /metrics` runs on a second listener, only when `--metrics-port` is set.

Lobby Worker (`lobby-worker/src/index.ts`, `lobby-do.ts`):

| Path | Purpose |
|---|---|
| any path with `Upgrade: websocket` | The lobby socket |
| `/turn-credentials` | Mints short-lived Cloudflare TURN credentials for WebRTC |
| `/import-deck` | Fetches a Moxfield or Archidekt deck. Cached 15 minutes |
| `/jev/systemone` | A TypeScript twin of the Rust relay |
| `/telemetry` | Client event ingest. Always answers 204 |
| `/servers`, `/servers/announce`, `/servers/metrics` | Public directory of community servers |
| `/games`, `/stats` | Public lobby rows, and counters |
| anything else | A small JSON version document |

Card bot (`scripts/card-bot/index.ts`): a signed Discord interactions `POST`, and `GET /health`.

### 1.3 Message protocol

**Encoding.** JSON text, one message per frame, shaped `{"type": "...", "data": {...}}`. An optional `command_id` sits next to `type`. The server echoes it so the client can match a reply to its command.

**Client messages: 47** (`crates/server-core/src/protocol.rs:616`)

| Group | Messages |
|---|---|
| Handshake, liveness (3) | `ClientHello`, `Ping`, `ResyncState` |
| Create and join (5) | `CreateGame`, `JoinGame`, `CreateGameWithSettings`, `JoinGameWithPassword`, `LookupJoinTarget` |
| Seats, session (4) | `Reconnect`, `AbandonGame`, `SeatMutate`, `SpectatorJoin` |
| Play (9) | `Action`, `Interaction`, `PreviewInteraction`, `PreviewManaPayment`, `Concede`, `ConcedeMatch`, `Emote`, `ContestClick`, `SayPhraseExpiry` |
| Takeback (3) | `RequestTakeback`, `RespondTakeback`, `CancelTakeback` |
| End-of-game delivery (3) | `BootstrapTerminalDelivery`, `ReadTerminalResult`, `AckTerminalDelivery` |
| Debug (1) | `ExportAuthoritativeState` |
| Lobby (4) | `SubscribeLobby`, `UnsubscribeLobby`, `UpdateLobbyMetadata`, `UnregisterLobby` |
| Draft (5) | `CreateDraftWithSettings`, `JoinDraftWithPassword`, `DraftAction`, `ReconnectDraft`, `SpectateDraft` |
| Tournament (10) | `CreateTournament`, `JoinTournament`, `GetTournament`, `ClaimHostedSeat`, `StartTournamentRound`, `ReportMatchResult`, `SubmitTournamentDeck`, `DropFromTournament`, `EndTournament`, `RenewTournamentCredential` |

**Server messages: 62** (`protocol.rs:1085`)

| Group | Messages |
|---|---|
| Handshake, liveness (2) | `ServerHello`, `Pong` |
| Session (6) | `GameCreated`, `SessionAttached`, `GameStarted`, `GameAbandoned`, `PlayerSlotsUpdate`, `PasswordRequired` |
| Play (13) | `StateUpdate`, `StateWithheld`, `ActionRejected`, `ActionFailed`, `ActionNoOp`, `RequestRejected`, `GameOver`, `Conceded`, `Emote`, `ContestProgress`, `TimerUpdate`, `AiDriverFault`, `Error` |
| Previews and exports (9) | `ManaPaymentPreview`, `ManaPaymentPreviewRejected`, `ManaPaymentPreviewFailed`, `InteractionPreview`, `InteractionPreviewFailed`, `AuthoritativeStateExport`, `AuthoritativeStateExportFailed`, `SayPhraseExpiry`, `SayPhraseExpiryFailed` |
| Presence (3) | `OpponentDisconnected`, `OpponentReconnected`, `AwaitedSeats` |
| End-of-game delivery (3) | `TerminalBootstrapResult`, `TerminalResult`, `TerminalDeliveryAcknowledged` |
| Takeback (2) | `TakebackRequested`, `TakebackResolved` |
| Lobby (7) | `LobbyUpdate`, `LobbyGameAdded`, `LobbyGameUpdated`, `LobbyGameRemoved`, `PlayerCount`, `JoinTargetInfo`, `PeerInfo` |
| Draft (7) | `DraftCommandAccepted`, `DraftCommandRefused`, `DraftStateUpdate`, `DraftMatchStart`, `DraftTimerSync`, `DraftOver`, `DraftSpectatorView` |
| Tournament (10) | `TournamentCreated`, `TournamentJoined`, `TournamentUpdate`, `TournamentRemoved`, `TournamentListUpdate`, `TournamentActionAck`, `TournamentActionRejected`, `TournamentCredentialRenewed`, `HostedSeatGranted`, `HostedSeatRefused` |

`TimerUpdate` is defined and the client handles it, but no server code sends it. `timer_seconds` is stored, saved and listed. I found no code that enforces a turn clock in a game.

The lobby has its own smaller set: **19 client and 21 server messages** (`crates/lobby-broker/src/protocol.rs`). It is a subset of the names above.

**Handshake.** The server sends `ServerHello` first. The client must answer with `ClientHello` before anything else. `ClientHello` offers wire formats and state codecs. The server picks.

**Versions.** Five surfaces are counted separately. The current number is `protocol/baseline.json` plus one per file in `protocol/changes/`.

| Surface | Baseline | Bumps | Now | Compatibility rule |
|---|---:|---:|---:|---|
| `full` (game server) | 159 | 532 | 691 | Exact match only |
| `wire` (browser to browser) | 141 | 520 | 661 | Client side, see the client audit |
| `lobby` | 16 | 14 | 30 | Anything from 2 up. No ceiling |
| `draft` | 30 | 8 | 38 | Client side |
| `directory` | 1 | 0 | 1 | Exact (inferred) |

There are 544 change files. Each is a UUID-named JSON file with `surfaces` and `reason`. This lets two pull requests bump the version without a merge conflict. `crates/lobby-broker/build.rs` and `scripts/protocol-versions.mjs` both compute the totals, so the same rules exist in Rust and in JavaScript.

**Compression.** Two independent layers, both negotiated:

| Layer | What it does | Where |
|---|---|---|
| `GzipEnvelopeV1` | Binary frame: one format byte, then raw JSON or gzip level 3. Used above 256 bytes | `crates/phase-server/src/wire.rs` |
| `ChunkedTextV1` | Splits long text frames at 1 MiB, each part marked with U+001E. For the desktop bridge | same file |
| `StateCodecV1` | Sends a delta against the last state the client confirmed, checked with SHA-256 | `crates/state-codec/src/lib.rs` |

WebSocket's own `permessage-deflate` is deliberately off.

Their committed bandwidth budget shows why the delta codec matters (`crates/phase-server/src/game_executor/bandwidth_budget.json`; a scripted four-player round, 187 updates per seat, averaged here):

| Per update, per seat | Plain JSON | On the wire (gzip) |
|---|---:|---:|
| Full state | 67.8 kB | 5.7 kB |
| With `StateCodecV1` | 4.7 kB | 1.5 kB |

**Size limits**

| Limit | Value |
|---|---:|
| Client frame, before and after gunzip | 64 KiB |
| Server frame | 256 MiB |
| Queued client commands per socket | 64 commands or 1 MiB |
| Any list inside a game action | 10,000 entries |
| Free text in an action | 256 bytes |
| Events, log lines per update | 2,000 and 5,000 (oldest trimmed) |
| Spell costs per update | 1,000 |
| P2P draft backup | 1 MiB |

If a state is too large, the server trims events first. Then it sends `StateWithheld` instead of the state.

**Input guards.** 16 `*_guard.rs` files in `server-core` check each message family before it reaches a handler. They rely on exhaustive `match` with no wildcard, so a new message type does not compile until someone decides its policy. Four such matches gate each client message: mode, payload bounds, rejection channel and broker projection.

### 1.4 Sessions, seats, reconnects

- A game is one `GameSession` (`crates/server-core/src/session.rs`). It holds the full engine state, tokens, seats, AI seats, decks, reservations and undo history.
- The room code is 6 characters from A-Z and 0-9. The seat token is 32 hex characters.
- A session is identified by code plus a **generation** number, so a late save from an old game cannot overwrite a new game that reuses the code.
- **Reconnect grace is 120 seconds.** After that the player forfeits. In single-user mode it is ten years.
- The disconnect time is when the socket died, not when the server got round to handling it.
- A seat can be reserved for 120 seconds while a guest picks a deck.
- **Spectators:** at most 32 per game and 32 per draft. They join by code, once the game has started. A password-protected game cannot be watched.
- **Takeback** (undo) needs every human player to agree.
- **AI seats** run on the server, one action at a time. The game lock is held but the CPU slot is given back between actions.
- End results are saved per player and held for 24 hours. A player who was offline can still fetch the outcome.

### 1.5 Timers and background work

| Timer | Interval or length |
|---|---|
| Main background sweep: expired seats, lobby rows, drafts, tournaments | 10 s |
| Old session cleanup | hourly, sessions older than 24 h |
| Lobby row expires without a heartbeat | 300 s |
| WebSocket ping, response limit | 10 s, 30 s |
| Suggested client JSON ping, silence limit | 5 s, 45 s |
| Draft pick | 75 s default, ticks every 1 s |
| Click contest driver (one card mechanic) | 50 ms, only while a contest runs |
| Directory announce | 60 s, off by default |
| Tournament: registration, abandoned, finished | 300 s, 7 days, 30 days |

### 1.6 Lobby, matchmaking, drafts, tournaments

- **Matchmaking is a public list plus room codes.** There is no queue and no skill matching.
- `Broker::handle(connection, message, environment)` returns a list of effects for the shell to carry out. It does no I/O and reads no clock. This is the best-shaped code in scope and the best first port.
- Limits: 200 lobby rows. 12 tournaments at once, computed from a 7 MiB snapshot budget with 544 KiB reserved per event.
- Listings hide rooms from clients on a different build, by comparing the git commit in the hello.
- Drafts support five kinds (`Quick`, `Premier`, `Traditional`, `Sealed`, `CommanderDraft`), Swiss or single elimination, pods with humans and bots, and matches that spawn real game sessions.
- Native draft commands carry request ids, stream generations and a one-command receipt, so a retried pick is not applied twice.

### 1.7 Hidden information

1. The server holds the only full state.
2. For each recipient it calls `filter_state_for_player` and `filter_events_for_player` (`crates/server-core/src/filter.rs`, 21 lines). These forward to `crates/engine/src/game/visibility.rs` (22,094 lines with tests).
3. Spectators are filtered as player 255, who owns nothing.
4. Legal actions are sent only to the player who may act.
5. The sender's seat comes from the socket, never from the message.
6. Game events are filtered against the state at that moment, not the final state of a batch.

So the rule lives in the engine, and the server's duty is to never send an unfiltered state. There are 9 filter call sites in prod code, all in `main.rs`. Nothing in the type system separates a filtered `GameState` from an unfiltered one. **A distinct type for "filtered view" would be a real improvement in Blood.**

In browser-to-browser games the host's browser holds the full state, so the host can cheat **(inferred from the design)**.

### 1.8 Concurrency model

There are **no actors**. It is shared state behind async locks, on a multi-threaded Tokio runtime.

- **One lock per game** (`Arc<Mutex<GameSession>>`), plus one lock per registry: games, drafts, lobby, connections, game spectators, draft spectators, lobby subscribers, tournaments.
- **A written lock order** covers eight tiers (`main.rs`, comment above `lock_session`). Their own note says it holds "by this declaration, not by any check". There are 171 `.lock().await` sites in prod code.
- **Five tasks per socket:** reader, decoder, encoder, writer and the command loop. Commands from one socket run one at a time.
- **Pings bypass game work.** The reader answers small pings directly, so a slow AI turn does not drop the connection.
- **CPU work leaves the async threads.** `GameExecutor` (`game_executor.rs`) takes a permit, then runs the job on the blocking pool. The permit count is CPUs minus one. The job owns the permit and the game lock, so a dropped connection cannot free capacity that is still in use.
- **Saves are coalesced.** At most one pending save per game, and one database write at a time.
- **Stacks are 32 MiB** per runtime thread, because the engine recurses deeply. WASM uses a 16 MiB stack for the same reason.

| Primitive | Prod uses in `phase-server` |
|---|---:|
| `tokio::spawn` | 11 |
| `spawn_blocking` | 14 |
| `tokio::select!` | 10 |
| `.lock().await` | 171 |
| `async fn` | 209 |
| `Semaphore`, `watch`, `oneshot`, `mpsc`, `Notify` | all five used |
| `unsafe` | 0 |

`handle_client_message` is one function of 3,696 lines with 21 parameters.

One weak spot: the outbound message queue per socket is **unbounded**. It logs a warning at 500 frames or 64 MiB but does not stop.

### 1.9 Limits and rate limiting

| Limit | Value | On breach |
|---|---:|---|
| Connections per process | 200 | HTTP 503 before upgrade |
| Games per process | 100 | Create refused |
| Messages per socket | 30 per second, fixed window | Correlated refusal, then silent drop |
| Dropped frames per socket | 64 per second | Socket closed with code 1013 |
| AI relay calls in flight | 64 | Refused as busy |

There is **no per-IP limit in the server**. It does not read the client address at all. The Helm chart adds per-IP limits in Traefik: 20 requests/s and 25 concurrent.

## 2. Persistence

### 2.1 Server: one SQLite file, `games.db`

All access is in `crates/phase-server/src/persistence.rs` (1,156 prod lines). One connection behind a normal mutex, in WAL mode. The state is stored as JSON text. There are 11 tables.

| Table | Columns | Written when | Read when |
|---|---|---|---|
| `game_sessions` | `game_code` PK, `generation`, `mutation_revision`, `activation_epoch`, `retired`, `session_json`, `session_state_json`, `deck_pools_json`, `updated_at` | After a state change (coalesced), and at shutdown | Startup restore |
| `full_generation_high_water` | `game_code` PK, `generation` | New session | Choosing the next generation |
| `full_active_session` | `slot` PK (always 1), `game_code`, `generation`, `activation_epoch` | Single-user mode | Fencing out a second process |
| `terminal_match_results` | `game_code` + `generation` PK, `terminal_revision`, `artifact_digest`, `display_json`, `created_at` | Game ends | Result delivery |
| `terminal_match_delivery` | `game_code` + `generation` + `player_id` PK, `terminal_revision`, `delivery_id` unique, `pre_terminal_token_verifier`, `credential_verifier`, `acknowledged_at`, `final_view_json` | Game ends, acknowledgement | A player fetches their result |
| `terminal_bootstrap_requests` | `request_id` PK, `game_code`, `generation`, `player_id`, `created_at` | Result recovery | Makes that request idempotent |
| `hosted_tables` | `game_code` + `generation` PK, `tournament_code`, `pairing_id`, `created_at` | Tournament game spawned | Startup |
| `draft_sessions` | `draft_code` PK, `session_json`, `updated_at` | Each committed draft change | Startup restore |
| `p2p_draft_backups` | `draft_code` PK, `host_peer_id`, `snapshot_json`, `updated_at` | HTTP `POST` | HTTP `GET` |
| `player_ratings` | `player_key` PK, `rating`, `updated_at` | Ranked game ends | Next ranked game |
| `ranked_match_history` | `id` PK, `player_key`, `game_code`, `opponent_key`, `won`, `rating_before`, `rating_after`, `rating_delta`, `created_at` | Ranked game ends | Looked up by `game_code`, so a repeated result is not counted twice |

Things to know:

- **Migrations are hand-written.** `CREATE TABLE IF NOT EXISTS`, then `PRAGMA table_info` and `ALTER TABLE ADD COLUMN`. There is no schema version number.
- **Seat tokens and room passwords are stored in plain text** inside the session JSON. Result credentials are stored as hashes.
- Two processes on one file destroy each other's games. Their Helm README explains this at length, and it is why scale-out gives each pod its own file.
- There is no backup job. I found none in `persistence.rs`, `deploy/` or the workflows.

### 2.2 Durable Object storage

One global object. Key-value entries plus one SQL table.

| Key or table | Content |
|---|---|
| `broker_snapshot` | The whole lobby and all tournaments as one JSON string, at most 7 MiB |
| `stats:games_created`, `stats:games_joined`, `stats:players_peak` | Counters |
| `stats:daily:YYYY-MM-DD` | Counts per day |
| `directory:counters:<url>` | Health counters per community server |
| table `servers` | `url` PK, `name`, `mode`, `server_version`, `protocol_version`, `lobby_protocol_version`, `current_players`, `first_seen_ms`, `last_seen_ms` |
| socket attachment | Per-connection state. It survives when the object sleeps |

The snapshot is written after every message that changes something, before the reply is sent.

### 2.3 Supabase (Postgres)

| Table | Columns |
|---|---|
| `user_backups` | `user_id` PK, `payload` jsonb, `revision`, `updated_at` |
| `user_backup_revisions` | `user_id` PK, `revision`, `updated_at` |

One file, `supabase/schema.sql` (181 lines), pasted by hand into the SQL editor. There is no migration history.

### 2.4 Card bot

SQLite through Bun: `lfg` (one looking-for-group post) and `lfg_seat` (who joined). It uses the same "add missing columns" style of migration.

There is no Postgres anywhere except Supabase.

## 3. Auth and identity

### 3.1 What exists today

| Identity | What proves it | Where it lives | Scope |
|---|---|---|---|
| Cloud account | Discord or Google login through Supabase | Browser storage | Backup of decks and settings only |
| Player seat | 32-hex token | Browser, server memory, `games.db` | One game |
| Draft seat | 32-hex token | same | One draft |
| Tournament organizer or player | Token with an expiry, can be rotated | Browser, broker snapshot | One event |
| Finished result | Delivery credential | Browser, hashed in `games.db` | One result |
| Browser-to-browser host | PeerJS id | Lobby row | One room |
| Private room | Shared password, plain text compare | Lobby row, session JSON | One room |
| Display name | Nothing | Sent by the client | Used as the ranked key |
| Operator | `PHASE_ADMIN_TOKEN`, constant-time compare | Environment | Two admin routes |

The game server never sees the Supabase account. Anyone can take any display name, so ranked ratings can be claimed or ruined by anyone. **Accounts on the game server are new design work, not a port.**

### 3.2 What Supabase provides, and what needs a new home

The client code is `client/src/services/cloudSync/` (876 lines) behind an interface, `CloudSyncProvider`. That interface has 11 methods and is the exact seam to replace.

| Responsibility | How Supabase does it | What the replacement needs |
|---|---|---|
| Login with Discord and Google | `signInWithOAuth`, hosted callback | OAuth 2.0 code flow with PKCE, a callback route, an HTTPS client |
| User record | `auth.users` | A `users` table with provider id, label and avatar |
| Session issue, refresh, logout | JWT in local storage, background refresh | A session table and a secure cookie. Simpler than JWTs for one server |
| "Only my own row" | Two row-level security policies | One check in the handler, `user_id = session.user_id` |
| Read and write from the browser | PostgREST over HTTPS with a public key | Three HTTP routes: get revision, get backup, put backup |
| Safe writes from two devices | `upsert_backup` SQL function, compare-and-set on `revision` | The same compare-and-set in one transaction. Return 409 on conflict |
| Tell other devices about a change | Realtime feed on `user_backup_revisions` | A small WebSocket or SSE message with the new revision |
| Database hosting and backups | Managed | Our own database file and a backup job |

There are no triggers, no storage buckets and no edge functions. There is one function, two policies, three grants and one realtime publication.

What is synced is one JSON document: preferences, draft preferences, decks, deck metadata, deck folders, active deck, feed subscriptions and deck origins. Decks are not separate rows. **For Blood, a `decks` table is the better model**, because the server could then load a saved deck by id.

## 4. The Cloudflare parts

**What it does.** The Worker brokers rooms, keeps the public server list, and offers small helpers the browser cannot do itself: TURN credentials, deck import, the AI relay and telemetry.

**Why it is separate.** It runs no games, so it needs no 100 MB card database and no big machine. It sleeps when idle. One global object means one shared lobby. Its README points to a "lobby failover" plan that is not in the repo, so moving off their single VPS was probably a goal too **(all of this paragraph is inferred)**.

**Platform APIs used**

| API | Used for |
|---|---|
| Durable Object, hibernating WebSockets | The one global lobby |
| Durable Object key-value and SQL storage | Snapshot, counters, server list |
| Durable Object alarms | A 60-second sweep |
| Workers KV | Allowlist of trusted servers |
| Analytics Engine | Telemetry events |
| Rate limit bindings (4) | Announce 10, metrics 60, TURN 30, AI relay 120, each per minute per IP |
| Cache API | Deck import |
| `request.cf` | Country and network, for TURN usage |
| Realtime TURN API | WebRTC relay |

Also used elsewhere: **R2** serves card data and the engine WASM, and **Pages** serves the site.

**How the Rust broker fits.** `lobby-worker/broker-wasm` wraps the broker with `wasm-bindgen`. Every call passes JSON strings in and out. The TypeScript shell owns sockets, storage and alarms, and passes in the clock. Random codes come from `crypto` through `getrandom`.

**What is duplicated in TypeScript**, and would disappear with one language on both sides:

- the hello check (`hello-gate.ts`, a twin of `classify_hello_gate`)
- the AI relay (`jev-relay.ts`, a twin of `jev_relay.rs`)
- server directory types (`directory.ts`)

The name filter (`name-filter.ts`) exists only in the Worker. The native lobby has no word filter.

**External services in this path:** Cloudflare TURN, and the public PeerJS signalling server `0.peerjs.com` (`client/src/network/connection.ts:10`). The second one is not under their control.

**For Blood:** a Blood native server can cover all of this without Cloudflare. Only TURN needs an outside service or a `coturn` host. The Worker is only needed to prove Blood's WASM output works in a Durable Object.

## 5. External dependencies: what must exist in Blood

Counting rules: "Uses" is prod code matches of the crate's path or its main types, across the six in-scope crates. Test uses are shown where they matter. Central means the server cannot exist without it.

### 5.1 Rust crates, runtime

| Crate | Version | What it does here | Uses (prod) | Files | Central? |
|---|---|---|---:|---:|---|
| `tokio` | 1.52 | Runtime, tasks, timers, async locks, channels, blocking pool, TCP, signals, stdin | 111 | 14 | **Core** |
| `serde` | 1.0 | Derived encode and decode for every message and saved row | 298 derive or trait mentions, 306 `#[serde]` attributes | 18 | **Core** |
| `serde_json` | 1.0 | All wire and storage JSON. Also raw JSON spans, 35 uses | 122 | 22 | **Core** |
| `axum` | 0.8 | HTTP routing, extractors, middleware, WebSocket upgrade | 29 paths, 20 router calls | 10 | **Core** |
| `tracing` | 0.1 | Structured logs and spans: 147 warn, 109 info, 55 error, 12 debug | 356 | 19 | **Core** |
| `rusqlite` (bundled SQLite) | 0.32 | All server storage: 59 statement calls, 14 transaction mentions | 69 | 2 | **Core** |
| `http` | 1.4 | Header and status types | 13 paths, 47 type uses | 4 | High |
| `rand` | 0.9 | Tokens, room codes, bot choices | 19 | 6 | High (security) |
| `sha2` | 0.10 | State hashes, download checks, stored credentials | 10 | 3 | High |
| `flate2` | 1.1 | Gzip message envelope | 3 | 1 | High |
| `clap` | 4.6 | 20 flags, most with an environment fallback | 23 | 1 | Medium |
| `url` | 2.5 | Checks public, manifest and relay URLs | 13 | 3 | Medium |
| `reqwest` | 0.12 | HTTPS client: data download, AI relay, announce | 8 | 3 | Medium |
| `tracing-subscriber` | 0.3 | Log format, filter, and a custom layer that writes one file per game | 12 | 1 | Medium |
| `tower-http` | 0.6 | CORS and gzip responses | 2 | 1 | Medium |
| `parking_lot` | 0.12 | Short non-async locks | 3 | 3 | Low |
| `futures-util` | 0.3 | Splits a socket into read and write halves | 1 | 1 | Low |
| `thiserror` | 2 | Error enum in `state-codec` | 8 | 1 | Low |
| `tracing-appender` | 0.2 | Daily log files written off-thread | 3 | 1 | Low |
| `minisign-verify` | 0.2 | Checks the signature on the card-data manifest | 1 | 1 | Low |
| `tempfile` | 3 | Safe file replacement (130 test uses) | 1 | 1 | Low |
| `ngrok` | 0.18 | Optional tunnel, off by default | 2 | 1 | Drop |
| `rand_chacha` | 0.9 | Declared by `server-core`, **no uses found** | 0 | 0 | Drop |
| `wasm-bindgen` | 0.2.121 | JS bindings for the broker | 19 | 1 | High for the Worker only |
| `getrandom` | 0.3 | Random source in WASM, configured but not called directly | 0 | 0 | High for the Worker only |

### 5.2 Rust crates, tests

| Crate | What it does here | Uses |
|---|---|---:|
| `tokio-tungstenite` 0.29 | A real WebSocket client for server tests | 94 |
| `tokio` `test-util` | Fake clock for timer tests | 56 tests start with a paused clock |
| `proptest` 1 | Property tests | 3 |

### 5.3 Large pieces hidden behind those crates

These are not named in our manifests, but Blood needs each one or a binding to it.

| Piece | Pulled in by |
|---|---|
| WebSocket protocol (`tungstenite`) | `axum` |
| HTTP/1.1 parser and connection handling (`hyper`) | `axum`, `reqwest` |
| TLS client (`rustls` with `ring`) and root certificates | `reqwest` |
| Brotli decoder | `reqwest` |
| SQLite, about 250k lines of C **(size from memory)** | `rusqlite` |
| International domain names and URL parsing | `url` |

The whole `phase-server` dependency closure is **379 external packages**, counting optional and test ones. The root lock file has 434 packages in total.

### 5.4 The exact feature surface, for the package plan

**JSON derive.** Attribute counts in prod code, single-line attributes only:

| Attribute | Count | Attribute | Count |
|---|---:|---|---:|
| `default` | 260 | `other` (unknown variant fallback) | 11 |
| `skip_serializing_if` | 120 | `borrow` | 11 |
| `tag` | 21 | `deserialize_with` | 10 |
| `rename_all` | 17 | `try_from` | 9 |
| `content` | 15 | `skip` | 9 |
| `deny_unknown_fields` | 15 | `rename`, `transparent`, `into`, `flatten`, `untagged` | 7, 5, 5, 3, 1 |

**Async runtime.** Used: multi-thread runtime with a set stack size, spawn with abort, blocking pool, `select` with priority order, interval with skip-missed-ticks, timeout, sleep-until, async mutex with **owned guards that move between threads**, owned semaphore permits, `mpsc` bounded and unbounded, `oneshot`, `watch`, `Notify`, TCP listener, Ctrl+C and SIGTERM. Not used: `broadcast`, async file I/O, UDP, Unix sockets.

**HTTP server.** Router with path parameters, JSON and query extractors, per-route middleware, body size limit, CORS, gzip, graceful shutdown, WebSocket upgrade with frame limits.

**SQLite.** Prepared statements, bound parameters, transactions, upserts, `PRAGMA`, WAL.

### 5.5 npm packages

The Worker has **no runtime npm packages**. All five are development tools, and the lock file resolves to 94 packages.

| Package | Version | What it does here | Use sites |
|---|---|---|---|
| `wrangler` | 4.113 | Build, local run, deploy, logs, secrets, R2 uploads | 3 npm scripts, 3 CI deploy steps, plus R2 uploads in up to 6 workflows |
| `miniflare` | 4.2026 | Runs the Worker locally in tests | 1 test file |
| `typescript` | 5.9 | Type check | 1 npm script |
| `tsx` | 4.22 | Runs TypeScript tests in Node | 1 npm script |
| `@cloudflare/workers-types` | 5.2026 | Types for the platform APIs | every `src` file that touches the platform |

The card bot has no npm packages at all. It uses Bun's own SQLite, HTTP server, WebCrypto (Ed25519) and test runner.

### 5.6 Python packages in scope

| Package | Used for |
|---|---|
| `PyYAML` | Workflow and packaging checks |
| `numpy`, `pandas`, `scikit-learn` | One script that trains AI weights. Leave in Python |

### 5.7 Command-line tools the build depends on

`cargo-nextest`, `sccache`, `cargo-release`, `cargo-sweep`, `cargo-zigbuild` and Zig, `musl-tools`, `wasm-bindgen-cli`, Binaryen `wasm-opt`, `minisign`, `brotli`, `jq` (55 files), `rg`, `gh`, `helm`, `docker buildx`, `qemu`, `tilt`, `caddy`, `node`, `bun`, `pnpm`, `python3`, `bash`.

## 6. Operations

### 6.1 Signals

| Signal | How |
|---|---|
| Metrics | Hand-written Prometheus text, no client library. 14 metric names: connections, games, drafts, their capacities, disconnects by cause, sent bytes by frame type, discarded frames, refusals, relay results, build info |
| Logs | Text or JSON to stdout, or daily files plus one file per game. Default level `info` |
| Tracing | Spans exist only inside logs. **No OpenTelemetry and no trace export** |
| Client telemetry | Worker to Analytics Engine, with an allowed-events list |
| Dashboard | One Grafana dashboard, 26 panels, all about client health and usage. None for the game server |
| Alerts | **None.** The chart's rule file only records a scaling number |
| Health | `/health` for startup, readiness and liveness. It returns `ok` even if the database is broken |

### 6.2 Shutdown

1. SIGTERM, Ctrl+C or a closed stdin starts it.
2. The server stops accepting connections.
3. After that it saves every live game and every pending draft result.

Open WebSockets are not told to close. Their Helm README says the pod is then killed after 30 seconds. **There is no drain mode**, so a deploy interrupts live games. Players reconnect to the restored state.

### 6.3 Deploy targets

| Target | How | Status |
|---|---|---|
| Site, production | Cloudflare Pages, from `release.yml` | Live |
| Site, staging | GitHub Pages, from `deploy.yml` | Live |
| Lobby | Cloudflare Worker, production and preview | Live |
| Card data, engine WASM | Cloudflare R2, `data.phase-rs.dev` | Live |
| Server image | GHCR, amd64 and arm64, static musl binary | Published |
| Server binaries | GitHub release, 4 platforms in the build matrix | Published |
| VPS game server | SSH deploy job in `release.yml` | **Disabled** with `if: ${{ false }}` |
| Kubernetes | Helm chart with ingress, network policy, optional scale-out and autoscaling | For self-hosters |

The server downloads its card data on first boot from a signed manifest. It checks the signature and SHA-256, takes a file lock and replaces files safely. They measured about 530 MiB of memory at idle for the card database **(their claim, `values.yaml`)**.

### 6.4 Config and secrets

- Config is flags, each with an environment variable. There is no config file.
- Server secrets: `PHASE_ADMIN_TOKEN`, `NGROK_AUTHTOKEN`.
- Worker secret: `TURN_KEY_API_TOKEN`.
- CI secrets: Cloudflare token and account, minisign private key, Supabase URL and public key, release bot token, SSH keys, plus app signing for desktop and Android.

## 7. CI

### 7.1 Shape

22 workflow files, 7 local actions. 54 checkouts and 28 Rust toolchain installs are repeated across jobs, because each job starts from nothing.

| Workflow | Trigger | What it does |
|---|---|---|
| `ci.yml` | PR, merge queue, main | The gate. 18 jobs, see below |
| `deploy.yml` | After green CI on main | Staging site, preview lobby, preview server, server image. 11 jobs |
| `release.yml` | Version tag | Production build and deploy. 10 jobs |
| `nightly-release.yml` | Daily, 09:17 UTC | Bumps the minor version, waits for CI, pushes the tag |
| `shell-release.yml` | Shell tag | Desktop and Android apps |
| `ai-gate.yml` | PR and nightly | AI strength and decision-cost regression |
| `helm-chart.yml` | PR, main | Renders the chart in many shapes, 16 steps |
| `preview-server*.yml` (3), `preview-web.yml` | Called by deploy | Preview server binaries and web image |
| `browser-tests.yml` | By hand | Full browser suite, 8 shards |
| `action-pin-audit.yml` | After CI | Re-checks action pins from the trusted base |
| `coverage-parse-diff-comment.yml` | After CI | Comment on the PR about parser changes |
| `refresh-card-data.yml`, `refresh-feeds.yml` | Daily | Commit refreshed data |
| `cache-janitor.yml`, `clear-caches.yml`, `merge-queue-janitor.yml` | Daily or by hand | Clean up GitHub's caches and dead runs |
| `publish-shell-manifest.yml`, `discord-issue-close-followup.yml`, `gittensor-impact.yml` | Various | Small chores |

**`ci.yml` in detail**

- Rust tests are built once into an archive, then run in **5 shards** with nextest.
- Browser tests run in **8 shards**. A planning job picks none, smoke or full from the changed files.
- One job, `rust-check`, waits for 13 others and is the required check. The lobby-worker, card-bot, frontend and review-tool jobs are not in its list.
- Caches: `sccache` on GitHub's cache, MTGJSON by week, card data by content hash of the engine source.
- Main takes about 55 minutes **(their claim, `ci.yml` comment)**.
- The test-archive job adds 16 GB of swap and limits itself to 2 build jobs, because linking the test binaries runs out of memory.
- `tauri-check` is switched off with `if: ${{ false }}`.

### 7.2 Custom checks that encode project rules

This is the list for the "linter and tooling gaps" section. "Diff-only" means it flags only newly added lines, and old violations stay.

| Check | Rule it enforces | Mode | Where it runs | What Blood tooling needs to replace it |
|---|---|---|---|---|
| `check-parser-combinators.sh` (665 lines, plus 3 Python helpers) | Parser code must use combinators, not string matching. At least 8 pattern families | Diff-only, with ceilings | CI, both hooks | Lint rules on the syntax tree: ban methods by receiver type, ban `match` on string literals, detect repeated shapes. Scoped by folder |
| `check-engine-authorities.sh` (267), which also runs `zone_authority_census.py` (746), `draw_replacement_census.py` (488) and `post_replacement_continuation_census.py` (257) | Zones and keywords change only through one module | Diff-only and full tree | CI | **Compiler:** module-private fields and friend-module visibility. **Lint:** "only these modules may call X", with a written reason to waive |
| `check-resolution-frame-boundaries.sh` (525) | Stack frames only by id, old JSON keys only in one reader | Full tree | CI | Opaque index types in the compiler. A lint that bans string literals outside given files |
| `check-prelowered-ratchet.sh` (151) | A count of old code may only go down | Ratchet | CI, pre-commit | A built-in **ratchet**: baseline file per rule and file, may only fall |
| `detect-residue-discards.py` (857) | Do not ignore a parser's leftover text | Ratchet | Inside the parser gate | Must-use results, with data flow. Best done as a compiler warning |
| `check-legacy-quantity-callsites.sh` (120) | No new calls to old functions | Diff-only | Tilt only | `@deprecated` plus "new uses fail, old uses pass" |
| `check-test-card-data-load.sh` (139) | Tests must not load the 90 MB card file | Diff-only | CI | "Ban this call in test code", with a waiver comment |
| `check-cr-citation-anchors.sh` (302) | Comments cite rule numbers, never line numbers | Full tree | CI, pre-commit | Lint rules that can read comments |
| `check-skill-doc.sh` (309) | A document must match the parser source | Full tree | CI | Doc checks: symbols named in docs must exist |
| `check-interaction-bindings.sh` | Generated TypeScript types are current | Generate and compare | CI, Tilt | Generated files as task outputs, with a "stale" check |
| `check-protocol-version.mjs` + `protocol-versions.mjs` (378) | A wire change needs a change record. Constants must come from the generated file | History and full tree | CI, client scripts | A **schema diff** of public message types against the base branch. This is stronger than their check, which trusts the author to notice |
| `cost_walk_carrier_census.py`, `draw_replacement_census.py` | A shape must not appear in generated card data | Data check | CI | Plain tests over a data artifact. No linter needed |
| `coverage-regression-check.sh` (442) | No card may stop being supported | Compare with main | CI, pre-push | A task runner that can fetch the base branch's artifact |
| `check_action_pins.py` (155) | Every action is pinned to a commit | YAML walk | CI, plus a trusted re-run | YAML lint. Existing tools such as `zizmor` cover it |
| `check_media_plugin_packaging.py` (627), `check_desktop_platform_matrix.py` (78) | Two config files agree | Cross-file | CI | One source of truth that generates both files |
| `helm-chart.yml` assertions (4 shell tests) | Chart renders the right shapes and refuses bad ones | Render and grep | CI | Ordinary tests. Goes away without Kubernetes |
| `probe-pin` crate + `probe-pin/engine-census.toml` | A test must really fail when the code it guards is broken | Mutation | Tilt, Linux only | **Targeted mutation testing** in the test runner |
| AI gates | AI play and cost do not regress | Paired seeds against a baseline | PR, nightly | Benchmarks with stored baselines and tolerances |
| `bandwidth_budget_tests.rs` | Message size stays within 1 to 2% of a stored budget | Stored baseline | Rust tests | Same: a baseline test helper |

Not wired to CI as far as I can see: `prior_target_binding_census.py` (891 lines), `cr733_mutation_census.py` (887) and `audit-resolution-face-casting.sh` (1,092). They look like one-off research tools.

**What the list says.** Most of these scripts are regular expressions standing in for five features:

1. **Custom lint rules on a typed syntax tree**, written in the repo, scoped by path.
2. **Baselines and ratchets:** old violations are allowed, new ones fail, the count may only fall.
3. **Waivers with a required reason**, which can be listed.
4. **Dependency and visibility rules** between modules and packages.
5. **Checks against the base branch:** new lines, changed schemas, changed artifacts.

They wrote about 650 lines just to work out "which lines are new" (`added-lines.py`, its shell wrapper and its tests). A linter with that built in removes the most code.

### 7.3 Review and triage tools

These run the project, not the product. They do not belong in Blood Moon.

- `pr_review.py` (5,022 lines), `pr_flow_metrics.py` (1,616) and a dashboard: agent-assisted pull request review.
- `.coderabbit.yaml`: instructions for an AI reviewer. One main reviewer owns every file in `CODEOWNERS`.
- `sync-bug-reports.ts` (1,463) and `triage/`: pull Discord bug reports into GitHub issues. `triage/` itself holds only a README.
- `.oss-scanner/`: a threat model and a Docker image for an outside security scanner. The threat model is a good, short list of trust boundaries and worth reusing.
- `scripts/card-bot`: a Discord bot for card lookup and finding games. It pre-mints a room code that the game then claims.

### 7.4 Release process

1. Each day `nightly-release.yml` runs `cargo release`. It bumps the minor version in 5 files, makes one commit and waits for CI on it.
2. It pushes the tag. `release.yml` starts from the tag.
3. Card data, WASM and the site are built. Data and WASM go to R2 under content-hash names.
4. Server binaries are built: Linux as static musl with Zig, plus macOS and Windows.
5. The server binaries and the data manifest are signed with minisign.
6. The GitHub release is created. Production Pages deploys only after that.
7. The lobby Worker deploys on its own path, from the same tag.

Desktop and Android apps have their own tag and workflow.

## 8. Dev loop

### 8.1 What developers run

- **Tilt**: 25 resources. By default it builds WASM, runs the web dev server and the lobby worker, and generates card data and draft pools. Server, tests, lint, desktop and HTTPS are opt-in groups.
- **24 cargo aliases**, mostly card and AI tools.
- **pre-commit**: 3 script checks. **pre-push**: format, clippy, parser tests, AI tests, a full card-data build and the web lint. It is heavy **(inferred, not timed)**.
- `scripts/tilt-wait.sh` (289 lines) lets an agent wait until a resource has finished building the **current** code. It exists because "green" in Tilt may be stale.
- `scripts/setup.sh`: first-time setup.

### 8.2 Build graph

```
protocol/*.json ──► Rust constants (build.rs)      ──► lobby-broker, server-core
                └─► TypeScript constants (node)    ──► client, card-bot

phase-ast ─► phase-parser ─► engine ─┬─► phase-ai ─┬─► seat-reducer ─┐
                                     ├─► draft-core ┤                 │
                                     ├─► lobby-broker                 ├─► server-core ─► phase-server
                                     └─► state-codec                  │
                                                                      │
engine, phase-ai, phase-llm, seat-reducer, state-codec ─► engine-wasm ─► client
draft-core, engine, phase-ai, phase-llm                 ─► draft-wasm  ─► client
lobby-broker ─► broker-wasm ─► lobby-worker

MTGJSON download ─► oracle-gen (engine) ─► card-data.json ─► coverage, audits, client, server
set files        ─► draft-pool-gen      ─► draft-pools.json ─► server, client
Scryfall bulk    ─► image maps          ─► client
engine types     ─► interaction-bindings ─► TypeScript types
git commit       ─► server-core build.rs ─► build id used to match rooms
```

Two consequences:

- `engine` is under everything. Any engine edit rebuilds the server, both WASM modules, the broker, the lobby worker and the card data.
- `lobby-broker` depends on the whole engine only for a few config types. The lobby Worker therefore watches 19 paths, including the parser.

### 8.3 Codegen steps

| Step | From | To | Committed? |
|---|---|---|---|
| Protocol versions | `protocol/` | Rust and TypeScript constants | No |
| Token catalogue | `known-tokens.toml` | JSON embedded in the binary | No |
| Build id | git | `PHASE_BUILD_COMMIT` | No |
| Interaction types | Rust types | TypeScript | Yes, checked in CI |
| WASM bindings | `.wasm` | JS and `.d.ts` | No (inferred) |
| Card data, draft pools, coverage | MTGJSON | JSON files | Large ones no, small catalogues yes |

### 8.4 Real monorepo-tool needs

| Need | Evidence | Verdict |
|---|---|---|
| Content-hash cache for expensive generated data | Two hand-made hash scripts: `engine-source-hash.sh` and the `cardgen-cache-key` action | **Real** |
| A single list of inputs per task | The input list is written three times: Tilt, the hash script and the CI key. The Tiltfile warns that a mismatch gives a false green | **Real, the clearest pain** |
| Task graph across languages | WASM, card data, client and Worker build order is spread over Tilt, npm scripts and workflows | **Real** |
| "Is this output fresh?" | `tilt-wait.sh`, and separate target folders so builds do not block each other | **Real** |
| Generated inputs | `protocol:generate` is prefixed to 8 or more npm scripts by hand | **Real** |
| Affected-only tests | `browser-gate.mjs` picks the browser tier. Rust tests always all run | **Real, but limited:** most edits touch the engine, so most things are affected |
| Remote cache shared by CI and laptops | `sccache` in 3 jobs, plus GitHub caches with their own janitor | **Useful** |
| Test sharding | 5 Rust and 8 browser shards | **Real** at this test count |
| Run once, reuse | Card data is built or restored in 5 workflows | **Real** |
| Long-running dev processes | Tilt | **Useful**, a small process runner is enough |
| Version bump in several files | `cargo release` with regexes over 5 files | Goes away with one version source |

## 9. The smallest vertical slice

Goal: two browsers, real accounts, one saved deck each, one game, server decides everything.

**Included**

| Area | Minimum |
|---|---|
| Routes | `GET /health`, login start and callback, `POST /logout`, `GET /me`, `GET`, `PUT /decks/{id}`, `GET /decks`, `GET /ws` |
| Login | One OAuth provider, or email and password. The cookie is checked at the WebSocket upgrade |
| Client messages (8) | `Hello`, `CreateGame { deck_id }`, `JoinGame { code, deck_id }`, `Action`, `Interaction`, `Reconnect`, `Concede`, `Ping` |
| Server messages (11) | `Hello`, `GameCreated`, `SessionAttached`, `GameStarted`, `StateUpdate`, `ActionRejected`, `OpponentDisconnected`, `OpponentReconnected`, `GameOver`, `Error`, `Pong` |
| Tables (4) | `users`, `auth_sessions`, `decks`, `games` (state as JSON, revision, status) |
| Rules | Seat comes from the account, not a token. State filtered per player. Exact version match |
| Limits | 64 KiB in, 30 messages/s, connection cap, 120 s reconnect grace |
| Operations | JSON logs, save on shutdown, restore on start |

**Left out:** public lobby, spectators, AI, drafts, tournaments, ranked, takeback, WebRTC, TURN, delta codec, gzip envelope, admin routes, directory, telemetry, Worker, Helm, Discord.

**What Blood must have for this slice**

1. TCP listener, HTTP/1.1 server and router. TLS can sit in a proxy.
2. WebSocket server with ping, close codes and frame limits.
3. JSON with tagged unions, optional fields and defaults.
4. Tasks, timers, an async lock, bounded channels and select.
5. A way to run a long CPU job without blocking the sockets.
6. SQLite with transactions.
7. Secure random numbers, SHA-256, and constant-time compare.
8. An HTTPS client for OAuth, **or** a password hash such as Argon2. The password hash is much less work.
9. Structured logging and SIGTERM handling.

**Build order that keeps it testable (my suggestion):** the lobby broker core first, because it is pure; then JSON and message types; then WebSocket echo; then SQLite and accounts; then one game with a stub engine; then the real engine.

Without the delta codec and gzip, a two-player update could be tens of kilobytes, going by the 67.8 kB four-player average. That is fine for a slice.

## 10. The traps

Ordered by how much they can hurt.

1. **The engine shares the process, the stack and the types.** The server clones whole `GameState` values for undo, saves and each viewer. It needs 32 MiB stacks. If Blood cannot set stack size per thread, or has no cheap structural sharing, this fails under load, not at compile time.
2. **Cancellation and ownership.** The design moves a held lock and a permit into a worker thread and back. Correctness depends on destructors running at the right time: `ConnectionSlot`, `Admission`, `PendingWrite` and permits all release on drop. Blood needs deterministic cleanup that also runs on cancel and on panic.
3. **`select` with priorities.** Socket code relies on ordered `select` and on knowing which operations are safe to cancel. A runtime without that gives rare hangs that tests miss.
4. **Lock order.** Eight tiers, 171 sites, no checker. Do not port it. One task per game that owns its state, with a mailbox, removes most of the problem. That is a redesign, so plan it as one.
5. **JSON compatibility.** Saved games, browser messages and the TypeScript types all depend on exact serde output. Unknown-variant fallback, defaults and raw spans are used widely. If Blood owns both ends, choose a new format early and skip compatibility with phase entirely.
6. **The delta codec needs byte-exact, deterministic JSON.** It hashes the encoded bytes. Native and WASM builds must produce identical output, including number formatting and map order.
7. **Version churn.** 532 full-game bumps mean almost every engine change breaks the wire. The cause is that the whole engine state is the message. A separate, smaller view type would cut this. It is also the fix for the missing "filtered" type in section 1.7.
8. **Panic isolation.** The server is built to unwind so that a panic in one task does not stop the others (`Cargo.toml`, `server-release`). Rules engines do hit unexpected states. Blood needs task-level failure isolation, or one bad card ends every game.
9. **SQLite is C.** Blood needs a C interface or a complete binding, linked statically, on every target.
10. **Testing async code.** 56 `phase-server` tests start with a paused clock, and a 1,453-line hook file (`socket_test_hooks.rs`) stops sockets at exact points. Blood needs a controllable clock and scheduler from day one. Adding them later is painful.
11. **Accounts do not exist here.** Nothing to port for login, sessions or ownership of ratings. Design them, and do not copy the plain-text tokens and passwords.
12. **Two shells for one core.** The broker works because time and randomness are passed in. Any Blood library meant for native and WASM must follow that rule from the start.
13. **Cloudflare limits**, if the Worker is ever ported: one value under 8 MB, no threads, and a cold start that includes the engine's types.
14. **Hidden features.** Click contests, spoken payments, drafts with retry receipts, and hosted tournaments each cut through `main.rs`. Check each against the plan before promising feature parity.

## 11. Not determined

- WASM size of the broker or engine at this commit. A crate comment says a stub was 404 KB raw.
- Real load: players, games at once, memory per game, latency.
- What still runs on the VPS. The deploy scripts and nginx file exist, but the release job is disabled.
- Whether the official Supabase project has settings beyond `schema.sql`, such as redirect lists or email rules.
- Full transitive use of each dependency. Counts are for direct use in scope.
- The exact set of multi-line `#[serde]` attributes. The count covers single-line ones only.
