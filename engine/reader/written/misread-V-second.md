# Part V as second writer for part W: the first 54 corrected cards, and Crow Scarer

I wrote my records from the text before I opened the ones of part W (commit `7e24a377`). The settled ones are in [misread-V-second.json](misread-V-second.json): 54 cards, 31 play, 23 wait for a word. Complicate isn't there, because it needs no correction.

34 of the 54 say the same, in 16 of them with the same words. For 15 only the name of a missing word differed. 5 were decided by the rules.

## Decided by the rules

| Card | Preferred | Rule | Decision |
| --- | --- | --- | --- |
| Complicate | Phase | CR 118.12a | "Unless" means that the spell's controller may pay, and if they don't, you may counter it. So they are asked first. The importer already reads the right payer, and phase's own record plays this. W asks you first, and its record is refused. The card is in [checked-V.json](checked-V.json) now. |
| Godsend | Neither | CR 603.7c, 608.2h | "Those creatures" are the ones of the event. W asks who blocks at the moment, seen from the creature that is equipped now. That fails when the equipped creature is gone, when the Equipment has moved, or when a blocker was taken out of combat. Mine remembered the pairs of this combat, but had the same subject as W. The settled record starts from the creature of the event and takes the pairs of this combat. |
| Market Gnome | Mine | CR 603.2, 603.4 | "While you're activating a craft ability" is part of the event. Without `EventTime` it would be asked again on resolution, and then nobody activates anything any more. |
| Valkyrie's Call | W | CR 611.2e | "It has flying and is an Angel" starts as the creature enters. Mine plays today, but gives flying a moment later, so an ability that waits for a creature with flying misses it. W's record waits for a keyword among the entry changes of the importer. |
| Hydro-Man, Fluid Felon | W | CR 205.1a | Setting the card type to land takes the creature types away by itself. My extra instruction isn't needed. |

## Only the name of a word

| Card | Taken | Why |
| --- | --- | --- |
| Behold the Sinister Six! | Mine | `SharesQuality` with `Name` and `DoesNotShare` is a word that phase has already. |
| Aminatou, the Fateshifter | W | One effect for all players: everybody takes control at the same moment, as the ruling says. A loop over the players would pass permanents on. |
| Galea, Kindler of Hope | W | It uses `grants_permanent`, which the permission for a graveyard has already. |
| Echo, Perceptive Prodigy | W | `source_filter` is the name that the accepted records use now. |
| Undercover Operative | W | A condition on the copied object can be used again, a field for its controller can't. |
| Eivor, Wolf-Kissed; Michelangelo, Improviser | W | `constraint` on the choice. Nothing is a target here, so `target_constraints` was the wrong place. Sludge Titan in my own list should follow. |
| Ob Nixilis, the Adversary | Both | W's change of the starting loyalty, and my keyword: phase says casualty 1, and it is casualty X. |
| Alchemist's Gambit; Azure Fleet Admiral; Calix, Destiny's Hand; Doomsday Confluence; Elsha of the Infinite; Shay Cormac; Spy Network | W | Both say the same. |

## The question about Crow Scarer

I read its last line as W does. A creature attacks a player, a planeswalker or a battle and never a creature (CR 506.3), so "creatures you control" can only belong to "block". Cowards can't attack at all, and they can't block your creatures (CR 509.1b). It isn't certain, because this is a playtest card without a ruling. It needs no new word: "your creatures can't be blocked by Cowards" is the same restriction, and with it the card plays.
