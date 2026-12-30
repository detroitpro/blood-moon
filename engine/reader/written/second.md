# Second writer comparison

All 154 cards were written independently before reading the first writer's files.

- Exact agreement: 66 (31 accepted by importer, 35 awaiting importer support)
- Equivalent encoding (same rules meaning): 43 (13 accepted by importer, 30 awaiting importer support)
- Substantive disagreements resolved: 33 (10 first right, 21 second right, 2 combined fixes)
- Left out (cannot be expressed in existing vocabulary): 12
- Total written to `accepted.json`: 142 (54 accepted by importer now)

## Substantive disagreements

| Card | Who was right | Rule or ruling | Reason |
| --- | --- | --- | --- |
| Aetherflux Conduit | Neither (combined) | CR 305.9, CR 608.2g, CR 712.11b | First correctly marked `CastFromZone` as optional so the player may decline to cast spells; second avoided filtering out land cards so spell back faces remain castable. Combined both. |
| Arvinox, the Mind Flail | Second | Card structure, schema | First missed the dropped type-removing static ability and used nonexistent `spell_filter` on PlayFromExile instead of `card_filter`. |
| Author of Shadows | Second | CR 106.1a, CR 106.1b | First wrote `AnyTypeOrColor` instead of `AnyColor`; spending mana as any color does not let colored mana pay colorless costs. |
| Deepway Navigator | First | CR 205.3m, CR 208.3a | The buff targets all Merfolk permanents you control, not only creatures; second added an extra creature filter. |
| Drana and Linvala | Neither | CR 601.2f | First invented `activation_mana_permission`; existing vocabulary cannot restrict any-color mana spending to only granted abilities. |
| Dúnedain Rangers | Second | CR 701.54a, CR 701.54b | Ring-bearer is a designation on a permanent and persists if it stops being a creature; first checked only creatures instead of permanents. |
| Durnan of the Yawning Portal | Neither | CR 702.125a | First misused battlefield `entry_onset` on a spell in exile; existing vocabulary cannot grant undaunted to an exiled spell. |
| Elder Brain | First | Schema | `ChangeZoneAll` takes a card filter and `PreviousEffectAmount` for the count; second passed a player filter and `EventContextAmount`. |
| Elite Spellbinder | First | Schema | The exile step after `RevealHand` references the chosen card via `ParentTarget`; second wrote a fresh filter. |
| Elspeth Conquers Death | First | CR 611.2a | The chapter tax lasts until your next turn even if the Saga leaves play; second attached it to `SelfRef` instead of `Controller`. |
| Emrakul, the World Anew | Second | CR 702.35a | First invented `ProtectionFromPermanentsCastThisTurn` and dropped the Madness discard replacement and trigger. |
| Gonti, Canny Acquisitor | Second | Card structure | First missed that the source data dropped the non-owned restriction on the cost-reduction static ability. |
| Grave Scrabbler | Neither | CR 702.35a | `CastVariantPaid` has no Madness variant in the catalog or importer. |
| Ixhel, Scion of Atraxa | Neither (combined) | CR 406.3, CR 106.1a | First wrongly wrote `AnyTypeOrColor` instead of `AnyColor`; second omitted `HideawayConceal` needed to look at face-down exiled cards. Combined both fixes. |
| Ixidron | Neither | CR 708.2a | `TurnFaceDown` only supports manifest or targeted profiles, not an untargeted replacement turning all other nontoken creatures face down without manifest turn-up. |
| Jegantha, the Wellspring | Neither | CR 106.6 | First invented `NoGeneric`; no spend restriction in the vocabulary forbids paying generic costs. |
| Kheru Spellsnatcher | First | CR 614.6 | Exiling a countered spell instead of putting it into a graveyard is a replacement (`countered_spell_zone`), not a graveyard-to-exile move. |
| Lich Lord of Unx | Second | Schema | First wrote `player` on `Mill`; the schema field is `target`. |
| Miles "Tails" Prower | Second | CR 608.2c | An if/otherwise instruction checks its condition once (`else_ability`); first re-checked the negated condition after drawing. |
| Mindleecher | First | CR 406.3 | Face-down exiled cards require `HideawayConceal` to grant look-at permission; second omitted it. |
| Monastery Raid | Neither | CR 702.173a | `CastVariantPaid` has no Freerunning variant in the catalog or importer. |
| Nicol Bolas, Dragon-God | Neither | CR 606.2 | First invented `kind: Loyalty` on `GrantAllActivatedAbilitiesOf` and missed the dropped permanent-exile option in the +1 ability. |
| Nissa's Pilgrimage | Second | Ruling 2015-06-22 | First added a stray `ChangeZone` referencing `ParentTarget` after a split `SearchLibrary`, which already moves the found cards. |
| Notorious Throng | Second | Schema | First passed a player filter as `DamageDealtThisTurn.target`; the catalog uses a combined player target filter. |
| Outrageous Robbery | First | CR 406.3 | Face-down exiled cards require `HideawayConceal` to grant look-at permission; second omitted it. |
| Pendant of Prosperity | Neither | CR 108.3 | First invented `Owner` as a player filter and hand controller; no owner player scope exists in the vocabulary. |
| Phyrexian Vindicator | Second | Schema | First invented `prevented_damage_followup`; the catalog uses `execute` on replacements. |
| Release to the Wind | Second | Card structure | First missed that the source data dropped `without_paying_mana_cost: true` from `PlayFromExile`. |
| Shadow of Doubt | Second | Schema | First invented `AddRestriction` `CantSearchLibrary`; the catalog uses static `CantSearchLibrary` via `GrantStaticAbility`. |
| Shadowgrange Archfiend | Neither | CR 702.35a | First invented `MadnessCost` and scoped the life gain under opponents; Madness in the catalog accepts only mana costs, not life payments. |
| Silver Surfer, Cosmic Voyager | Second | Card structure | First dropped the conditional tapped entry for lands returning from exile. |
| Simian Sling | Second | CR 120.3, CR 609.7a | The blocked creature deals the damage, not the Equipment; first omitted `damage_source: TriggeringSource`. |
| Skyfire Phoenix | First | CR 903.3, CR 109.5 | The trigger only fires for a commander you own, not a stolen opponent commander; second omitted `Owned: You`. |
| Sorcerer Class | Neither | CR 716.2a | First invented `ClassLevelUp`; no mana spend restriction covers gaining a Class level. |
| Souls of the Faultless | Neither | CR 508.5, CR 510.2 | First used `TriggeringSourceController`, which is the defending player if this creature attacks and takes damage from a blocker; no attacking-player filter exists. |
| Spelljack | First | CR 614.6 | Exiling a countered spell instead of putting it into a graveyard is a replacement (`countered_spell_zone`), not a graveyard-to-exile move. |
| Taeko, the Patient Avalanche | First | Schema | `destination_constraint` with `NotEquals: Graveyard` exists in the catalog; second wrongly left the card out. |
| Tezzeret, Betrayer of Flesh | Second | Schema | First invented `first_matching_activation_each_turn` and `activation_controller`; the catalog uses `frequency: OncePerTurn` and `activator`. |
| The Motherlode, Excavator | Second | Ruling 2024-03-08 | First missed that the source data dropped the non-flying blocking restriction on the attack trigger and left a duration on `Destroy`. |
| The Red Terror | Second, and the importer | CR 603.2c, schema | First used `DamageDoneOnce`; the catalog and importer use `DamageDone` with `batched: true`. The importer then made it once for everything at that moment. It is once for each source now, and a test has two red attackers. |
| Transmutation Font | Neither | CR 201.2 | First invented `distinct_names` on sacrifice costs; no distinct-names cost constraint exists in the vocabulary. |
| Vivien, Champion of the Wilds | Second | Schema | First used nonexistent `spell_filter` on `PlayFromExile`; the schema field is `card_filter`. |
| Warchanter Skald | Second | CR 700.7, Ruling 2021-02-05 | Self-reference applies even if the permanent is no longer a creature; first wrongly required it to be a creature in both trigger and condition. |
| Winding Constrictor | Second | Schema | First invented `per_counter_kind` and `recipient_kind`; the catalog uses `valid_player: You`. |
| Worldfire | Second | Card structure | First dropped exiling graveyards and duplicated the life-setting effect. |

