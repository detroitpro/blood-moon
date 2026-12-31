# Part S: a random sample of phase's ordinary records

How many of the cards that we play from phase's own, unmarked record are wrong? I read 300 of them in the same way as the audit: printed text and
rulings against the record and what it compiles to (`lab card`), and the engine where that was not enough. Nothing was built or played.

## The sample

Catalog `card-data-18cd98e658b6572c.json`, one entry for each card (all its faces together). Left out, in this order:

| Left out | Cards |
| --- | --- |
| Not in `legal.txt` | 2,798 |
| Refused by the importer (`lab why`, 2026-12-31) | 5,094 |
| In `accepted.json` (at 6a60e084) | 80 |
| Marked `confirmed_misparse` on any face | 1,018 |
| No rules text | 365 |
| Only keywords | 1,287 |
| Phase's record has an unread part or a warning, so our grammar or nobody reads it | 42 |
| **Left: the cards I drew from** | **24,842** |

The names were sorted, then `random.Random(20261230).sample(names, 300)` in Python. They are in [sample-s.json](sample-s.json).

## The result

| What is wrong | Cards of 300 | Share | 95% interval (Wilson) | In all 24,842 |
| --- | --- | --- | --- | --- |
| Anything: record, importer or engine | 6 | 2.0% | 0.9% to 4.3% | about 500 (220 to 1,070) |
| Phase's record | 3 | 1.0% | 0.3% to 2.9% | about 250 (75 to 720) |

One of the six goes wrong in every game where the card matters (U.S.S. Prometheus). The other five need a second card or a rare situation. I read
the cards once and checked the words and numbers of all 300 with a program afterwards, which found nothing more. What I overlooked isn't in the
numbers, so they are a lower bound.

## The six

| Card | Where | What is wrong | Situation where it goes wrong | Rule |
| --- | --- | --- | --- | --- |
| U.S.S. Prometheus, Prototype | Record | It becomes a creature at 8 charge counters instead of 4, and the ability of the second level has no condition of its own. | It has 4 to 7 counters: it can't attack or block. | CR 722.2 |
| Timber Protector | Record | "Treefolk" is read as Treefolk creatures. | You control Lignify, a Treefolk that is no creature: it can be destroyed. | CR 109.2 |
| Rite of the Raging Storm | Record | The token gets trample, haste and its sacrifice afterwards, as an effect, instead of being made with them. | You populate the token: the copy has none of the three and stays for good. | CR 111.3, 707.2 |
| In Garruk's Wake | Importer | Two events instead of one. The record joins the two steps with `ListSlot`, and the importer ignores that for `DestroyAll`. | An opponent has Cruel Celebrant and a planeswalker: it doesn't trigger for the planeswalker. | CR 603.10a |
| Hexing Squelcher | Importer | `Card` in the filter means "not a token", and a copy of a spell on the stack is one for the engine. | You copy a spell: the copy can be countered. | CR 707.10 |
| Search Party Captain | Engine | `Happened` counts attacks, not creatures. | You had two combat phases: a creature that attacked in both counts twice. | CR 508.1 |

Corrected records for the first three are in [sample-s-first.json](sample-s-first.json): 3 accepted, 0 invalid.

## Where the same mistakes are

I searched the whole catalog for each kind (cards with the mark left out where phase's record is the cause). Each line can be fixed as a group.

| Kind | Cards |
| --- | --- |
| The number in "It's an artifact creature at N+" isn't the one in the record | 1 of 53: only U.S.S. Prometheus |
| "It has", "They have" after a token is created, added afterwards with `GenericEffect` on `LastCreated` | 7: Abstruse Interference, Essence Feed, Grave Birthing, Mitotic Slime, Ribtruss Roaster, Rite of the Raging Storm, Vile Redeemer |
| An ability for "Xs you control" or "All Xs", where the record asks for a creature | 150. It only matters for a permanent of that type that is no creature, so indestructible, hexproof, shroud, ward and quoted abilities come first |
| Two steps joined with `ListSlot` that still happen one after the other | `DestroyAll` with `DestroyAll`: Fight to the Death, In Garruk's Wake. `Destroy` with `DestroyAll`: 7, for example Echoing Ruin. `Bounce` with `Bounce`: 9, for example Aether Tradewinds. `ChangeZone` with `ExileTop`: Suspend Aggression, and to be looked at Jeskai Infiltrator and Triumph of Saint Katherine |
| "Spells you control can't be countered" with `Card` | 5: Allosaurus Shepherd, Benevolent Geist, Chimil, the Inner Sun, Hexing Squelcher, Lier, Disciple of the Drowned. The same filter with `StackSpell`: Cunning Nightbonder and Thryx, the Sudden Storm |
| Creatures you attacked with, or that attacked, this turn, as a number | 10 by their text: Deepway Navigator, Gnoll Hunting Party, Minas Tirith, Rowdy Research, Search Party Captain, Temple of Civilization, The Mary Janes, Wedding Announcement, Windbrisk Heights, Witchstalker Frenzy |

## Is a full pass worth it?

Not by reading all 24,842 cards: about 50 have to be read to find one mistake, and most of those need a rare situation. Searching by kind is
cheaper, because each of the six leads to a short list. For reading, the cards worth it are the ones with several sentences, a token with
abilities of its own, levels or chapters, or two effects joined by "and": all six are of that sort, and no card with one simple sentence was wrong.
