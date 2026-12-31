# Searches over phase's unmarked records

Two kinds of search, over all cards that we play and that carry no mark (24,845) and over the accepted ones.

1. **Text against record.** Each printed line is held against the parts of the record that phase gave this line. More than 300 pairs of words: a word in the text that needs a word in the record. Then counts and whole parts: how often "you control" and "opponent", how many "if" and how many conditions, amounts of damage, cards and life, size, colors and types of tokens, the mana, tap and untap part of a cost, the zone of an activated ability, whose turn, which damage, who does what in a trigger, how long an effect lasts.
2. **The compiled form.** The output of `lab card` for all 26,619 cards. I looked for references that can't point at anything: a player where an object has to be, something paid where nothing was, a result of an instruction that gives none.

The first kind gave several thousand hits. Most of them were the card's own name or "this creature", and a second pass took those out. I read the rest. Few were real. A word that is in the text and nowhere in the record is very rare now, so more searches of this kind won't find much. The second kind found more for each hit.

## Wrong records, corrected in `unmarked-s-first.json`

They need a second writer.

| Card | When it goes wrong | Rule |
| --- | --- | --- |
| Long Rest | The cards may have the same mana value. | CR 601.2c |
| Mutated Cultist | It can't target an opponent. The engine can't take counters from a player yet, so the card has to wait. | CR 601.2c, ruling |
| De-evolve | The creature can still block, and it keeps its creature types. | CR 205.1a |
| H.M.S. Bounty, Unlikely Timeship | Every hit gives an extra turn, without a Whale and also the second time. | CR 608.2c |
| Kira Nerys, Firebrand | She enters tapped herself, and the other creatures don't enter tapped and attacking. | CR 614.12 |
| Puppet Master | You may pay though the creature card didn't go to the hand. | ruling of 2008-05-01 |
| Remembrance | Nothing is ever found. The name is compared with nothing (number 41 of the engine faults). | CR 608.2k |

Kes, Evolving Telepath, Garruk, Apex Predator and Ob Nixilis Reignited came up here too. Part R has records for them.

## Records that work around a fault of the importer

The faults are in `engine-faults.md`. These records are right with today's importer too.

| Card | When it goes wrong |
| --- | --- |
| Eshki, Temur's Roar | Always. No card and no damage, however big the creature spell is. |
| Yorvo, Lord of Garenbrig | Always. The second counter never comes. |
| Bane, Lord of Darkness | Always. Only a creature card with toughness 0 can be put onto the battlefield. |
| Bloodstone Goblin, Hallar, the Firefletcher | Always. They never trigger. The new record is refused until a spell can be asked whether it was kicked. |
| Suffer the Past | Always. The player loses no life, you gain it all the same. |

Without a record, because phase's is right: Entangling Trap and Rebellion of the Flamekin ("if you won" is never true).

## New words

- `BeganExtraTurnThisGame {player}` as a condition: that player has begun an extra turn in this game. A turn that was skipped doesn't count (ruling of 2026-10-07). H.M.S. Bounty.
- `enter_tapped` and `enters_attacking` on the `ChangeZone` of an entry replacement (`event: Moved`) for other creatures. Its controller chooses what the creature attacks (CR 508.4). Kira Nerys.

## The searches by kind from the sample

- **Tokens that are lent their own ability**: 18 cards, all with the same form and `entry_onset: WithEntry`. That is number 26 of the engine faults, and part W's list is complete.
- **"Spells you control can't be countered"** with `Card`: five cards, now all named in number 29. With `StackSpell` the other two are right.
- **"Creatures you attacked with this turn"** as a number: six cards, named in number 30. The ruling on Windbrisk Heights says that a creature counts once. "For each creature that attacked this turn" asks the creatures on the battlefield and is right.
- **`ListSlot`**: I compiled all pairs. Number 16 has nine cards, number 28 has 24, with the kind of each pair.
