# 0008: Loops that end the game, and loops that a player shortens

**Status: accepted** by Eric, 2026-12-30: step 1, then step 2. Step 3 waits until a game needs it. The engine ends a mandatory loop as a draw by itself.

## What it is about

A position can repeat for ever. The rules know three cases:

| Case | Rule | Today |
| --- | --- | --- |
| Only mandatory actions repeat | The game is a draw (CR 104.4b, 733.4) | Players pass priority for ever. The engine never hangs, because each round asks somebody |
| A player can repeat something as often as they like | They name a number, and the others may stop it earlier (CR 733.2) | Every round is played by hand |
| Several players keep the position going with choices of their own | The active player has to choose something else (CR 733.3) | Nothing happens |

One narrow case is done: a state trigger that never finds a target ends the game in a draw. Four examples of the official rules wait for this decision (231 to 234 in the [audit](../audit/12-rule-examples.md)).

## Step 1: mandatory loops

**Built** in `engine/game/repeats.blood`, `engine/state/trace.blood` and `engine/rules/quiet.blood`.

`Game` counts how many answers in a row were quiet, within one turn. Quiet are a pass, a question with only one possible answer, and declining something optional, also the payment in "unless you pay" (CR 733.6). Any other answer sets the count to zero: playing something, saying yes to something optional (CR 104.4b), and a choice among targets, orders or modes. Nothing else happens until there were 60 quiet answers for each player.

From then on the engine writes down each position in which the active player has priority: everything the rules can see, without the numbers that only count up. Those are the object numbers of tokens, how often a card changed zones, and points in time, of which only the order stays. One position is kept and compared with those that follow. When it doesn't come back, a newer one takes its place and is waited for twice as long, so a loop of any length is found with one position in memory.

When the same position came back twice, every player's view says that the game is a draw the next time. When it comes back a third time, it is one.

A player who could stop the loop and only passes doesn't change that: nobody has to stop it (CR 733.5). They see the warning, and they have one more round in which to act.

- **Ordinary games pay** one look at the answer. The comparison costs only games that are already in a long quiet stretch of one turn.
- **Work (estimates here and below):** about 200 lines, most of them for comparing two positions while object numbers differ. About eight tests.
- **Risk:** a draw that comes too early ends a real game. So a position that differs in anything, also in life totals or in the size of a library, never counts as the same one. What isn't marked as a mere running number is compared exactly, so a forgotten mark can only hide a loop. A loop that changes a number either ends by itself or goes on, and players can agree on a draw.

## Step 2: "I do this a thousand times"

**Built** in `engine/game/rounds.blood`. The player says that a round begins, plays it by hand, and names a number. The others agree in turn order, or name the round after which they want to act. They get priority at their first choice in the next one.

Two things differ from the text below:

- **What stops it.** The player who asked for it often has more to choose from in each round, such as another token as a target or more mana for X. That doesn't stop anything, as long as their own answer is still possible. For everybody else something new to choose does stop it. More of the same, such as a second token like the first one, isn't new.
- **The limit is work, and no number of rounds.** Each answer counts for more when there are more permanents. A longer row is asked for again.

A player who has just played a sequence can ask for more rounds of it. The engine then plays the recorded answers again as the same players would, up to the number they named. It stops at once when a question or its possible answers differ from the recorded round. Every other player is asked first, and may name an earlier round (CR 733.2b).

Because each round is really played, no new rule is needed, and nothing can go wrong that couldn't go wrong by hand. One answer takes about 40 µs in our replays, so a thousand rounds of ten answers take about 0.4 seconds. A million rounds would take seven minutes, so the number has a limit.

- **Ordinary games pay nothing.** The answers since the last safe point are kept already. The recording begins when the player asks for it.
- **Work:** about 400 lines in `game`, two questions, and a small panel on the page. About ten tests, one of them for what each player sees while rounds are repeated.

## Step 3: fragmented loops (CR 733.3)

This needs step 1 without its condition that all answers were quiet. When a position repeats and several players made choices, the first of them in turn order has to answer differently. That takes a list of answers which are no longer allowed, for each question of the loop.

- **Work:** about 200 lines more, and it is easy to get wrong. A player would be forced to do something they don't want.
- **Gain:** very rare at a real table, where people talk to each other.

## Decision

Build step 1 first, then step 2, and leave step 3 out until a game needs it. In step 3's case the page can say that the position has repeated, and the players decide. That is what CR 733.1a asks for: shortcuts are informal.
