# Part T as second writer for unmarked cards, and 36 older pairs

## 19 cards that play wrongly without a mark

I wrote [my records](unmarked-t-second.json) from the text and committed them before I opened the first ones: 13 cards of part S (`unmarked-s-first.json`), three of part U (`unmarked-u-first.json`), and three of part S's sample (`sample-s-first.json`). I had seen parts of U's records for Shyft, Taniwha and Sphinx's Decree before, so those three aren't fully independent.

All 19 mean the same as the first writer's. Decided where the form differs:

| Card | Decision |
| --- | --- |
| Kira Nerys, Firebrand | Part S's form, with `Another` added: her own entry isn't changed, because the ability is about creatures in general (CR 614.12). |
| H.M.S. Bounty, Unlikely Timeship | Part S's condition `BeganExtraTurnThisGame`, not my amount. |
| De-evolve | Mine, with everything in one static ability. The compiled rules mean the same. |
| Timber Protector | Part S's. |

Bloodstone Goblin and Hallar need `WasKicked` as a property of the spell in a trigger. The condition `Kicked` in a trigger asks how the source itself was cast (`chosen_then` in `engine/rules/resolve.blood`), so phase's form is wrong for us and has no quick way round.

## The pairs in `corrected.json` and `second-4.json`

36 of the 38 pairs that weren't settled are in `accepted.json` now. I read the text and the compiled form of each. The other two, Martyr's Cause and Sanctum Guardian, are in `checked.json`: phase's record is right.

| Card | Decision |
| --- | --- |
| Burrog Barrage | The second: the damage is dealt also when no other spell was cast. The first had it only under the condition. |
| Orim's Chant | The second: it asks for the kicker, the first for any extra cost. |
| Cragganwick Cremator | The first: the second measured the power of the target instead of the discarded card. |
| Kithkin Armor | The first: the enchanted creature is no target. |
| Circle of Despair, Daretti, Healing Grace, Shieldmage Advocate, Slick Sequence, Will Riker | Both mean the same. |
| Chandra, Dressed to Kill; Fear, Fire, Foes!; Sidisi, Regent of the Mire | Both mean the same, and the importer still refuses them. |

## Where our grammar reads something else than the settled record

Kiora, the Crashing Wave; Gideon of the Trials; Invoke Despair; Splinter, Aging Champion; Dovin, Hand of Control; Soratami Cloud Chariot. I read the compiled form of the grammar for each: it is right. The rules only look different, because the record names the same target in two ways or in another order. Intrepid Adversary, Do or Die and Confounding Conundrum are right too, and playable through the grammar. The records stay where they are and aren't needed.

Malicious Eclipse can't be played: neither the grammar's reading nor the record passes, because of `origin_zone` on "exile it instead" for this turn.
