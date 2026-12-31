# 0007: Restarting the game, and games inside a game

**Status: accepted** by Eric, 2026-12-30: restarts are built, after the more played cards. Subgames are not built and count as out of scope.

## What it is about

One card restarts the game (Karn Liberated, CR 728). One card starts a game inside the game (Shahrazad, CR 730), and it is banned in every format that knows it. A third card does something similar and is an Un-card, so it is out of scope. Two examples of the official rules wait for this decision (229 and 230 in the [audit](../audit/12-rule-examples.md)).

## Restarting (CR 728)

**Built** in `engine/state/restart.blood` and `engine/rules/restart.blood`. A second card restarts the game too, and leaves some permanents on the battlefield. Both are one effect.

A new `State` is made from the old one: every card goes back to its owner's deck, except those the effect leaves out (CR 728.2, 728.5). The deal, the mulligans and the commander rules are those of any new game, with the controller of the effect as the first player (CR 728.1a).

The one new thing is the rest of the effect. It is carried out after the mulligans and before the first untap step (CR 728.4), so it has to survive a whole deal. The state needs one entry for it: the ability, and the cards it left in exile.

- **Ordinary games pay nothing.** The entry is a rare list, which a checkpoint doesn't copy while no game has one.
- **Work:** one effect, one stage between dealing and the first turn, the entry in saves, and a message on the page. My estimate is 250 lines and ten tests. Commander and the supplementary decks each need a test of their own.
- **Risk:** what a player knew about hidden cards must be forgotten in every view. The view is built from the state, so a new state does most of that.

## Subgames (CR 730)

The main game stops in the middle of a resolving spell, and a complete second game runs. Then the main game goes on at the same place, with the libraries shuffled again.

Our rules run again from the last safe point, so "in the middle of a spell" can't simply wait. The main game would have to be kept whole beside the subgame, and the result of the subgame would be one more answer to the spell. Subgames can also be nested (CR 730.6).

- **Ordinary games pay a little:** one optional pointer in `Game`, and one check for each answer. I expect that to be too small to measure, and `bench cost` has to confirm it.
- **Work is mostly outside the rules:** saves that hold several games, a page that shows which game is played, undo and leaving in both games, and cards that reach from one game into the other (CR 730.4a). My estimate is 900 lines, most of them in `game`, `seat` and the page.
- **Gain:** one card that no format allows.

## Decision

1. **Build the restart,** after the more played cards are done. It is small, it touches no common path, and the card is legal in Modern, Legacy and Commander. It is number 7,234 of 32,718 in the list of most played cards, so nothing is lost by waiting.
2. **Don't build subgames.** The card is out of scope next to the Un-sets, and the plan says so. If somebody asks for it later, nothing in this decision is in the way.
