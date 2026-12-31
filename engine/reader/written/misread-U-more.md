# Mistakes that no mark points to

- Spore Cloud. The same fault as Tangle: the creatures untap as usual. Its record also leaves out the blocking creatures.
- Pithing Needle. The same fault as Phyrexian Revoker: cycling and other abilities of the named card outside the battlefield are still allowed.
- `PerformedActionThisWay` with the relation `Opponent` after a loop over all players (`steps.blood`, `each`): the importer reads `Opponent` and doesn't use it, so the controller is in the group too. Snort would deal damage to its own caster. My record makes the amount 0 for the controller. A condition on the instruction doesn't help: it is asked once, before the loop, when no player is meant yet.
- `EventContextAmount` in a trigger means the die after a roll, and the result after a discard. A comparison of a die with the damage of the event has to use `TriggerAmount`. Otherwise it is accepted and always false.
- "Another" compares only the object's place (`targets.blood`, `.Another`) and not its incarnation. Massacre Girl leaves and returns while her trigger waits: the new object should get the penalty (CR 400.7), and doesn't. Found by reading, not played.
- "You don't control" is written as an opponent's. In a team game a teammate's creature should be possible as well, for example for Thorn Mammoth and Shield Broker (CR 810.7).
