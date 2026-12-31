# Mistakes of part T that no mark points to

## The engine or the importer is wrong, and phase's record is right

| Card | When it goes wrong | Where | Rule |
| --- | --- | --- | --- |
| Protean Hydra | Several counters are removed at once. The trigger comes once and two counters come back, but it has to trigger once for each. | `CounterRemoved` and `CounterRemovedOnce` are read alike (`permanents.blood`), and one removal is one event with an amount (`events.blood`) | CR 603.2c, ruling of 2009-10-01 |
| Warden of the Grove | Another creature enters. The Warden gets the counters or the token, and not the creature that entered. | `Endure` turns `TriggeringSource` into the source of the ability (`mechanics.blood`), also when the trigger is about something else | CR 701.63a |
| Warbriar Blessing | The Aura leaves before its trigger resolves. No fight, though the creature it last enchanted still has to fight. | The last host is only kept when that host deals damage (`observe_host`) | CR 608.2h, ruling of 2020-01-24 |

Hamza, Might of the Yathan has the same `Endure` with `TriggeringSource`.

## Phase's record is wrong and has no mark

| Card | When it goes wrong | Rule |
| --- | --- | --- |
| Spider-Man Noir | A creature other than the Spider attacks alone. The number for surveil is read from the counters on the Spider. | CR 608.2c |

## Two targets of one verb

"Return this one and that one" is two instructions for us, one after the other. Abilities that see both leave at the same time can tell the difference (CR 603.10a). The importer already joins such a pair when the second part is a group. Peel from Reality is an example.
