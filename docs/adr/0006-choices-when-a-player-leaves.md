# 0006: A player leaves in the middle of an instruction

**Status: accepted**, 2026-12-30. Eric pointed out that the official rules already answer it, and they do.

## What the rules say

Only games with three or more players go on after somebody has left (CR 800.4). For whatever is happening at that moment:

| Case | Rule |
| --- | --- |
| Everything the player owns leaves at once. What they only controlled is given back or exiled | CR 800.4a |
| They would have to pay | Nothing is paid (CR 800.4f) |
| An effect asks them for a choice | The controller of the effect picks another player to choose, an opponent if it had to be one (CR 800.4g) |
| A rule asks them for a choice | The next player in turn order chooses (CR 800.4h) |
| Triggers and state-based actions from their leaving | They wait until somebody would get priority (CR 117.5, 603.3) |

## How we build it

The rules run again from the last safe point with all answers so far. When somebody leaves, the instruction starts again without them, so the rules themselves decide who chooses instead. What was missing was the rest:

1. **What the others chose stays chosen.** The game asks its questions once more, only for this, and gives each earlier answer again where the same question comes. If the answer names things, it is enough that it is still possible. If a shuffle, a die or a coin comes out differently without the player, everybody after it is asked again.
2. **What was going on goes on.** After the last pass the state waits in `Stage.GoingOn`, so that nobody can respond again to a spell that was already resolving.
3. **Their own spell is gone.** Then the active player gets priority, and what is below it on the stack waits for everybody to pass.

Ordinary games pay nothing: all of it happens when somebody leaves. The code is in [`leaving.blood`](../../engine/game/leaving.blood), the tests are in [`leaving_tests.blood`](../../engine/rulebook/leaving_tests.blood). In the random games of `give_up_tests` the question that was open for somebody else is still the same one in 31 of 32 cases.

## What we don't build

An earlier proposal wanted to save a continuation at every question, with everything decided so far. That is more exact: what the player did in the same instruction before leaving would count as done. It would change every question and every save, for a difference that hardly anybody can see, because what that player did concerned their own things, and those are gone.

## Still open

- A choice of an effect during its resolution (CR 800.4g) goes to another player only where the rules ask for a replacement, which is done for targets. "That player chooses a creature. Destroy it." does nothing if that player has left before.
- A spell that is being announced goes on, but triggers from the leaving go on the stack below it and not above.
