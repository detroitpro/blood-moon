# What part M leaves open (2026-12-31)

The records of the last evening are in `open-m-tonight.json`, those of the ten cards before in `open-m4.json`. Neither file counts by itself: a record counts in `accepted.json`.

## Cards without a rule

| Card | What it needs |
| --- | --- |
| Sword of the Ages | "Exile this artifact and those creature cards": the game doesn't know any more which cards were sacrificed for a cost when the ability resolves, only what they were together (`Chosen.paid`, `paid_power`). The cost itself reads like that of Emrakul's Evangel, and the damage is `TotalPowerOfSacrificed`. |
| The Pandorica | A delayed trigger that waits for one of two events of its own source ("becomes untapped or leaves the battlefield") and is about a permanent that is phased out. `when_next_event` in `import/steps.blood` refuses it as "a delayed event about another target". `LOAN_STAYS_PHASED` is there for "can't phase in". |
| Next of Kin | Its record is in `open-m-tonight.json`, and the choice from the hand or the command zone is there (`Target.InHandOrCommand`). Refused as "something else that enters attached": the delayed part has to keep the creature and return the Aura itself, which is `.EnterAttached { what: .Itself, to: .Kept }` in a `Delay` with `keep: .Moved`. |

## Limits that are known

- Ulalek, Fused Atrocity: the copies go on the stack in the order of what they copy. Its player could choose another order (CR 707.10).
- Unstable Glyphbridge, back face: a planeswalker that was attacked counts for whoever controls it now.
- Loyal Inventor: whether there is an Assassin is asked before the search and not after it. It makes a difference only for somebody who casts a card during the search.
- Back for Seconds: the card that enters moves first and the other one after it (row 154 of the fault list).
- The Book of Vile Darkness: when the Eye or the Hand that was exiled is really another card or a token, Vecna still has the printed abilities.
