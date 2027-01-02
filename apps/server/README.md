# server

Two people play our rules engine from two browsers. It has accounts, saved decks, private rooms by link, and the rooms themselves.

> **For development only.** Blood is pre-alpha, and its cryptography is unaudited. So is [blood-oath](https://github.com/baronunread/blood-oath), which does the accounts, and its authors say that it isn't for real users. No real user data, and no public address unless a password is in front of it.

## Run it

First build the page and its card files, as in [`apps/table`](../table/README.md#start-it). Then, from the root of this repository:

```sh
blood build server.main -o dist/server --release --lto thin
blood run table_dev.main -- build
prlimit --core=0:0 dist/server dist/data.db dist/cards.json dist/table letters=keep
```

Open <http://localhost:8790>, choose "Against someone" and make an account. You get a link for the other player. To play against yourself, open it in another browser, or in a private window.

It listens on this machine only. It starts in under a second: it reads all 36,354 cards and keeps those that the engine can play. Run it without arguments to see every option.

`letters=keep` is for development. There is no mail here, so the page fetches the link that confirms an account from `/api/dev/letter`. **Whoever can reach the server can then sign in as anyone.** Without it, letters go to the terminal.

**Behind a proxy** with HTTPS, give it `origin=https://example.com`, the address that players see. Links and cookies use it. Give it `proxy=HEADER` too, or the limits for one address count all visitors as one.

## The API

JSON, typed with `@derive(http.Api)` in [`api.blood`](api.blood). The types are in [`duel.api`](../duel_api/api.blood), and the page uses the same ones. Everything that changes something needs our own `Origin` and `Content-Type: application/json`.

| Request | What it does |
| --- | --- |
| `POST /api/auth/sign-up/email`, `/sign-up/confirm`, `/sign-in/email`, `/sign-out` | blood-oath's own |
| `POST /api/auth/password/change` | blood-oath's too: `{"currentPassword", "newPassword"}`. It wants a sign-in of the last 15 minutes, so the page signs in once more with the password it was just given |
| `POST /api/auth/recovery/codes` | `{"password"}`. Eight new codes, which are never shown again. The old ones open nothing any more |
| `POST /api/auth/recovery/use` | `{"email", "code", "password"}`. Sets this password and ends every session |
| `GET /api/me` | Who is signed in, and how many codes they have left |
| `GET /api/decks`, `POST /api/decks` | `{"name", "cards"}`, and `cards` is a list such as `4 Lightning Bolt`. Answers 422 with the name of every card that can't be played, and why |
| `POST /api/decks/{id}/delete` | |
| `POST /api/rooms` | `{"deck", "clock"}`. `clock` is `{"minutes", "seconds"}`, up to 180 and 300, or missing. Gives a `ticket` for seat 0, an `invite`, and the whole `link` for the other player |
| `POST /api/rooms/invited` | `{"invite"}`. What a link leads to: the clock, and whether both seats are taken |
| `POST /api/rooms/{id}/again` | `{"yes", "deck", "begin"}`, after the game. When both have said yes there is another room, and it starts. Both hear of it over the WebSocket |
| `POST /api/rooms/join` | `{"invite", "deck"}`. Gives a `ticket` for seat 1, and the game starts |
| `GET /api/rooms` | This account's games that are not over |
| `POST /api/rooms/{id}/seat` | A new ticket for a seat of this account, on another device |
| `GET /live` | The WebSocket |

A deck has 40 to 250 cards. The rule of four copies isn't checked. Lists and card records are read by [`apps/decks`](../decks), as in the page.

## For a page: `duel.client`

[`apps/duel_client`](../duel_client/table.blood) turns a ticket into a table: it gives `seat.View` and takes `rules.Answer`. The top of the file shows the few calls it needs. Besides the view there is one more thing, `Table.record(card)`: what a card number in the view means, as the JSON that `import.card` reads.

- `.Changed` comes once for each change of the game, in order, so a page can show them one by one.
- `answer` checks against the question first. It returns false while the last answer is on its way.
- `.Times` is what both have left on the clock, and `.Next` says who wants to play again, and in which room they do.
- `take_back` takes back a spell while it is being announced. `give_up` works at any moment.
- `counter_name(kind)` says what a kind of counter is called.

[`apps/table/seated.blood`](../table/seated.blood) is the page that uses it.

## What a player can find out

Only `seat.View` leaves the engine, and only to its own seat. Numbers can tell something too, so:

- **No seat gets the engine's numbers for cards.** Each has names of its own ([`names.blood`](../../engine/seat/names.blood)). A card that goes to a hand or a library is hidden from the other player, so it loses its name there, and gets a new one when it is seen again. How often it had moved is counted from then on. The names are in the game's save, so an open page can go on after a restart.
- Each deck is shuffled with the system's randomness before the engine gets it.
- Both decks share one book of cards. It always has 256 places (more only for decks that need it), the cards are in random ones, and the rest are blanks. The same goes for the numbers of abilities. Kinds of counters are counted in the order in which a seat sees them.
- A card's record is sent when its number is in the seat's own view for the first time.
- The seed is random and stays in the database.
- **The clock says whom the game waits for.** Everyone knows that anyway: it is them, or it isn't. **The note about another game** is the same for both, so it holds who said yes and the number of the next room, and never a deck.
- A card can make a player show their hand. Only then, and only while the question is open, is a card of the other hand in a view.

[`listen.blood`](../duel/listen.blood) keeps every byte that both seats get in a whole game and compares it with the real game. It also remembers every name, as a player with a perfect memory would. [`hidden_tests.blood`](../duel/hidden_tests.blood) does this with made-up cards, also with three players of whom one gives up, and plants ten kinds of leaks, which are all noticed. `lab listen` does it with real decks, most of them full of cards that search, scry, discard at random and return cards to hands:

```sh
blood run --release lab.main -- listen dist/table/cards 0 300
```

## Passwords

There is no mail, so a code takes the place of a letter. [`recovery.blood`](recovery.blood) has two routes of its own under blood-oath's, with the same check for other sites and the same threads. A code is 80 random bits, and only its hash is kept. When one is used, the server asks blood-oath for a reset letter, opens it itself and sets the new password with it. So no password passes through our code into the database, and every session ends as after any reset.

After five wrong codes for one address each further try has to wait longer, up to five minutes. Three resets a day are free too. After that each has to wait longer, up to an hour.

## Limits

| | |
| --- | --- |
| Games of one account at a time | 20 |
| A wish to play again | 10 minutes. Then the other player has most likely left |
| Memory of a worker | 1 GB of address space |
| Things in one game: cards, tokens, abilities on the stack | 1,000. Then it is a draw |
| One answer | 3 seconds |
| Connections from one address | 64, when `proxy=` names the header that has it |

The others are in [`packages/rooms`](../../packages/rooms/README.md#the-server).

## Numbers

Release build, workstation, one machine for everything, 4 workers, random players with random decks of real cards.

| | |
| --- | ---: |
| From a click's answer to its news at the real page, through a proxy, median and 99th percentile | 1.1 to 2.1 ms and 10 to 22 ms. It includes the page's own painting |
| 400 games at once at full speed, 40 connections broken every second | 26,000 answers and 43 whole games a second. With 200 games, a busy machine and today's engine: 17,000 and 30 |
| Server memory during that | 110 MB, and 11 to 13 MB for each worker |
| 2,000 quiet connections, each with a ping every two seconds | 0.8% of one core |
| Until the other player hears that somebody's network went silent | 5.7 to 7.2 s in seven runs. It can be up to 8 |
| Memory of a game that is loaded | 208 kB in a worker, about 25 kB in the server with both players connected |
| Memory of a game at rest | its save: 2.5 kB at the start and up to 3.1 kB in 20 games. The worker uses the 208 kB for other games |
| Server killed and running again | 0.8 s |

[`load`](../load) measures the server again, and every night on GitHub. Its numbers of today are in [the report on speed](../../docs/metrics/performance.md#one-small-server).

The other scripts are in `~/projects/reference/blood-moon-spikes/`, outside the repository because they are JavaScript. Those of `server/` that sign up at the page, `browsers.mjs` and `first.mjs`, are older than the recovery codes and don't know that screen. The ones of `clocks/` take their place.

| Script in `clocks/` | What it shows |
| --- | --- |
| `bun walk.mjs SEED` | Chrome against Firefox: codes, a clock, a silent player, a killed server, playing again with another deck, a new password, a used code. 45 seconds |
| `bun faults.mjs 3 SEED` | Whole games with a clock, by clicking, while connections break, pages are loaded again, and the server and its workers are killed. They play again after each. About a minute |
| `bun late.mjs`, `bun nobody.mjs` | A player lets their time run out; everyone leaves, and the game ends by itself |
| `bun one.mjs chrome SEED KIND` | Games on one screen with decks of the engine's newest cards |
| `bun hunt.mjs 40 80 KIND` | Robots look for answers that break the engine |

| Script in `server/` | What it shows |
| --- | --- |
| `bun browsers.mjs 4 SEED` | Chrome against Firefox at the real page, all by clicking. Connections are killed, the network goes off, pages are loaded again, the server is killed, workers are frozen and killed, and a player gives up. About a minute; run two with different seeds side by side |
| `bun first.mjs` | Two new accounts, a link, and one game, with pictures |
| `bun kill.mjs 60 15` | SIGKILL at 15 random moments. No answer that a player was told about is lost |
| `bun idle.mjs 1000` | Memory and quiet connections |
| `bun api.mjs` | The API from outside |
| `bun readme.mjs REPO` | The example in the README of `rooms`, built from its text |

## Missing

- Spectators.
- Mail. A real app gives blood-oath a mailer, and then a letter can do what a code does here.
- A page for more than two players. The engine, `rooms` and `duel` can do it.
- One server process, for all rooms.
