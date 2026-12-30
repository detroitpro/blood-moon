# 0006: Resume a choice after a player leaves

**Status:** proposed.
Keep replay between priority checkpoints and save a continuation at every question a departure can interrupt.
A continuation identifies the instruction and choice, stores its committed prefix, and carries the decisions already made.
Keep simultaneous choices in that frame until they can be applied together, with the same visibility as before.
Apply the departure to the current board and recompute the unfinished choice from live objects and seats.
An absent payer does not pay. For an effect choice, its controller picks a replacement, preferring an opponent when required. For a rule choice, use the next live player (CR 800.4f to 800.4h).
Save the continuation with the board so reload preserves earlier answers and cannot reveal earlier private options again.
This changes rule questions and saves across the engine. First test departure during a private APNAP choice, a payment, and a choice made for an opponent.
