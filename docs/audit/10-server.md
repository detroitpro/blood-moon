# Audit 10: the game server

Blood 0.0.26, on the workstation. Phase 3's server half: [`packages/rooms`](../../packages/rooms/README.md) and [`apps/server`](../../apps/server/README.md). The numbers and the scripts are in those two files.

## What was asked, and what happened

| | |
| --- | --- |
| Two browsers finish a game with a refresh and a dropped connection | 20 games, Chrome 158 against Firefox 162, with about 65 broken connections, outages and reloads, a killed server, a frozen worker and a killed one |
| Restarting the server loses nothing | Killed with SIGKILL at 15 random moments during 60 games: no player had been told about an answer that was gone |
| A crash costs one answer in one game | An endless loop, all the memory there is, a frozen process and a killed one |
| No player is sent what they shouldn't know | Every byte of 48 random games compared with the real game, and eight planted leaks noticed |

## What testing found

The page's client was run against the real room with everything between them going wrong at random (`world_tests.blood`). All of these were our mistakes, and are fixed:

1. **A refused move could count later.** It was sent again after a drop, and the copy arrived when the game was ready for it. Now each number gets one answer, yes or no.
2. A view that waited for the network was labelled with a newer position than it had.
3. A refusal that nobody heard was forgotten in a restart, so the page thought that the move counted.
4. A page that was loaded again while its move was being played could send a second one with the same number.
5. **A page could answer a question that was already gone**, in the moment between the welcome and the new view. Robots found it, as three refused answers while the server was killed again and again.
6. The same, when the connection broke once more in that moment. Two refused answers in one browser run led to it, and only a stricter random world showed why.

The example in the README found one more: players heard that the game was over before they saw the last view.

## Decisions

- **The room is a state machine without sockets, clock or database.** That is why it could be tested like this.
- **One loop owns all rooms and connections, and one task each worker.** No locks. Everything that finished in one turn is written in one transaction, and only then told.
- **A move is a number and some bytes, one at a time for each seat.** No queue of moves: a game that asks questions doesn't need one, and it would make refusals ambiguous.
- **Positions are kept, the feed isn't.** After a restart a page that missed something gets one whole view.
- **The worker gets everything it needs with the game:** both decks' records, about 41 kB in the database. It has no files, no network and nothing in its environment.
- **Ability numbers leak too.** The brief named object and card numbers. The numbers of abilities and triggers also count through both decks, so the book is padded for all three.
- **No IndexedDB in the client.** Loading the page again costs one whole view, and nothing on the page can be out of date.

## The engine

- **Fixed, with a test:** a player could tell which cards the other one had sent back in a mulligan, because those had changed zones more often (`Card.incarnation`). In 40 games it was right 25 times out of 25. A shuffle now makes all cards in the library alike.
- **Not fixed:** an object keeps its number for the whole game. A card that was seen and goes back to the hand or library is recognised when it is played again. Giving cards new numbers when they are shuffled would solve most of it.
- There is no way to concede. A player who leaves blocks the game.
