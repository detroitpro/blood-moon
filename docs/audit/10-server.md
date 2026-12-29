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
- **Fixed since:** an object kept its number for the whole game, so a card that was seen and went back to a hand or library was recognised when it was played again. Now each seat has names of its own, and a hidden card loses its name ([`names.blood`](../../engine/seat/names.blood)). In 1,050 games with real decks 79,552 cards came back, and none could be recognised. A view takes 0.35 µs instead of 0.15 µs for it, with a small board.
- **Fixed since:** a player can give up at any moment (`Game.give_up`). With more than two players the others would have to go on (CR 800.4a), so there it was still refused. Since then they do go on: see below.

## Since the table plays over it

- **A list of what to keep gets old.** The server kept twelve fields of each card record. The engine had learned to read four more, so modes, kickers, loyalty and "enters tapped" were silently lost in online games. Now everything is kept except a list of what nobody reads, and `lab shelve` compares both for all 12,123 cards.
- **A click can hit something that wasn't there when the player looked.** "Back to the decks" appeared where a pass button had been, at the moment the game ended. It ignores clicks for its first second now.

## Clocks, playing again, passwords, silence

Added on 2026-12-29, with today's engine and its 15,532 cards.

### Decisions

- **The room counts, and the game doesn't know.** A game only says whom it waits for and whose turn it is. So the engine has no clock, and any other game gets one with three small functions.
- **Time stands while the server works.** It stops when an act arrives, not when it is done. An act that is here before the time is up counts.
- **The extra time belongs to whoever's turn begins**, not to every decision. Magic asks for hundreds of decisions, and passing quickly would earn time.
- **A minute of grace for the whole game**, not for each drop. Otherwise pulling the plug would be a way to think longer.
- **A restart gives time back.** What a player has left is written with each act, in the same row. What they used since then is lost, and lost in their favour. Everyone has a minute to come back before their grace starts.
- **A game with a clock always ends**, also when both have left for good. The server looks for such games when it starts.
- **"Not connected" is not "hung up".** After 5.5 seconds without an answer to a ping the others are told. The connection stays for 25, so being wrong costs nothing: the word disappears again. That is why it can be this fast without false alarms.
- **Another game is another room.** The old one only gets a note that says where. So nothing of the old game can be in the new one, and a page that was closed finds its way from the old link.
- **Codes instead of letters**, eight of them, shown once. They go through blood-oath's own reset and its own way to add routes.
- **An old game can still be read.** What is written down has more fields now, and the form from before is understood too.

### What testing found

- **A revealed hand broke the page.** The cards were in the player's own hand and in the question at once, and the page finds a card by its name. A test now looks for that after every step of whole games.
- **A step limit made the server slow.** One function in `duel` had a limit on its steps, and then the whole program counts every step. The server took four seconds to start instead of one. The engine's own branch had found it as well.
- **A robot found an attack with 78 creatures** that went over that limit three times, and the game was closed. Without the limit the same attack takes 20 ms.
- **Nobody could play a Saga**, although the rules know them: the reader refuses the first lore counter in every record.

### Leaving with more than two players

Everything the player owns leaves the game (CR 800.4a), and what was half done starts again from the last safe point without them. So a spell that somebody was announcing is back in their hand, and a question about something that resolves is asked once more. The alternative was to go on in the middle of a rule with a player who isn't there. Not done: a card of another player that came onto the battlefield under their control should go into exile, and goes to its owner.
