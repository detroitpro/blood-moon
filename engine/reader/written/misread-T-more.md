# Mistakes of part T that no mark points to

## The engine or the importer is wrong, and phase's record is right

| Card | When it goes wrong | Where | Rule |
| --- | --- | --- | --- |
| Protean Hydra | Several counters are removed at once. The trigger comes once and two counters come back, but it has to trigger once for each. | `CounterRemoved` and `CounterRemovedOnce` are read alike (`permanents.blood`), and one removal is one event with an amount (`events.blood`) | CR 603.2c, ruling of 2009-10-01 |
| Warden of the Grove | Another creature enters. The Warden gets the counters or the token, and not the creature that entered. | `Endure` turns `TriggeringSource` into the source of the ability (`mechanics.blood`), also when the trigger is about something else | CR 701.63a |
| Warbriar Blessing | The Aura leaves before its trigger resolves. No fight, though the creature it last enchanted still has to fight. | The last host is only kept when that host deals damage (`observe_host`) | CR 608.2h, ruling of 2020-01-24 |
| Penumbra Umbra (part U) | The creature leaves first, for example as a sacrifice, and the Aura follows. No token, though the last copiable values count. Found by reading, not played. | A copy of the host only looks for a creature that is still there (`resolve.blood`, `.Copy` and `.Host`) | CR 608.2h, 707.2 |

Hamza, Might of the Yathan has the same `Endure` with `TriggeringSource`.

## Phase's record is wrong and has no mark

| Card | When it goes wrong | Rule |
| --- | --- | --- |
| Spider-Man Noir | A creature other than the Spider attacks alone. The number for surveil is read from the counters on the Spider. | CR 608.2c |

| Michelangelo, Improviser | A creature card and a land card are both in the hand. Only one of them can be put onto the battlefield. Its record is in [unmarked-t-first.json](unmarked-t-first.json). | CR 608.2d |
| Disciples of the Inferno, the back of Invasion of Regatha | A noncreature source damages a battle or an opponent. The two extra damage are missing. Its corrected record is in [misread-T-first.json](misread-T-first.json). | CR 614.1a |
| Volrath's Laboratory | Its token has no color and no type. | CR 111.3 |
| Rising Chicane | It enters tapped for every player, not only for the one who went first. Desert Cenote has the same record, and we refuse it for another reason. Its record is in [unmarked-t-first.json](unmarked-t-first.json). | CR 614.12 |

## A color or type that comes with the entry is added afterwards

`entering_characteristics` in `changes.blood` puts it on as the card enters only if the card also gets counters. Without counters it is a second instruction after the entry (CR 611.2e). Rise from the Grave, for example: an ability that looks for a Zombie entering doesn't see one. Ever After, Dread Slaver and Liliana, Death's Majesty have the same wording.

## A name that the importer accepts with another meaning

`ParentTarget` in a delayed trigger after a card was taken from a hand means the targeted player, not the card (Psychic Theft). It is accepted, and nothing returns.

## Two targets of one verb

"Return this one and that one" is two instructions for us, one after the other. Abilities that see both leave at the same time can tell the difference (CR 603.10a). The importer already joins such a pair when the second part is a group. Peel from Reality is an example.
