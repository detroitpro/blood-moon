# Mistakes that no mark points to

- Tangle. The record is right. `LendAll` with only a rule word becomes a standing rule, and its filter is asked again later (`resolve.blood`, `is_rule`). At the untap step nothing attacks, so nothing stays tapped (CR 608.2h).
- Phyrexian Revoker. The record is right. `forbid.blood` skips each source outside the battlefield when there is a filter, so cycling the named card is still allowed (CR 113.6, 113.7). That is right for a card type and wrong for "sources".
- Dinosaurs on a Spaceship. The record is right. Two counters removed at once are one event for us and have to give two triggers here, and one for "one or more" (CR 603.2c).
- Bandit's Talent. The record is right. At level 2 the level is asked again on resolution together with the hand, and it is false once the Class is gone (CR 113.7a, 603.4).
- An ability on the stack has the printed types and colours of its source. A filter over abilities that asks for a type misses what an effect has changed (CR 113.7a).
- Spore Cloud. The same fault as Tangle: the creatures untap as usual. Its record also leaves out the blocking creatures.
- Pithing Needle. The same fault as Phyrexian Revoker: cycling and other abilities of the named card outside the battlefield are still allowed.
- `PerformedActionThisWay` with the relation `Opponent` after a loop over all players (`steps.blood`, `each`): the importer reads `Opponent` and doesn't use it, so the controller is in the group too. Snort would deal damage to its own caster. My record makes the amount 0 for the controller. A condition on the instruction doesn't help: it is asked once, before the loop, when no player is meant yet.
- `EventContextAmount` in a trigger means the die after a roll, and the result after a discard. A comparison of a die with the damage of the event has to use `TriggerAmount`. Otherwise it is accepted and always false.
- "Another" compares only the object's place (`targets.blood`, `.Another`) and not its incarnation. Massacre Girl leaves and returns while her trigger waits: the new object should get the penalty (CR 400.7), and doesn't. Found by reading, not played.
- Hivis of the Scale. The record is right. Control that lasts while its player keeps the source, tapped, ends only when the source untaps or leaves. The importer drops the first half (`IsPresent`), so it goes on when another player takes the source (CR 611.2b). The same in Seasinger, Rubinia Soulsinger, Willow Satyr and Helm of Possession.
- Ordeal of Erebos, Ordeal of Heliod and Ordeal of Nylea count the counters on the Aura and not on the creature, so they are never sacrificed. Parts W, V and T have records for them.
- "An opponent controls so many" is added up over all opponents. It has to be a single one, which matters with three players and more: Defense of the Heart, Razorlash Transmogrant, Tectonic Edge and Walking Dream. My record for Avatar of Fury counts the players who have enough.
- Shyft gets one colour and not several, for the same reason as Prismwake Merrow. The record is in [unmarked-u-first.json](unmarked-u-first.json).
- Goblin Snowman can aim at every creature. It has to be one that it is blocking (`CombatRelation` with `SubjectIsBlocker`, as in Serene Master). The record is in [unmarked-u-first.json](unmarked-u-first.json).
- `SameNameAsParentTarget` on a trigger without a target is accepted and matches nothing. For "with the same name" as the creature of the event it has to be `SharesQuality` with `Name` and `TriggeringSource`.
- Can't Quite Recall also has a rule for building decks. No part of the record holds it, and nothing checks it.
