# The table

A web page for a real game of Magic. One person plays both seats, with the rules engine inside the page and no server behind it. Or two people play over [the server](../server), each at their own screen.

## Start it

You need [Blood 0.0.26](https://github.com/anomalyco/blood), Clang 16 or newer, and Chrome or Firefox. From the root of this repository:

```sh
curl --create-dirs -o dist/cards.json https://data.phase-rs.dev/card-data-18cd98e658b6572c.json
blood run --release lab.main -- shelve dist/cards.json dist/table/cards
blood run table_dev.main
```

Then open <http://127.0.0.1:8080>. The first command fetches phase's card file (102 MB), the second spreads it over 256 small files, and the third builds the page, serves it and builds again when you change something. `dist/` is ignored by git: card text never goes into the repository.

`blood run table_dev.main -- build` builds a small version once. `dist/table` can then be served by any static file server that sends `.wasm` as `application/wasm`.

## Play

Choose two of the nine decks, or paste your own (`4 Lightning Bolt`, one card to a line). A deck with a card the engine can't play says which one and why.

The box at the lower right always says who decides and what. Light around a card means you can choose it. Click it, or use the keyboard:

| Key | |
| --- | --- |
| Arrow keys, Tab, Enter | Go to a card, go to the next thing you can choose, choose it |
| P | The large button: pass, pay, done |
| F, E | Pass until something happens, or until the end of the turn |
| N | No, no more targets, or mulligan |
| V | See the table behind the cards of a question |
| / | Find a card in your library |
| Esc | Take back a spell that isn't paid, or close what is open |
| M | Everything else, and the settings |

You are only asked when you can do something besides passing. F and E stop at your own main phases, when you can attack or block, and when the other player puts something on the stack. Your own spells resolve without asking; a setting changes that.

The game is saved after every step. Close the tab, even in the middle of a spell, and go on later.

### Against someone

When the page comes from the [game server](../server/README.md#run-it), it also offers "Against someone". Make an account, choose a deck, and send the link you get. Whoever opens it chooses a deck too, and the game starts.

Your side is always below, and the table never turns. The page says when the other player isn't connected. Close it, load it again or lose the network: the game waits, and the page's address leads back to it. You can give up in the menu at any moment.

**Card pictures** are off. When you turn them on, the page loads them from Scryfall's image host. A request holds the number of a printing and nothing about you or this project. A picture is loaded once and kept by your browser.

## How it is built

| Package | What it does |
| --- | --- |
| [`table_ui`](../table_ui) | Everything you see: painter, a widget for each question, automatic passing, keyboard. It gets a `seat.View` and gives back a `rules.Answer` |
| `table` | Connects it to a game: an engine in the page with the card files and IndexedDB, or the server |
| [`decks`](../decks) | Deck lists, the ready-made decks, and the card files |
| [`table_site`](../table_site) | Writes the HTML and CSS |
| [`table_dev`](../table_dev) | The build, on [`webdev`](../../packages/webdev) |

**The seam.** `table_ui` doesn't have the package `game` among its dependencies, so it can't touch the game, and the compiler checks that. The page fills `Table.views[n]`, calls `Table.show`, and takes what the player wants with `Table.take_want`. Views come from a `seat.Eye`. The cards in them have names that only that seat uses, so an answer goes back through the same `Eye`. [`playing.blood`](playing.blood) does that with an engine in the page, and [`seated.blood`](seated.blood) with a seat on the server. A table with `me` belongs to one player. [`lobby.blood`](lobby.blood) is everything before a game on the server.

**A new question in the engine** doesn't compile until it has a widget. `widget` in [`choice.blood`](../table_ui/choice.blood) decides which, and three more functions name every question: `offers` (what can be clicked), `Choice.done` (the answer) and `Table.asks` (the words). When one of the widgets fits, that is all.

| Widget | For |
| --- | --- |
| `Pick` | Clicking cards, permanents or players where they are. Cards that aren't on the table open in a tray |
| `Lines` | A list of texts in the prompt. **It always works:** put the texts in `Table.lines` |
| `YesNo`, `Number` | Two buttons; a number, by steps, by typing or at once |
| `Sides` | Cards on two sides: scry, surveil, "take one of these" |
| `Plays`, `Pay`, `Block`, `Whom`, `Assign`, `Order` | One question each |

A search shows equal cards as one stack, sorted, and a field finds a card by name, type or text.

## Test

```sh
blood test apps/table_ui      # random players play whole games with clicks alone
blood test apps/table         # saves, loading cards, and two pages over a room that breaks at random
```

## Limits

- Two players.
- "Take one of these" doesn't say where the other cards go, because the question doesn't.
- A trigger that another one starts ("when you do") shows the whole text of its card.
- A card number in a view means something only with the same decks read in the same order.
- The page says that a player who loses the network isn't connected only after 25 seconds, when the server gives up on them. When a connection breaks, it says so at once.
- Not tested: Safari, touch, and real screen readers.