## Equivalent playable encodings

These playable cards had different compiled forms in `lab written` but the same rules meaning:

- `Bebop & Rocksteady`: explicit controller filter vs implicit controller on sacrifice (CR 701.17a); kept second to match the attack trigger.
- `Bonds of Faith`, `Face of Divinity`, `Snow Devil`: subtype or state on `affected` vs `condition: IsPresent` (CR 613.1); kept first's direct `affected` form.
- `Earth Rumble Wrestlers`: `ZoneChangeCountThisTurn` vs `BattlefieldEntriesThisTurn`; kept second (accepted by importer).
- `Flywheel Racer`: `IsPresent` with `SelfRef` vs `SourceMatchesFilter`; kept second.
- `Graceful Reprieve`: explicit duration and owner defaults vs omitted defaults (CR 610); kept second (accepted by importer).
- `Lithomantic Barrage`: `Or` of color filters vs `AnyOf` color property; kept second.
- `Sarevok, Deathbringer`: explicit permanent filter vs unfiltered battlefield departure (CR 110.1); kept second.
- `Sigil Captain`, `Temur War Shaman`, `Trail of Mystery`: filter duplicated in `valid_card` and `execute.condition` vs intervening `trigger.condition` (CR 603.4); kept second.
- `Wand of Orcus`: two chained `GenericEffect`s vs one `GenericEffect` with two static rules; kept second.
