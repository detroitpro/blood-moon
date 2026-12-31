# 0008: Loops that end the game, and loops that a player shortens

**Status:** proposed. Nothing is built.

## What it is about

A position can repeat for ever. The rules know three cases:

| Case | Rule | Today |
| --- | --- | --- |
| Only mandatory actions repeat | The game is a draw (CR 104.4b, 733.4) | Players pass priority for ever. The engine never hangs, because each round asks somebody |
| A player can repeat something as often as they like | They name a number, and the others may stop it earlier (CR 733.2) | Every round is played by hand |
| Several players keep the position going with choices of their own | The active player has to choose something else (CR 733.3) | Nothing happens |

One narrow case is done: a state trigger that never finds a target ends the game in a draw. Four examples of the official rules wait for this decision (231 to 234 in the [audit](../audit/12-rule-examples.md)).

## Step 1: mandatory loops

`Game` counts how many answers in a row were a pass or had only one possibility. Any real choice sets the count to zero. Nothing else happens until the count is high, for example 60 for each player.

From then on the engine keeps a fingerprint of each position in which the active player gets priority: everything the rules can see, without the timestamps and the running numbers of objects. When the same fingerprint comes a third time, two full copies are compared. If they are equal, and nobody had a choice in between, the game is a draw.

- **Ordinary games pay** one addition and one comparison for each answer. The fingerprints cost only games that are already in a long quiet stretch.
- **Work (estimates here and below):** about 200 lines, most of them for comparing two positions while object numbers differ. About eight tests.
- **Risk:** a draw that comes too early ends a real game. So a position that differs in anything, also in life totals or in the size of a library, never counts as the same one. A loop that changes a number either ends by itself or goes on, and players can agree on a draw.

## Step 2: "I do this a thousand times"

A player who has just played a sequence can ask for more rounds of it. The engine then plays the recorded answers again as the same players would, up to the number they named. It stops at once when a question or its possible answers differ from the recorded round. Every other player is asked first, and may name an earlier round (CR 733.2b).

Because each round is really played, no new rule is needed, and nothing can go wrong that couldn't go wrong by hand. One answer takes about 40 µs in our replays, so a thousand rounds of ten answers take about 0.4 seconds. A million rounds would take seven minutes, so the number has a limit.

- **Ordinary games pay nothing.** The answers since the last safe point are kept already. The recording begins when the player asks for it.
- **Work:** about 400 lines in `game`, two questions, and a small panel on the page. About ten tests, one of them for what each player sees while rounds are repeated.

## Step 3: fragmented loops (CR 733.3)

This needs step 1 without its condition that nobody had a choice. When a position repeats and several players made choices, the first of them in turn order has to answer differently. That takes a list of answers which are no longer allowed, for each question of the loop.

- **Work:** about 200 lines more, and it is easy to get wrong. A player would be forced to do something they don't want.
- **Gain:** very rare at a real table, where people talk to each other.

## Recommendation

Build step 1 first, then step 2, and leave step 3 out until a game needs it. In step 3's case the page can say that the position has repeated, and the players decide. That is what CR 733.1a asks for: shortcuts are informal.

**Eric decides:** whether the engine may end a game as a draw by itself, or only offers the draw to the players.
