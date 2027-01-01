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

## Corrections awaiting independent review

Hunting Wilds affects only the Forests found by the search and only if kicked. The 2007-02-01 ruling confirms the animation and haste are permanent. Skilled Animator's effect ends when its source leaves the battlefield, including when the source leaves before the trigger resolves.

Fear, Fire, Foes! needs a turn-wide prohibition on damage prevention and simultaneous damage to the chosen creature and the other creatures its controller controls.

At Least It's a Dry Heat is a playtest card. Its export omits the prohibition on redirection, the prohibition on resulting player damage, and the comparison clause. There is no complete correction ready for review.

## Second batch

The independent pass drafted 133 of the 207 requested names before opening the first writer’s records. The compiler comparison gave 45 matches, 111 differences, and 51 it could not compare. The differences included 74 records present only in the first writer’s files.

We promoted 81 records that compile. The selections include the 45 compiler matches, 24 equivalent encodings, 11 cases resolved from the rules and rulings, and one combined record. Another 126 names still need agreement or engine support.

| Card | Result | Rule or ruling |
| --- | --- | --- |
| Arwen, Mortal Queen | Combined | CR 608.2b, CR 608.2c. If the only target is illegal, the whole ability fails. The full draft places both kinds of counters on the target and the source in a single instruction. |
| Arcades Sabboth | Equivalent | Both filters require a creature you control that is untapped and not attacking. |
| Baru, Fist of Krosa | Equivalent | The discard finds the full printed name. The source is on the battlefield, so the explicit other-card predicate is redundant. |
| Blood Lust | Equivalent | Both forms choose one branch before modifying the target. At toughness zero or less the reduction is clamped at zero. |
| Bloodfire Enforcers | Equivalent | Both count instants and sorceries separately in the controller's graveyard and require both counts to be positive. |
| Bride's Gown | First | The named attachment must still be Equipment. The other draft omitted the subtype. |
| Evolved Spinoderm | Equivalent | The two continuous effects divide the oil count into at most two and at least three. |
| Falling Timber | First | The second source must be a separate announced target and may be announced only after choosing kicker. The first writer binds the condition expressly to kicker. |
| Forget | Equivalent | The draw count is the number actually discarded. Both use its result. |
| Groom's Finery | First | The named attachment must still be Equipment. The other draft omitted the subtype. |
| Gruesome Discovery | Equivalent | An unrestricted hand filter and an explicit Card filter select the same cards in a hand. |
| Guardian of the Ages | First | The source may have defender after it stops being a creature. Testing all permanents matches the trigger condition. |
| Homarid | Equivalent | An exact counter comparison and equal minimum and maximum measure the same number. |
| Inquisitor's Snare | Equivalent | Both forms announce an attacker or blocker and keep the chosen source for prevention after it leaves combat. |
| Instill Furor | Second | The granted trigger checks whether its source attacked, including after it stops being a creature. |
| Karsus Depthguard | Equivalent | Both give the attack permission to the source at power five or greater. Only a creature can use it. |
| Korlash, Heir to Blackblade | Equivalent | The source is on the battlefield, so the explicit other-card predicate on the named discard is redundant. |
| Oriss, Samite Guardian | First | The cast and attack restrictions must both refer to the targeted player. Their existing and later creatures are covered. |
| Outmuscle | Second | The creature receives indestructible after the fight. Rulings distinguish a missing first target from a missing second one. |
| Page, Loose Leaf | Equivalent | The source is on the battlefield, so either cost can discard only a different card with the full printed name. |
| Sandstalker Moloch | Equivalent | At least one opponent spell matching either color is the same as at least one matching blue or at least one matching black. |
| Skoa, Embermage | Equivalent | The source is on the battlefield. The discard uses its full name and the cost also sacrifices two Mountains. |
| Skull Raid | Equivalent | Drawing the difference gives zero cards when two were discarded. The other record spells out the zero case as a condition. |
| Soul Parry | Combined | Use the first writer's reference to the entire target group and the second writer's numeric minimum of one. |
| Spectral Cloak | First | The Aura may enchant any legal creature. The untapped predicate determines shroud and follows its current host. |
| Spiritual Sanctuary | Equivalent | Both count a Plains controlled by the upkeep player. Plains is a land subtype. |
| Swimmer in Nightmares | Equivalent | Both records use one graveyard with ten or more cards, never a sum across players. |
| Tahngarth's Rage | Equivalent | Both encodings check the current host's attacking status for the same two stat changes. |
| Talon of Pain | First | The damage may come from a token. The second writer's Card filter excludes tokens. |
| Tek | Equivalent | The five bonuses are independently enabled by the five basic land subtypes. |
| Tidal Influence | Equivalent | The two encodings test exactly one tide counter. |
| Treva, the Renewer | First | The first writer explicitly makes gain life conditional on paying the cost, as well as the choice of color. |
| Urborg Stalker | Equivalent | The negatives of black use different predicate shapes and both count the same nonblack permanents. |
| Venarian Glimmer | Equivalent | The explicit Card predicate is redundant in the revealed player hand. |
| Vengeful Firebrand | Equivalent | Both check for a Warrior card in the controller's graveyard. |
| Volition Reins | First | The instruction untaps the enchanted permanent, with no new resolution choice. The intervening if checks whether that host is tapped. |
| Windwright Mage | Equivalent | Both check for an artifact card in the controller's graveyard. |

## Second batch follow-up

The next pass compared 63 outstanding cards, including 12 new independent drafts. Eight pairs compiled to the same rules, eight differed, and 47 could not be compared. Fifteen records passed review. The remaining compiled difference, Alex Wilder, Runaway, still needs the entering creature's original caster when control changes as it enters.

| Card | Decision |
| --- | --- |
| Armament of Nyx | Keep the direct enchantment filter for double strike and the prevention effect conditional on the current host's type. Both apply continuously. |
| Dog Umbra | Apply the attack and block restrictions to an opponent-controlled host. Grant umbra armor while its controller controls the host. |
| Erebos's Titan | A creature card belongs to its owner in the graveyard. Use the explicit opponent ownership predicate. |
| Manor Gargoyle | Defender can remain on a noncreature permanent. Check the source's keyword without requiring the creature type. |
| Mark of Eviction | Both records return the creature and its attached Auras in one batch. Keep the direct bounce encoding. |
| Quakebringer | On the battlefield the upkeep trigger is unconditional. In the graveyard it checks for a Giant permanent when it triggers. |
| Velukan Dragon | Subtract one from the completed roll, then apply that power bonus until end of turn. |

The subsequent pass accepted Descendant of Soramaro, Encircling Fissure, Flowering Lumberknot, Lurebound Scarecrow, Might Makes Right, Realm Razer, and Sorin of House Markov. Lurebound Scarecrow's two predicates are equivalent. Sorin's records differ in the order of independent filters.

The remaining Conduit of Storms comparison differs on when the mana trigger expires. A later turn cannot satisfy the printed deadline. Perilous Predicament and Structural Collapse need players to choose different required objects before sacrificing them together. Tropical Storm needs one damage event whose amount includes both applicable clauses for a blue creature with flying. Sphere of Annihilation must use the source's counters before it leaves and exile all qualifying objects together.

| Card | Decision on the history condition |
| --- | --- |
| Erayo, Soratami Ascendant | Identify the fourth cast at the event. A fifth cast while the trigger is on the stack cannot stop the flip. |
| Erg Raiders | Use the no-attack condition at the end step and check the control exception when the damage would be dealt. The March 2018 ruling includes both entries and control changes. |
| Impatience | Count casts by the end step's player. The October 2004 ruling counts a cast even if the spell was countered. |
| Mad Dog | The intervening condition needs both attack history and control history for the same incarnation. |
| Predatory Advantage | As confirmed by the May 2009 ruling, count the triggering opponent's creature casts at the end step and again as the ability resolves. |
| Alex Wilder, Runaway | Keep the trigger for the source or another creature you control. Test who originally cast that permanent before checking its casting zone. |

## Third paired review

| Cards | Decision |
| --- | --- |
| Dovin, Hand of Control, Kiora, the Crashing Wave, and Soratami Cloud Chariot | Use the second draft's expressly announced target for both directions of protection. The filters apply when choosing the target, and the shield refers to that object after resolution (CR 115.1, 608.2b, 615.1). |
| Well of Knowledge, Breaking Wave, Morgue Burst, and Heretic's Punishment | Both drafts compile to the same rules. |
| Foul Renewal | Keep the condition that a card actually returned to hand. A legal battlefield target does not make an illegal graveyard target supply a toughness (CR 608.2b, 608.2h). |
| Prowl, Stoic Strategist | A Vehicle need not currently have the artifact card type. Keep the subtype alone with the tap and distinctness restrictions (CR 205.3g, 613.1d). The linked-play trigger still needs importer support. |
| Sands of Time | Both drafts toggle the same permanents in the same event. The static effect skips each untap step while it applies (CR 500.11, 608.2f). |
| Aurora Champion, Bull-Rush Bruiser, Khorvath Brightflame, and Sickle Dancer | Match the specified subtype across the team, including noncreature permanents with that subtype. The three attack triggers check the condition at trigger time and again at resolution (CR 102.3, 205.3m, 603.4). |
| Regna, the Redeemer | Count any teammate's life gain during the turn, with the intervening check at both trigger and resolution (CR 102.3, 603.4). |
| Azra Bladeseeker | Each teammate makes a separate discard choice. Draw after that round only for players who actually discarded (CR 101.4, 608.2c). |

## Combat drafts

An independent pass drafted all 34 names before comparing records. Initially, 21 pairs compiled the same, five differed, seven were blocked on at least one side, and one had a mismatched anchor.

| Cards | Decision |
| --- | --- |
| Decorated Champion, Rushblade Commander, Sylvia Brightspear, and Thrasher Brute | Keep the subtype and team scope. A teammate's qualifying permanent counts (CR 102.3, 205.3m). |
| Dragon Hunter and Kemba's Legion | Use the explicit creature filter for blocking Dragons and the Attachment-to-Source filter for counting Equipment (CR 509.1a, 509.1b, 702.17c). |
| Ever-Watching Threshold | Group relevant attacks by the declaring opponent. One opponent attacking two qualifying destinations triggers once. Two opponents trigger separately (CR 508.3, 603.2c). |
| Kytheon, Hero of Akros | Count the other creatures actually declared as attackers in that combat, including those that have left combat. Keep the back-face opponent target and its deadline (CR 508.3a, 511.2, 603.4). |
| Melee | Rebuild the spell from both printed instructions and retain its casting restrictions. The delayed event includes a creature that entered attacking and identifies that same creature for untapping and removal from combat (CR 506.4, 509.5g, 603.7). |
| Nahiri, the Unforgiving | The first loyalty ability compels an attack on a player if able through the beginning of the controller's next turn. Compleated still needs importer support (CR 508.1d, 611.2a). |
| Rhoda, Geist Avenger | Use the existing +1/+1 counter kind. A tap caused by declaration is excluded (CR 122.1a, 508.1f). |
| Sting, the Glinting Dagger, and Trailblazer's Torch | Use current blocking relations. The Torch's trigger refers to the creature from its event, even if the Equipment was moved to a different host (CR 506.4, 509.1h, 113.7a). |
| Brutal Hordechief | Both drafts set a global chooser for blocks. Keep the record out until the chooser can be limited to creatures the controller's opponents control, including during a shared team turn (CR 508.1a, 509.1a, 102.3). |

## Delayed mana, combined damage, and simultaneous exile

| Card | Decision |
| --- | --- |
| Conduit of Storms | The attack creates one delayed trigger for its controller's next main phase that turn. If no such main phase occurs, the trigger expires. The front gives one red mana, and the back gives two colorless mana (CR 603.7a, 603.7b, 113.7a). |
| Tropical Storm | Calculate both contributions before dealing damage. Blue creatures without flying take one damage, and blue creatures with flying take one more than the chosen X in the same event (CR 608.2c, 120.4b). |
| Sphere of Annihilation | Use the source's counters and select the whole exile batch before moving any of its members. The source and all qualifying permanents and creature cards move together. Phase's original record split this into two events. The approved correction replaces that trigger (CR 608.2f, 608.2h, 113.7a). |

## Entry replacements and characteristic size

| Card | Decision |
| --- | --- |
| Ajani Goldmane | The token has a characteristic-defining ability. Its size changes with its controller's life, including after the token changes controllers (CR 109.5, 604.3, 613.4a). |
| Mariposa Military Base | Choosing tapped entry is sufficient to apply the counter instruction. A counter replacement can prevent the rad counters while the land still enters tapped (CR 614.1, 614.12, 609.3). |
| Master Biomancer | Measure the existing source as the creature enters. The counters and the added subtype belong to one replacement, and the subtype persists even after the source leaves or if there are zero counters to place (CR 614.6, 614.12, 611.2a). |

## First two batch 20 comparisons

| Card | Decision |
| --- | --- |
| Shadow of Mortality | The guarded difference and the shortfall quantity agree. Compute the reduction from starting life minus current life during casting, and apply it only while current life is lower (CR 601.2f). |
| Hateful Eidolon | Both records measure the attachment group immediately before the death event. Count Auras controlled by the ability's controller whose attachment is the dying creature, even when the Aura or the Eidolon leaves in the same event (CR 603.10a, 608.2h). |

## Second writer 7

The independent draft is `second-7.json`. All 91 records cover their printed lines. The first comparison found 12 matching pairs, 15 compiled differences, and 64 pairs for which at least one record needed a different encoding or engine support. After reviewing the rules, 28 more records compiled with the agreed behavior. One of these was already accepted upstream. The other 51 are still open.

| Card | Rule | Decision |
| --- | --- | --- |
| Choose Your Champion | CR 115.1d, 608.2d | Name the opponent as a target when the trigger goes on the stack and let that opponent choose any player on resolution. |
| City of the Daleks | CR 111.2, 508.1d, 603.7b | Create the tokens together, give each its own defender and haste, and sacrifice the group at the next end step. |
| Crovax | CR 603.2c | The combined recipient filter counts each creature or player dealt damage by a creature you control. |
| Dennick, Pious Apprentice | CR 108.2b, 603.2c | Use the first draft's nontoken condition because a token reaching a graveyard does not count as a creature card. |
| For Each of You, a Gift | CR 111.2, 508.1d | Use the batched creation effect so the tokens enter together and each keeps its own defender requirement. |
| I Am Untouchable | CR 314.4, 904.11 | Use the scheme's command-zone scope for both hexproof effects and abandon it only after the combat damage trigger resolves. |
| Interplanar Tunnel | CR 608.2c, 312.7 | Browse until five planes are found, keep one on top and randomize the bottom group, including revealed phenomena. |
| Invoke Despair | CR 115.1a, 608.2c | Both readings target an opponent and check the sacrifice result separately for each of the three types. |
| Linessa, Zephyr Mage | CR 601.2h, 608.2d | Keep the full card name in the discard cost and let the targeted player make the four choices in order as the ability resolves. |
| Maelstrom Djinn | CR 702.63b, 603.2c | Grant both vanishing triggers, using the counter-removal event for the last counter so a counter added later cannot stop the sacrifice. |
| Mortal Flesh Is Weak | CR 119.5, 608.2h | Apply the life adjustment to all opponents in one event, using the minimum from before any life totals change. |
| New Argive | CR 700.6, 608.2c | The first draft explicitly filters for historic cards in the library and places the rest on the bottom in random order. |
| Norn's Seedcore | CR 101.1, 901.11 | The browse effect walks to the found plane while leaving all current planes face up. |
| Pay Tribute to Me | CR 101.4, 608.2c | Each sacrifice round gathers all opponents' choices, and the land count belongs to the archenemy at the start of the second round. |
| Perilous Predicament | CR 101.4, 701.21a | Use a single distinct sacrifice so opponents choose both required permanents before any are moved. |
| Pools of Becoming | CR 608.2c, 901.7 | Order the hand before drawing the same number, then use the planar browse effect separately for chaos on the revealed planes. |
| Rotted Ones, Lay Siege | CR 111.2, 508.1d | Create all tokens together and keep a lasting defender requirement on each token. |
| Sentinel | CR 608.2h, 613.4b | Use the first draft's two-way combat relation and set base toughness from the target's power at resolution. |
| Spatial Merging | CR 101.1, 901.11 | Use one planar browse effect to enter both found planes together and let the controller order the remaining revealed cards. |
| Structural Collapse | CR 101.4c, 701.21a | Choose two distinct permanents if possible, sacrifice them together, and deal damage to the announced player afterward. |
| The Fertile Lands of Saulvinia | CR 605.1b, 901.7 | Keep the land's mana trigger and use the browse effect to cause chaos on the found plane before ordering the bottom group. |
| To the Slaughter | CR 608.2c, 701.21a | Use one instead condition and the distinct sacrifice for the two requirements, so the first sacrifice cannot turn on delirium during the ability. |
| Venser, Visionary Traveler | CR 115.1c, 400.7d, 614.12 | Keep the entry replacement, and use one optional nonland target slot for each opponent for the last loyalty ability. |
| Which of You Burns Brightest? | CR 115.1d, 608.2g | Announce the opponent or planeswalker before resolution, then apply one damage event only after the resolving payment. |
| You Are Unworthy of Mercy | CR 101.4, 608.2c | Check the land count once to select one batch of one or three sacrifices per opponent. |
| Conduit of Storms | CR 505.1, 603.7b | Use the available current-turn gate with the next main phase on both faces, including during turns with more than one combat. |
| Sphere of Annihilation | CR 608.2c, 608.2h | The merged correction snapshots the counter count and exiles the whole set together, which agrees with the independent draft. |
| Tropical Storm | CR 120.4, 608.2c | Use one damage event with the blue-creature bonus added before applying damage to each recipient. |

### Open records

| Card | Rule | Work still needed |
| --- | --- | --- |
| All Hallow's Eve | CR 113.6b, 603.4, 608.2c | Put counters on the spell as it moves to exile and support an exile upkeep trigger that returns all graveyard creatures in one event. |
| Cheering Fanatic | CR 201.4, 601.2f | Choose a card name and give all players a turn-long cost reduction tied to that particular choice. |
| Cosima, God of the Voyage | CR 400.7j, 603.4, 608.2h | The front needs a granted trigger on the exile incarnation and a saved pre-return count, and the back needs a permission to play only lands from that exile group. |
| Darigaaz Reincarnated | CR 113.6b, 603.4, 614.1a | Support upkeep from exile, including checking the counter condition when the ability triggers and resolves. |
| Darksteel Garrison | CR 301.6, 702.67a | Recognize fortify and the attached land as both the recipient of indestructible and the source of the tap event. |
| Disorder | CR 120.4, 608.2h | Snapshot which players control a white creature and deal the damage to those players and the creatures in one event. |
| Dragonlord's Prerogative | CR 113.6g, 601.2b, 601.2h | Preserve both the reveal payment and Dragon control at casting time for the stack restriction. |
| Drana and Linvala | CR 113.1, 602.2, 613.1f | Grant the source the opposing creatures' activated abilities and allow any color of mana only for those abilities. |
| Durnan of the Yawning Portal | CR 400.7g, 702.125a | Carry undaunted onto the spell cast using the long-lived permission. |
| Ensign Pavel Chekov | CR 101.4, 400.7j, 608.2d | Save the exiled cards by opponent, choose at most one land for each owner, and give permission only for those choices. |
| Essence of the Wild | CR 614.12, 707.5 | Apply an entry copy replacement to other creatures before they enter. |
| Etched Host Doombringer, Portent Tracker | CR 310.8, 608.2d | Test who protects the announced battle at resolution and apply just the matching counter instruction. |
| Glamorous Outlaw, Masked Bandits, Rakish Revelers, Shattered Seraph, Spara's Adjudicators | CR 400.7j, 611.2a | Give a land a mana ability that ends when the particular exiled card is cast from exile. |
| Grave Scrabbler | CR 400.7d, 702.35a | Retain the madness casting choice for the creature's enters trigger. |
| Inspired Idea | CR 514.1, 702.148a | Change maximum hand size for the rest of the game when using the ordinary spell text. |
| Jegantha, the Wellspring | CR 107.4b, 106.6 | Restrict the produced mana to nongeneric payments. |
| Kang, Suspicious Captain | CR 611.2b, 701.15a | Tie both goad effects to control of the source and batch attackers from any player for the second trigger. |
| Kosei, Penitent Warlord | CR 603.2c, 608.2h, 613.1f | Use the same combat damage amount for the card draw and the damage to the other opponents. |
| Monastery Raid | CR 702.173a, 608.2c | Read the freerunning cost and bind the exile count to the chosen X only when that cost was paid. |
| Monstrous War-Leech | CR 400.7d, 614.12 | Mill before the creature enters, using the kicker payment from the spell. |
| Moonhold | CR 305.1, 601.2h, 611.2a | Add a targeted land-play restriction alongside the spell restriction, each gated by its own color of mana spent. |
| Mungha Wurm | CR 502.3 | Limit the lands selected for untapping during the controller's untap step. |
| Nicol Bolas, Dragon-God | CR 606.2, 608.2d, 613.1f | Grant other planeswalkers' loyalty abilities and let each opponent choose between a hand card and a permanent for the first loyalty ability. |
| Nine-Lives Familiar | CR 400.7e, 603.7c, 608.2h, 614.12 | Record the casting condition and carry the counter count from before death to the delayed return. |
| Otherworldly Escort | CR 400.7j, 603.10a, 613.1d | Check the creature's former subtype, set the returned object's subtypes and filter the target by damage to the activator. |
| Overlaid Terrain | CR 614.12, 701.21a | Sacrifice the lands together as the enchantment enters. |
| Pendant of Prosperity | CR 110.2, 608.2c, 608.2d | Give the activator and the owner separate draws and land choices, even if they are the same player. |
| Persecute, Void | CR 608.2c, 701.9a | Discard every matching card after revealing the target's hand, and bind Void's single number to both of its affected groups. |
| Pharika's Spawn | CR 400.7d, 702.138c | Apply the escape entry counters and use the same casting fact for the sacrifice trigger. |
| Ral, Monsoon Mage | CR 400.7j, 712.11a | Verify the optional transformed return and grant free casts for the union of instants and sorceries on the back face. |
| Rescuer Sphinx | CR 614.12, 614.12a | Offer the bounce before the Sphinx enters and add the counter only if that move was chosen. |
| Reverse Polarity | CR 120.4, 608.2h | Filter this turn's damage history by artifact source and total actual damage to the controller. |
| Rocket Launcher | CR 113.7a, 603.7c | Check continuous control through the latest turn boundary and destroy the same incarnation at the next end step. |
| Sarkhan's Whelp | CR 602.2, 603.2 | Trigger on an ability activation by the controller from a planeswalker with the Sarkhan subtype. |
| Scaleguard Sentinels | CR 400.7d, 601.2h, 614.12 | Retain the reveal payment or Dragon control at cast time to decide the entry counter. |
| Shadowgrange Archfiend | CR 101.4, 608.2h, 702.35a | Use simultaneous choices and pre-sacrifice power for the life gain, and accept a madness cost with life and mana. |
| Sheltered Valley | CR 201.5, 614.12, 701.21a | Sacrifice all other controlled permanents of the same name as part of the entry replacement. |
| Sorcerer Class | CR 106.6, 717.2 | Allow the granted mana only for instant and sorcery spells or paying to gain a Class level. |
| Soul Separator | CR 608.2h, 707.9 | Read the exiled card's power and toughness separately for the Zombie and preserve the copy exceptions for the Spirit. |
| Soulquake | CR 400.7, 608.2c | Return graveyard cards and battlefield creatures in one event so simultaneous zone interactions see both groups. |
| Titania, Rugged Rumbler | CR 601.2b, 702.21a | Keep the alternative payment choices both as an additional casting cost and in the ward trigger. |
| Transmutation Font | CR 201.3a, 601.2h | Require three artifact tokens with different names in one activation cost. |
| Veiled Serpent | CR 205.1a, 508.1c, 611.2a | Replace the enchantment type for that incarnation and retain the defender's Island restriction. |
| Void Stalker | CR 400.7j, 608.2c | Move both creatures to their owners' libraries together and shuffle each affected library once. |
| Watcher of Hours | CR 113.6b, 603.2, 702.62a | Support suspend timing and watch for actual time counter removals by the controller while the card is exiled. |

## Supplementary follow-up

Of the 47 queued names, 18 were already drafted and accepted in round 7. The other 29 independent drafts are in `second-6.json`. Ten pairs compiled to the same rules, six differed, and thirteen could not be compared. Fifteen additional records passed review. Fourteen are open, including one matching pair with an engine behavior gap.

| Card | Rule | Decision |
| --- | --- | --- |
| Every Last Vestige Shall Rot | CR 115.1d, 608.2g | Announce the player before resolution and apply the paid X to the group the player controls when the ability resolves. |
| Mount Keralia | CR 113.7a, 608.2h, 901.11b | The departing plane deals the damage using its last known pressure counter count, and the prevention matches planes with that name. |
| Orzhova | CR 101.4, 115.1d, 901.11b | Return the graveyard creatures together and bind each optional exile target to a different opponent's graveyard. |
| Prime Minister's Cabinet Room | CR 102.3, 115.1d, 701.38 | Keep separate slots for the copiable creature and the optional recipient, and let the vote include any creature outside the controller's control. |
| The Hippodrome | CR 115.1d, 608.2d, 608.2h | The target may be any creature and the controller decides whether to destroy it only if its power qualifies at resolution. |
| The Wilds | CR 608.2h, 701.21a | Count the actual sacrifice for the first Food and use the sacrificed object's last known toughness to decide whether to make the second. |
| My Followers Ascend | CR 115.1d, 608.2d | Choose a controlled creature during resolution and grant both keywords to that creature, or choose the token branch when none is controlled. |

| Open card | Rule | Work still needed |
| --- | --- | --- |
| Bowie Base One | CR 701.15a, 702.14a | Bind the target's controller to the next player in turn order and grant islandwalk through end of turn. |
| Every Hope Shall Vanish | CR 101.4, 701.9a, 701.20a | Reveal all opponents' hands before choosing a card in each, then discard the choices together. |
| I Call for Slaughter | CR 111.2, 120.4b | Give the tokens their own death triggers and haste, and attach a damage increase to every source controlled by the archenemy for the turn. |
| I Call on the Ancient Magics | CR 701.23d, 701.23i, 701.24 | Make the other players' searches simultaneous and leave all shuffles until after the scheme controller's search. |
| Ketria | CR 608.2c, 701.11a | Keep the last card distinct from the other exiled cards and let the controller choose its destination. |
| The Maelstrom | CR 608.2d, 701.20a | Keep the same revealed top card through both decisions, and bottom it if it was revealed and stayed in the library. |
| The Western Cloud | CR 111.2, 120.4b | Use every created Treasure as a distinct source in the single damage event. |
| Windriddle Palaces | CR 305.1, 601.2, 701.20a | Let the planar controller play the visible top card of any player's library with normal timing. |
| Grixis | CR 113.6, 702.84a | Grant unearth to qualifying creature cards in the planar controller's graveyard and use each card's own mana cost. |
| Stormcage Containment Facility | CR 118.9, 702.138a | Grant escape in the planar controller's graveyard, using each card's own mana cost and three other cards for payment. |
| Edge of Malacol | CR 502.3, 614.1a | Replace the turn-based untap of the planar controller's creatures with counters and preserve ordinary untap effects. |
| TARDIS Bay | CR 702.85a, 901.6 | Both drafts compile, but casting permissions must follow the planar controller when a new player takes control. |
| The Pit | CR 101.4, 111.2, 603.2 | Gather every player's token choice before simultaneous creation, and give each Demon its own upkeep trigger. |
| Your Own Face Mocks You | CR 608.2b, 614.1a, 707.2 | Copy the legal targets together, then use the number of tokens actually created after replacement effects to determine the remaining tokens. |

## Preferred readings for the third writer

These are rule judgments for the open records. Both means the drafts agree on the point that needs engine support. Neither records the combined behavior a third draft needs to express.

| Open card | Preferred draft | Rule | Reason |
| --- | --- | --- | --- |
| All Hallow's Eve | Second | CR 113.6b, 603.4, 608.2c | Use the exile upkeep condition and the single all-graveyards return after the last counter comes off. |
| Bowie Base One | Second | CR 115.1d, 701.15a, 702.14a | Use the next player in turn order for the goad target and the announced creature for the islandwalk grant. |
| Cheering Fanatic | First | CR 201.4, 601.2f, 611.2a | Its cost reduction explicitly reaches spells of every player, with a separate chosen name for each resolution. |
| Cosima, God of the Voyage | Second | CR 400.7j, 603.4, 608.2h | The front needs the exile incarnation's granted landfall trigger and one saved counter total for both the return and draw. |
| Darigaaz Reincarnated | Both | CR 113.6b, 603.4, 614.1a | Both check for a counter in exile at trigger and resolution, then test the remaining count after removal. |
| Darksteel Garrison | Second | CR 301.6, 702.67a | It accounts for the fortify activation as well as the fortified land's abilities. |
| Disorder | Second | CR 120.4b, 608.2h | One damage event uses the white creatures and their controllers as recipients. |
| Dragonlord's Prerogative | Second | CR 113.6g, 601.2b, 601.2h | Its optional-payment and casting-time control conditions identify the two facts that protect the spell. |
| Drana and Linvala | Both | CR 113.1, 602.2, 613.1f | Both take only opponents' creature activations and scope flexible mana to the granted abilities. |
| Durnan of the Yawning Portal | Second | CR 400.7g, 702.125a | Put undaunted on casts made through the linked permission. |
| Edge of Malacol | Second | CR 502.3, 614.1a | Its turn-based qualifier keeps untaps from effects outside the replacement. |
| Ensign Pavel Chekov | Second | CR 101.4, 400.7j, 608.2d | Form each owner's exile group first and give the controller play permission only for the chosen land from each group. |
| Essence of the Wild | Second | CR 614.12, 707.5 | An as-enters copy determines the new creature's initial characteristics. |
| Etched Host Doombringer | Second | CR 310.8, 608.2d | Announce the battle as a mode target and test its protector during resolution to select one counter instruction. |
| Every Hope Shall Vanish | Second | CR 101.4, 701.9a, 701.20a | Reveal all hands first, choose one card from each eligible hand, and discard the choices together. |
| Glamorous Outlaw | Second | CR 400.7j, 611.2a | Tie the land ability to the exact exiled card being cast from exile. |
| Grave Scrabbler | Both | CR 400.7d, 603.4, 702.35a | Keep the madness payment as the entry condition and treat the return choice as optional at resolution. |
| Grixis | Second | CR 113.6, 702.84a | Qualify creatures by any of the three colors and make each graveyard card supply its own unearth cost. |
| I Call for Slaughter | Second | CR 111.2, 120.4b, 614.1a | Give each token its own death trigger and apply the turn-long increase to sources the archenemy controls when they deal damage. |
| I Call on the Ancient Magics | Neither | CR 101.4, 701.23d, 701.23i, 701.24 | Finish the other players' searches and moves as a group, allow the controller's search, then have every player shuffle their own library. |
| Inspired Idea | Second | CR 514.1, 702.148a | Change the player's maximum hand size for the rest of the game only on the uncleaved spell. |
| Jegantha, the Wellspring | Both | CR 106.6, 107.4b | Both restrict the resulting mana units to nongeneric payments. |
| Kang, Suspicious Captain | Second | CR 508.3, 611.2b, 701.15a | Include the separate batched attack trigger and end both goad effects when control of Kang ends. |
| Ketria | Second | CR 608.2c, 701.11a | Track the last card of the actual exile sequence so the controller can choose between its two destinations. |
| Kosei, Penitent Warlord | Second | CR 603.2c, 608.2h, 613.1f | Require the Aura, Equipment and any counter, and reuse one combat damage amount for draw and damage to the other opponents. |
| Masked Bandits | Second | CR 400.7j, 611.2a | End the granted mana ability when the linked card is cast from exile. |
| Monastery Raid | Second | CR 702.173a, 608.2c | Use the chosen X only after the freerunning payment and preserve the permission to play the exiled lands as well as spells. |
| Monstrous War-Leech | Both | CR 400.7d, 614.12 | Both put the kicker-conditioned mill before the creature enters. |
| Moonhold | Second | CR 305.1, 601.2h, 611.2a | Apply each color's restriction independently to the same announced player, including when both conditions hold. |
| Mungha Wurm | Both | CR 502.3 | Both impose a limit on the controller's turn-based land untaps and leave other untap effects available. |
| Nicol Bolas, Dragon-God | Second | CR 606.2, 608.2d, 613.1f | Include the full loyalty suite, with a hand-or-permanent choice for each opponent's exile. |
| Nine-Lives Familiar | Second | CR 400.7e, 603.7c, 608.2h | Include the death trigger and carry its last revival-counter count less one to the delayed return. |
| Otherworldly Escort | Neither | CR 400.7j, 603.10a, 614.12 | Combine the former-subtype test and new-incarnation binding with the subtype change applied as the object returns. |
| Overlaid Terrain | Second | CR 614.12, 701.21a | Its all-lands operation selects and sacrifices the entire group during entry. |
| Pendant of Prosperity | First | CR 110.2, 608.2c, 608.2d | Its independent sibling steps ensure the owner's draw and choice still happen if the activator declines. |
| Persecute | Second | CR 608.2c, 701.9a | Discard the full revealed group that matches the chosen color. |
| Pharika's Spawn | Second | CR 101.4, 400.7d, 702.138c | Record the escape condition on both the entry counters and a batched non-Gorgon sacrifice by each opponent. |
| Portent Tracker | Second | CR 310.8, 602.2b, 608.2d | Use one announced battle and check its protector during resolution. |
| Rakish Revelers | Second | CR 400.7j, 611.2a | Bind the land grant to casting the exact linked card from exile. |
| Ral, Monsoon Mage | Second | CR 400.7j, 712.11a | Preserve the front's optional transformed return and the back's union of instants and sorceries. |
| Rescuer Sphinx | Second | CR 608.2d, 614.12, 614.12a | Put the one optional return choice inside the entry replacement and add the counter only after that choice succeeds. |
| Reverse Polarity | Second | CR 120.4, 608.2h | Sum actual damage to the controller from artifact sources, including sources that have since left. |
| Rocket Launcher | Both | CR 113.7a, 603.7c | Both use continuous control since the latest turn began and tie the delayed destruction to the firing incarnation. |
| Sarkhan's Whelp | Second | CR 602.2, 603.2 | Identify the controller as the activator and separately require a Sarkhan planeswalker as the ability source. |
| Scaleguard Sentinels | Second | CR 400.7d, 601.2h, 614.12 | Preserve the optional reveal payment or casting-time Dragon control before the entry replacement is checked. |
| Shadowgrange Archfiend | Second | CR 101.4, 608.2h, 702.35a | Pay both parts of madness and take the maximum last known power from an actual shared sacrifice. |
| Shattered Seraph | Second | CR 400.7j, 611.2a | Bind the mana grant's endpoint to the cast from exile of that activation's card. |
| Sheltered Valley | Second | CR 201.5, 614.12, 701.21a | Sacrifice all other controlled permanents with the same name in one entry replacement. |
| Sorcerer Class | Second | CR 106.6, 717.2 | Keep all three levels and allow the restricted mana to pay either a qualifying spell cost or a class level cost. |
| Soul Separator | Second | CR 608.2h, 707.9 | Read power and toughness separately from the moved card and retain the first token's additive Spirit subtype. |
| Soulquake | Second | CR 400.7, 608.2c | Use a single move for battlefield creatures and graveyard creature cards. |
| Spara's Adjudicators | Second | CR 400.7j, 611.2a | Tie the life of the mana grant to the linked exile cast while keeping the permission available for that incarnation. |
| Stormcage Containment Facility | Second | CR 118.9, 702.138a | Use each creature card's own mana cost and exclude that card from the three other graveyard cards. |
| TARDIS Bay | Both | CR 702.85a, 901.6 | Both preserve the first qualifying spell and the two chaos steps. The engine must use the current planar controller. |
| The Maelstrom | Second | CR 608.2d, 701.20a | Read one top card through the reveal and placement choices, and bottom it only if revealed and still there. |
| The Pit | Second | CR 101.4, 111.2, 603.2 | Collect every choice before creating the token batch and give each Demon its own upkeep trigger. |
| The Western Cloud | Second | CR 111.2, 120.4b | Keep each Treasure as a separate damage source while dealing one event to the creature and planeswalker groups. |
| Titania, Rugged Rumbler | Second | CR 601.2b, 702.21a | Represent the ward payment as the opponent's choice and ensure the spell retains its separate additional cost. |
| Transmutation Font | Second | CR 201.3a, 601.2h | Keep all three token options and require three differently named artifact tokens for the search cost. |
| Veiled Serpent | Second | CR 205.1a, 508.1c, 611.2a | Replace the enchantment type and retain the Island requirement for the defender's land. |
| Void | Second | CR 107.1c, 608.2c, 701.9a | Use one chosen number for the destruction and the complete nonland discard group. |
| Void Stalker | Second | CR 400.7, 608.2c, 701.24 | Move both objects together, then shuffle once for each owner whose library received a card. |
| Watcher of Hours | Second | CR 113.6b, 603.2, 702.62a | Match the actual counter-removal actor while the card is in exile. |
| Windriddle Palaces | Second | CR 305.1, 601.2, 901.6 | Grant the planar controller top-card play access to every library without relaxing normal timing. |
| Your Own Face Mocks You | Both | CR 608.2b, 614.1a, 707.2 | Both require the actual copy batch size after replacements to compute the number of fallback tokens. |

## The third reader's decision

Read on 2026-12-30 against the printed texts and the rules named above. The preferred draft counts for 63 of the 65 cards, and may go to `accepted.json` as soon as the importer reads it and the comparison is clean. Two need a third draft, because neither draft says the whole: I Call on the Ancient Magics (all other players finish their searches before the controller's, and everybody shuffles at the end) and Otherworldly Escort (what it was when it died is the condition, and it already is a Spirit Detective as it returns).

## A second reading of the high-play paper records

Eighteen of the 21 drafts can be accepted. The independent readings are in
[second-10.json](second-10.json). For Hate Mirage, the haste is granted after
copying, so it is not a copiable characteristic (CR 707.2). For Magister of
Worth, all graveyards contribute to one battlefield entry batch (CR 101.4d).
Goblin Traprunner counts the called wins before making one token batch, and
Fateful Handoff chooses the recipient during resolution (CR 608.2d).

Three records still need rules:

- Gale's Redirection needs the target spell's mana value with its chosen X
  before it leaves the stack (CR 202.3e).
- Karai, Future of the Foot needs the casting history of this permanent in the
  current turn, including when it changes controllers (CR 400.7d).
- Mind Funeral needs the target to order the cards that enter their graveyard
  together (CR 404.3).

## The next seven paper records

Four readings compile to the same rules. See the Unwritten uses one branch
selected before either creature enters. Vault 112: Sadistic Simulation offers
a choice of how much energy to pay and skips the rest of the chapter at zero.
Bounding Felidar still needs to count the group selected by the counter
instruction even if counters are prevented or the group changes during it.

## Twenty-seven more paper records

The independent readings are in [second-29.json](second-29.json). Both drafts
were checked against the card rulings before settling 22 records.

- Not Forgotten creates the Spirit after moving the card (CR 608.2c).
- General Tazri measures colors and fixes both the bonus and the affected
  creatures at resolution (CR 608.2h, 611.2c).
- Goblin Festival chooses the ability controller's opponent after a loss
  (CR 113.7a, 608.2d).
- Glissa Sunseeker announces an artifact target and checks the mana pool at
  resolution (CR 115.1d, 608.2h).
- Relic Axe gives every equipped creature the base bonus, with one more power
  for a Warrior (CR 613.1g).
- Savage Punch announces both targets and pumps the first before the fight.
  An illegal second target prevents the fight alone (CR 608.2b, 701.12b).
- Reclaim the Wastes chooses one search size before searching (CR 608.2c).
- Nullstone Gargoyle uses the history of all players' noncreature spells
  before the triggering cast (CR 603.2).
- Smoldering Stagecoach grants cascade separately to the next instant and
  the next sorcery. Its characteristic-defining ability is preserved
  (CR 604.3, 702.85a).

Keeper of the Mind, Rix Maadi Guildmage, and Wicked Akuba need player target
predicates. Keeper checks the hand sizes only during announcement. Wicked
Akuba needs damage history for its current incarnation (CR 115.1d, 400.7).
Vengeful Pharaoh needs verification of simultaneous damage grouping by
recipient (CR 510.2, 603.2c, 603.4). Escape Detection awaits freerunning
support from part A (CR 702.173).

## Batch 20 records with existing rules

[Second readings](second-20.json) include Shadow of Mortality and Ugin's
Mastery. The cost reduction is the difference from starting life, with a
floor of zero (CR 601.2f). The attack trigger checks total power at declaration
and chooses a face-down creature during resolution (CR 508.3, 608.2d).

### Batch 20 resolution rules

- Tibalt's Trickery uses the targeted spell's controller and its name at
  resolution. The cast offer uses only the matching card and the cleanup
  uses every card exiled by the instruction (CR 608.2c, 608.2g, 608.2h).
- Call the Coppercoats counts creatures controlled by the legal player
  targets, once for the entire token batch (CR 601.2c, 608.2b).
- Glimpse the Impossible retains the exile group and counts only the cards
  that reach the graveyard (CR 400.7j, 603.7c).
- Turntimber Symbiosis checks the selected card in the library before
  applying any entry replacement (CR 608.2h, 614.12).
- Planar Nexus applies every nonbasic land subtype in all zones
  (CR 205.3i, 604.3, 613.1d).

Battle Angels of Tyr retains its printed myriad trigger. Its three tests each
compare the damaged player to every other player during resolution
(CR 603.2c, 608.2h). Sab-Sunen checks all kinds of counters, including the
counter just placed by its main-phase trigger (CR 122.1, 608.2c).

Goblin Welder requires both targets to remain legal. Entry replacements see
the old battlefield, and graveyard arrival triggers see the final battlefield
(CR 608.2b, 614.12, 701.21a). Detection Tower lets only the ability controller
ignore opposing hexproof for that turn (CR 611.2a, 702.11b, 702.11c).

Akiri groups the equipped attackers by the player they attack. The activated
ability remembers the former host and grants indestructible even if that host
was already tapped (CR 508.3, 608.2c, 701.3d). Delina gives each token a copiable
end-of-combat trigger and offers another roll only after making the copy on a
qualifying result (CR 706.2, 707.9a).

Bounding Felidar counts the creatures selected by its counter instruction
even when they cannot receive counters (CR 608.2c, 614.1e). Vengeful Pharaoh
groups simultaneous combat damage by recipient and rechecks the source's
graveyard incarnation before resolving (CR 400.7, 510.2, 603.4).

Hope of Ghirapur checks the ability source's original incarnation when
announcing the target and again on resolution (CR 113.7a, 115.1c, 608.2b).
Nelly Borca and Norn's Decree group creatures' combat damage by their
controller. Norn's attack trigger checks the players being attacked for
poison (CR 122.1, 508.3, 510.2, 603.2c, 603.4). Papalymo uses the turn's
life-loss total, then collects each opponent's choice before moving any of
the chosen creatures (CR 101.4, 608.2h, 701.21a).

Necromantic Selection chooses from the cards its destruction actually moved
to a graveyard. The chosen card gains its extra color and subtype as it
enters (CR 400.7j, 608.2d, 614.12). For Teferi, Temporal Pilgrim, the targeted
opponent chooses the returned permanent, and the remaining cards go to
their respective owners' libraries before those owners shuffle
(CR 608.2d, 701.24d).

Biomancer's Familiar spends the exception on the next adapt even if the
creature started with no counters (CR 609.4a, 701.46a). Timeline Culler uses
the same alternative cost and end-step trigger from either eligible zone
(CR 118.9a). Yes Man uses the ability's original controller for the reflexive
trigger and counts quest counters before leaving, for its owner
(CR 113.7a, 603.10a, 603.12).

### Next quick reviews

Two of the 12 records in [the second reading](second-43.json) compiled to
the same rules as the first reading before settlement. The four Keepers' extra
comparisons apply during announcement. Wicked Akuba and Rix Maadi Guildmage
check turn history again during resolution. In the first reading, the `Player`
form did not pass its controller and history restrictions through the importer
(CR 115.1c, 602.2b, 608.2b).

Pia's Revolution and Reins of Power also need their opponent restriction
to survive import. Choosing damage for Pia's Revolution is sufficient even
if that damage is prevented. Rhystic Syphon skips both effects if the target
pays. Liliana keeps the two abilities Phase read and repairs the one that
divides permanents into piles (CR 608.2b, 608.2c, 608.2d).

## Batch 22

The second writer drafted all 60 records before reading the first drafts.
The accepted pairs use the following rulings and rules.

| Card | Review decision |
| --- | --- |
| The Balrog, Durin's Bane | The reduction counts permanents sacrificed by any player before the spell's price is fixed, including during earlier priority windows (CR 601.2f, 701.17a). |
| Jin Sakai, Ghost of Tsushima | The mode is chosen when the trigger goes on the stack. The intervening condition checks the same defender and other attackers again on resolution (CR 603.3c, 603.4). |
| Mythos of Snapdax | Both colors must have been spent to change who chooses. A permanent may satisfy multiple types, and the sacrifice follows all choices (CR 101.4, 601.2h, 701.17a). |
| Underdark Rift | The target is announced before rolling. A result deeper than the library puts the card on the bottom (CR 602.2b, 401.7). |
| Botanical Brawler | A prior placement still counts when the observer entered later or the counters were removed. Entry counters are placements (CR 122.2, 122.6). |
| Plasm Capture | The stored mana value includes X on the stack. The ruling of 2013-04-15 applies it even when the spell cannot be countered. The delayed trigger waits for the next first main phase (CR 202.3e, 603.7c). |
| Grolnok, the Omnivore | The counter belongs to the exile incarnation. Any owned card bearing the counter qualifies, regardless of the source that put it there (CR 122.1, 400.7 and the ruling of 2021-11-19). |
| Iron Mastiff | One roll per attacked player produces one applicable result. The middle result uses the original defending player (CR 508.5, 706.2). |
| Lily Bowen, Raging Grandma | Measure power before the branch. Its life gain counts counters actually removed (CR 608.2c, 608.2h). |
| Nissa, Steward of Elements | The optional move uses the top card and current or last known loyalty. The targeted lands retain their land type (CR 608.2h, 613.1d and rulings of 2017-04-18). |
| Vendilion Clique | The ability controller looks privately. Only the chosen nonland card is revealed, and only a choice causes a draw (CR 608.2d, 701.20a). |
| Belt of Giant Strength | The announced equip target supplies its power before the price is paid. The attached effect sets base power and toughness (CR 602.2b, 613.4b, 702.6a). |
| Anax, Hardened in the Forge | Read last known power. The self-death trigger also applies to a token copy of the source (CR 603.10a, 608.2h, 700.7). |
| Nightkin Ambusher | The player's radiation counters apply when that player declares blockers (CR 122.1, 508.5, 509.1b). |
| Sigurd, Jarl of Ravensthorpe | Boast checks that Sigurd attacked. The lore-counter placer is the relevant player, even when someone else controls the Saga (CR 702.142a, 714.3). |
| Berserker's Frenzy | Preserve the casting window, ignore one lower roll, and distinguish required blockers from control of the declaration (CR 509.1a, 509.1c, 601.2e, 706.6). |
| Pia's Revolution | The announced opponent makes the damage choice. The card returns to its owner's hand if they decline (CR 115.1d, 400.7e, 608.2d). |
| Celebr-8000 | Check the equality of both results after rolling them. Apply each bonus once even when both dice show the same number (CR 608.2c, 706.2). |
| Creeping Renaissance | One permanent card type is chosen on resolution. The type list includes battles (CR 205.2a, 608.2d). |
| Starving Revenant | Count the cards the player kept on top while surveilling. Check the graveyard threshold for each draw (CR 603.4, 608.2c, 701.45a). |
| Urdnan, Dromoka Warrior | An attacking creature with a +1/+1 counter is the announced target. Recheck its counter total for the result (CR 115.1d, 608.2b, 608.2h). |
| Feast of the Victorious Dead | The intervening condition counts all creature deaths, and the counters are allocated during resolution without targets (CR 603.4, 608.2d, 700.4). |
| Irencrag Feat | The limit counts spells cast after this one resolves, for its controller only (CR 611.2a). |
| Plague of Vermin | A round in which nobody pays ends the process. Each player's Rats count everything that player paid (CR 119.4, 608.2c). |
| Salvation Colossus | The second draft named a player counter as the cost. Energy is paid as such, and the unearth ability stays a keyword (CR 107.14, 702.84a). |
| Zero Point Ballad | The return is a choice among creature cards that this spell destroyed, made on resolution. It uses the X that was paid (CR 400.7j, 608.2d). |
| Marvo, Deep Operative | Winning any clash triggers, not only the one from its attack. The spell on the stack has to meet the mana value (CR 601.2, 701.30). |
| Mob Verdict | Damage to each player and to their creatures is one event, and it counts the ballots for that player (CR 120.4, 701.38a). |
| Demonlord Belzenlok | The damage counts the cards that reached the hand. The process looks at the mana value of the last one only (CR 608.2c). |
| Fall of Cair Andros | The number is the excess over what was lethal, for each creature on its own (CR 120.10, 603.2c). |
| Ashiok, Nightmare Muse | The permanent's owner chooses from their hand on resolution. The last ability looks at cards that opponents own (CR 108.3, 608.2d). |
| Soul Partition | The surcharge is for a player who is an opponent of this spell's controller. The owner may also play a land (CR 601.2f, 611.2a). |
| Gift of Doom | Attaching happens while it is turned face up and targets nothing. Declining sends it to the graveyard (CR 303.4f, 614.1e, 704.5m). |
| Hostile Negotiations | The first three cards leave before the next three are looked at. Only its controller sees both piles (CR 406.3, 700.3). |
| Warp World | Each owner counts their own permanents, tokens too. Creatures, artifacts and lands enter before enchantments (CR 608.2c, 701.24). |
| Grothama, All-Devouring | The granted ability speaks of the permanent that granted it. Damage counts for who controlled its source at that time (CR 201.5, 608.2h). |
| The Aesir Escape Valhalla | The card is chosen on resolution and linked to this Saga. Chapter two adds up the mana values if there are several (CR 607.2a, 608.2d). |
| Sigarda's Splendor | The life total is noted again on every upkeep, also when no card was drawn (CR 608.2c). |
| Desert Were-Worm | An earlier attack counts even before it was on the battlefield. A second strong attack does not (CR 508.1, 603.2). |
| Change of Plans | Any number of the same targets phase out, chosen after they connived (CR 608.2c, 702.26). |
| Cone of Cold | The tapped creatures stay tapped as a group. The last effect also reaches creatures that enter later (CR 611.2c, 614.1c). |
| Averna, the Chaos Bloom | The land comes from the same exiled cards, after the last one and before the choice to cast (CR 702.85a). |
| Keranos, God of Storms | Only the first card drawn in each own turn is revealed. Its type decides which ability triggers (CR 121.2, 603.2). |
| Havoc Eater | One target for each opponent. The counters add up the power of the creatures that were goaded (CR 601.2c, 701.15a). |
| Scriv, the Obligator | The token is attached to the announced creature as it enters, and its own trigger asks whom that creature attacks (CR 303.4f, 111.3). |
| Game of Chaos | Whoever won the last flip decides. The stake doubles with each flip (CR 608.2c, 705.2). |
| Jace, Architect of Thought | The watch lasts until the controller's next turn. The libraries are searched one after the other, and the cards can be cast from exile on resolution (CR 603.7b, 608.2g, 701.23). |
| Nuka-Nuke Launcher | The watch is on the player who was attacked and lasts through that player's next turn (CR 508.5, 603.7b). |
| Leonin Arbiter | Paying is a special action that any player may take whenever they have priority (CR 116.2d). |
| Jon Irenicus, Shattered One | The effects on the creature last for the rest of the game, whoever controls it (CR 611.2a, 701.15). |
| Danse Macabre | The bonus is the toughness of the creature its controller sacrificed. The choice is among all the sacrificed cards (CR 608.2h, 706.2). |
| Vesuvan Shapeshifter | Entering and turning up offer the same copy. It ends when it is turned face down (CR 707.2, 708.2). |
| Arna Kennerüd, Skycaptain | Every kind of counter is doubled first. Then a copy of each nontoken attachment enters attached to the same creature (CR 303.4g, 707.2). |
| Kaito, Dancing Shadow | The choice is among the creatures that dealt the damage. The second activation needs the return (CR 603.2c, 606.3). |
| Coram, the Undertaker | One land and one spell each turn from any graveyard, if the card came from a library this turn (CR 305.1, 601.3). |
| Polluted Cistern | A card with two types counts for both, and each type counts once for the whole batch (CR 205.2a, 603.2c). |
| Suppression Ray | Creatures that were tapped before are not chosen from. The energy paid is the limit (CR 107.14, 608.2d). |

Karn Liberated waits for a rule that restarts the game (CR 728).

## Batch 24

The second writer drafted all 60 records before reading the first drafts.
Where the two disagreed, the printed text, the rulings and these rules decided.

| Card | Review decision |
| --- | --- |
| Mana Clash | Each round flips both coins together. A round that ends with two heads deals no damage and is the last (CR 608.2c, 705.1). |
| Symmetry Matrix | Power and toughness are read as the creature entered, with every change that applies to it (CR 603.2, 603.6a and the ruling of 2022-10-14). |
| Neerdiv, Devious Diver | Its last known power counts when it is gone. The second ability is two triggers, because casting and activating are two events (CR 603.2, 608.2h). |
| Confounding Conundrum | The condition counts lands that entered under that player's control this turn, checked twice. The player chooses on resolution and may choose any land they control (CR 603.4, 608.2d). |
| Brokkos, Apex of Forever | The permission names the mutate cost only, so the card can't be cast from the graveyard for its mana cost (CR 601.3b, 702.140a). |
| Kamiz, Obscura Oculus | Only the first creature is a target. The second is chosen on resolution, after the counter from conniving (CR 608.2c, 608.2d, 701.50). |
| Spelltwine | Two targets, both needed to cast it. The copies are cast from exile, in either order, and each one that can be cast must be (CR 115.1a, 118.8c, 707.12). It is exiled in any case. |
| Plague Reaver | The ability targets the player. The card returns only from the graveyard, and only if that player is still in the game (CR 400.7, 603.7c, 800.4a). |
| Kassandra, Eagle Bearer | A search of three zones for one card, with a shuffle in any case. The second ability reads the attached Equipment as damage is dealt (CR 510.2, 603.10, 701.23). |
| Aurelia's Fury | Each target gets at least 1 damage. Only what was really dealt damage is tapped or can't cast (CR 120.8, 601.2d, 608.2c). |
| Commander's Insight | The additional cards count the casts of the target player, not of the caster (CR 107.3a, 903.8). |
| Ravenous Rotbelly | The second part is a trigger of its own that keeps the number of Zombies sacrificed (CR 603.12, 701.21a). |
| Modify Memory | One group of two different targets. Whose they are is checked after the exchange (CR 115.3, 608.2c, 701.12b). |
| Spry and Mighty | Two creatures, or none when there aren't two. The difference of their powers is read once for both, before they grow (CR 608.2d, 608.2h). |
| Mirrorwing Dragon | The player who cast the spell gets the copies, one for each other creature of theirs that it could target (CR 707.10, 707.12 and the rulings of 2016-07-13). |
| Surveyor's Scope | The players are counted on resolution. Finding fewer is allowed (CR 608.2h, 701.23b). |
| Mordenkainen | The token has an ability that defines its size, so it counts in every zone and follows the hand of its controller (CR 604.3). Hand and library change places as wholes, without showing a card (CR 701.12). |
| Rampaging Aetherhood | The payment is at least 1 and is made on resolution (CR 107.14, 608.2d). |
| Final-Word Phantom | The permission exists in the end step of each opponent only (CR 601.3b, 513.1). |
| Localized Destruction | The creatures are those with exactly the power that was paid, read as the effect begins, and the set doesn't change afterwards (CR 608.2c, 611.2c). |
| Angel's Trumpet | Only creatures it tapped count for the damage (CR 608.2c and the ruling of 2004-10-04). |
| Overwhelming Splendor | An Aura that enchants a player. Mana abilities and loyalty abilities are both excepted (CR 303.4, 605.1a, 606.1). |
| O-Kagachi, Vengeful Kami | Only declared attacks on the player count, not those on planeswalkers and not creatures put onto the battlefield attacking (CR 506.3, 508.6 and the ruling of 2017-08-25). |
| Frontline Heroism | The copy targets the new token wherever the spell targeted the creature, also for a permanent spell (CR 707.10, 608.3f). |
| Tom, Bert, and William | They come back only when they died as a creature, and are then an artifact without creature types for good (CR 205.1a, 603.4, 603.10a). |
| Sigarda's Vanguard | No targets. The powers must all be different, and one creature alone is a valid choice (CR 608.2d and the rulings of 2021-09-24). |
| Ertha Jo, Frontier Mentor | The token has the ability, not Ertha Jo. An ability that targets several things is copied once (CR 603.2c, 707.10). |
| Blitzwing, Cruel Tormentor | The loss counts all life the player lost this turn, and it converts only when none was lost now. Choosing at random is no die roll, so nothing that hears a roll sees it (CR 608.2c, 701.28, 706.1, 702.162). |
| Nine-Fingers Keene | The Gates are counted after the chosen one entered. Until then the other cards stay looked at in the library (CR 608.2c). |
| Revivify | The number is added to the roll. The cards must have come from the battlefield this turn and still be there (CR 400.7, 706.2). |
| Narset Transcendent | A card left on top is not shown. The next spell from hand gains rebound, also when it already had it, and only one instance counts (CR 603.7b, 701.20a, 702.88c). |
| Commander Liara Portyr | The number of attacked players is counted once as the ability resolves. The reduction holds for all spells cast from exile this turn, not only for those cards (CR 608.2h, 611.2a). |
| March of Reckless Joy | The number of cards to exile is chosen as the spell is cast, and the reduction also applies to X. Two cards in all may be played, lands too (CR 601.2b, 601.2f, 305.1). |
| Officious Interrogation | The creatures of all targeted players count together. Each investigation is an event of its own (CR 601.2f, 608.2b, 701.16). |
| Amzu, Swarm's Hunger | The trigger keeps the greatest mana value of the batch. Only making the token uses up the turn's one time (CR 202.3, 603.2c, 603.2h). |
| Ebony Fly | The choice is made after the roll. It loses other creature types and stays an artifact (CR 205.1b, 608.2c, 706.2). |
| Razorfield Ripper | Either cost pays for both reconfigure abilities. The bonus goes to the creature that attacked and is counted after the energy (CR 602.2b, 608.2h, 702.151). |
| Trap the Trespassers | Votes are for creatures the caster doesn't control, also those of a teammate. All votes are shown together, then the counters come before the tapping (CR 608.2c, 701.38). |
| Círdan the Shipwright | A player may vote for themselves. Each player without votes is asked separately (CR 101.4, 608.2d, 701.38). |
| The Valeyard | The whole choice is faced again, one time after the other. The second vote comes right after the first and may be declined (CR 701.38d, 701.55c). |
| Midnight Crusader Shuttle | An option that can't be done may be chosen. The stolen creature attacks the same player without having been declared (CR 506.3, 508.4, 701.55b). |
| Pirated Copy | The trigger is part of the copy, and it hears every creature with the same name, whoever controls it (CR 201.2, 603.2, 707.9a). |
| Hulking Metamorph | The size is the one it would have entered with, 3/3 when it was cast prototyped (CR 707.9b, 719.3). |
| Jaya's Phoenix | The delayed trigger waits for one loyalty ability this turn. The return works only from the graveyard and is chosen on resolution (CR 113.6, 603.7b, 606.1). |
| Plasma Caster | The chosen creature is a target, so the text "choose target" and the coin stand in one ability (CR 115.1c, 705.2). |

## Batch 23

The second writer drafted 52 of the 60 records from the printed text before reading the first drafts.
The two agreed on all but one reading. Twenty-five of them still wait for a rule.

| Card | Review decision |
| --- | --- |
| Breach the Multiverse | The controller chooses one card for each player after all have milled. All chosen cards enter together, and the creatures that are there then become Phyrexians for good (CR 101.4, 608.2d, 611.2c). |
| Kambal, Profiteering Mayor | The trigger keeps every token of its batch and makes one tapped copy of each. Only the first ability is limited to one time each turn (CR 603.2c, 603.2h, 707.2). |
| Twinning Staff | Each instruction to copy a spell makes one copy more, and only that one may always have new targets. Copies of abilities don't change (CR 614.1a, 707.10). |
| The Chain Veil | Any loyalty ability counts for the first ability, also of a planeswalker that is gone. The second one also reaches planeswalkers that arrive later in the turn (CR 606.3 and the ruling of 2014-07-18). |
| Expropriate | Votes for time are handled first, then those for money. The controller chooses the permanents without targets and keeps them (CR 608.2c, 611.2a, 701.38). |
| Nalfeshnee | The copy has haste and the trigger from the start. On an instant or sorcery they do nothing (CR 113.6, 608.3f, 707.10f). |
| Boseiju, Who Shelters All | The mana remembers what it does, and only on an instant or sorcery spell (CR 106.6). |
| Wyll's Reversal | The spell or ability must have a target when it is chosen and again on resolution. New targets are optional both times (CR 115.7d, 608.2b, 706.2). |
| Invigorate | The caster chooses the opponent, and the life is gained as a cost before the spell is cast (CR 118.9, 601.2h). |
| Phyresis Outbreak | Each creature is measured by the counters of its own controller, after the new ones, once as the spell resolves (CR 608.2c, 608.2h). |
| Barrowgoyf | The number of milled cards is the damage. The card is chosen from the milled ones only when any were milled (CR 608.2c, 701.17). |
| Mirror March | The flips end with the first loss. The tokens that are still there are exiled together at the next end step (CR 603.7c, 705.2). |
| Tivit, Seller of Secrets | The controller may vote twice. Each vote gives one Clue or one Treasure (CR 701.38d). |
| The Millennium Calendar | The step is checked only as the permanents untap, because the trigger resolves in the upkeep. The last ability triggers on the state (CR 502.3, 603.8). |
| V.A.T.S. | The creatures are targets with equal toughness when chosen. One that changed is no longer legal together with the others (CR 601.2c, 608.2b). |
| Earthshape | The power of the land is read after its counters. If the land isn't there any more, its last power counts (CR 608.2c, 608.2h). |
| Erebos's Intervention | The second mode takes from none to twice X cards, from any graveyards (CR 601.2c, 107.3a). |
| Curse of Fool's Wisdom | An Aura on a player. Each card drawn is an event of its own (CR 121.2, 303.4, 702.35). |
| Needle Drop | Any target that was dealt damage this turn, players too. A creature that was dealt damage and became something else later still counts (CR 115.4, 120.6). |
| Fumiko the Lowblood | Attackers are counted as the ability resolves, those of all players (CR 608.2h, 702.45). |
| Desertion | The countered card goes straight onto the battlefield, so it was never in a graveyard. A token copy of a spell ceases to exist (CR 614.6, 701.6a, 707.10a). |
| Chain Assassination | The creature that this spell destroys doesn't count, others that died earlier this turn do (CR 608.2c, 700.4). |
| Battle for Bretagard | The chosen tokens must all have different names. Each one is copied once (CR 201.2, 608.2d). |
| Discerning Financier | "Another player" also means a teammate, so the first draft's opponent was too narrow. The player is chosen on resolution, the Treasure is a target (CR 102.3, 608.2d). |
| Obeka, Brute Chronologist | The active player decides on resolution (CR 608.2d, 725.1). |
| Jin-Gitaxias | The hand size rule lasts while the same player controls the Saga. The last chapter returns the front face (CR 402.2, 611.2b). |
| The Kami War | The defending player chooses a nonland card in the attacker's graveyard. Its mana value is read from the card also after it moved (CR 400.7j, 508.5, 608.2h). |

## Batch 35

The second writer drafted 57 of the 60 records from the printed text before reading the first drafts.
No card is read in two different ways. The records differ only in the words for the same rule.

| Card | Review decision |
| --- | --- |
| Pack Attack | Counts each player once who is attacked themselves. A player whose planeswalker or battle is attacked is not (CR 506.3, 508.1b). |
| Thomil, the Destroyer | The token has a mana cost, so its mana value is seven (CR 111.3, 202.3). |
| Floodgate | A trigger that watches the state of the game. The Islands are counted when the last ability resolves (CR 603.8, 608.2h). |
| Harness Infinity | Hand and graveyard change places at once, also when one of them is empty (CR 701.12f). |
| Celestial Judgment | One creature is chosen for each different power on resolution. They are no targets (CR 115.10a, 608.2d). |
| Teferi's Moat | Only attacks against the controller are ruled out. Their planeswalkers can still be attacked (CR 508.1c). |
| Sentinel's Mark | It counts only if the controller cast it themselves in one of their own main phases (CR 207.2c, 603.4). |
| Soulblast, Corpse Cobble | The power of each creature that was given up is added together, as it last was on the battlefield (CR 608.2h). |
| Withercrown | The granted ability is about the creature's controller, and only the creature itself can be sacrificed for it (CR 109.5, 118.12a). |
| Chandra's Flame Wave | The player and their creatures are dealt damage in one event. The library is shuffled only if it was searched (CR 120.4, 701.23). |
| Distended Mindbender | The two cards are discarded one after the other within one instruction. Only a trigger for a whole group of discarded cards could tell (CR 701.9a). |
| Obscura Interceptor | The second part triggers when it has connived, so its target is chosen only then (CR 603.12, 701.50b). |
| Bronze Cudgels | Each resolution of this ability this turn counts, this one and copies included. The size is set once (CR 608.2h, 611.2c). |
| Evolving Door | The number of colours is read from the sacrificed creature as it last was. The exiled card is cast for its cost while the ability resolves (CR 608.2g, 608.2h). |
| Unblinking Observer | From a graveyard a card with disturb can only be cast for that cost, so mana for "a disturb cost" is mana for such a card there (CR 106.6, 702.146a). |
| Mana-Charged Dragon | Each player pays in turn, the Dragon's controller first, and X is what all paid together (CR 101.4). |
| Brightflame | A colourless target is dealt the damage alone. The life counts all damage that was really dealt (CR 105.2c, 120.4). |
| Heartseeker, Hold for Ransom | The ability belongs to the creature, and the name in it means the permanent that grants it (CR 109.5, 201.5). |
| Biomantic Mastery | The two targets are different players. Each number is counted right before its draw (CR 115.3, 608.2c). |

## Batch 36

The second writer drafted all 60 records from the printed text before reading the first drafts. Each decision
was also checked against the official rulings for the card.

| Card | Review decision |
| --- | --- |
| Kodama of the Center Tree | X is the number of Spirits right before it died, so it counts itself (CR 603.10a, 702.46a). |
| Cabal Therapist | The name is chosen and the player targeted only once a creature was sacrificed. All cards with that name are discarded together (CR 201.4, 603.12). |
| Become Brutes | One Role for each creature that is still a legal target (CR 608.2b, 608.2c). |
| Kami of Jealous Thirst | The reduction is the whole cost, the black mana included (CR 118.7). |
| Nick Fury, Spymaster | The creature is put onto the battlefield attacking, so it was never declared as an attacker (CR 508.4). |
| Ghostfire Blade | The discount is known only after the target is chosen (CR 601.2c, 601.2f, 602.2b). |
| Dreams of Steel and Oil | Both choices are made while it resolves, and one is made even if the other is impossible (CR 608.2c, 608.2d). |
| Psychogenic Probe | Every shuffle after the start of the game comes from a spell or ability, also of an empty library (CR 701.24a). |
| Soul of Emancipation | A legal target that wasn't destroyed still brings its controller an Angel (CR 608.2b, 608.2c). |
| Keen-Eared Sentry | An opponent who has already ventured this turn can't venture again. The instruction then does nothing (CR 101.2, 101.3). |
| Woodcaller Automaton | The land takes the size that the Automaton has on resolution, or had when it was last there (CR 608.2h). |
| Cultivator Drone | The mana can pay a cost with {C} in it for a spell or an ability (CR 106.6, 107.4c). |
| Nivea, Beloved Battlemage | The creature is removed from combat also if it was untapped already (CR 506.4, 608.2d). |
| Swallow Whole | A copy puts the counter on the creature that was tapped for the original (CR 707.10). |
| Tolabow, Loch Rascal | The rule about deck building is a filter over cards, plus one more color that all its instants and sorceries share (CR 903.5e). |
| Sivvi's Valor | The damage goes to whoever controls the spell. It still comes from the same source (CR 614.9). |
| Thunderkin Awakener | Its toughness is compared when it attacks and again on resolution. The returned card is sacrificed only if it is still the same permanent (CR 400.7, 608.2b, 603.7c). |
| Combadge | The copy becomes a token. The trigger that it grants checks for the other creature twice (CR 603.4, 707.10f). |
| Arcanum Wings | Both Auras change places at the same moment, and only if the new one can enchant the same creature (CR 702.65a). |
| Artificer's Hex | It doesn't trigger if the Equipment isn't attached to a creature. The one that has it on resolution is destroyed (CR 603.4). |
| Defensive Formation | The defending player divides the damage of each creature that attacks them, trample included (CR 510.1c). |
| Ninja's Kunai | The Equipment deals the damage as it last was. Only its own controller can sacrifice it (CR 608.2h, 701.21a). |
| Treacherous Link | The damage goes to the creature's controller at that moment (CR 614.9). |
| Serene Sleuth | One Clue after the other, then every creature stops being goaded by anybody (CR 701.15, 701.16a). |
| Tyrannical Pitlord | The choice is made as it enters and holds for that creature only, also if the Pitlord has left (CR 400.7, 607.2d, 608.2h). |
| Rowen | The card is revealed as it is drawn, and the trigger waits until the whole draw is done (CR 603.3, 701.20a). |

## Batch 37

The second writer drafted all 57 open records from the printed text before reading the first drafts. The two agree on every
card in this list, and the rulings were read as well.

| Card | Review decision |
| --- | --- |
| Balefang the Unslayable | The token belongs to the opponent who creates it, and it stays goaded as long as it is there (CR 111.2, 701.15). |
| Goblin Goon | Both numbers are compared as attackers or blockers are declared (CR 508.1c, 509.1b). |
| Welcome to the Fold | The toughness is looked at once, on resolution. A copy also remembers that madness was paid (CR 608.2h, 702.35a, 707.10). |
| Wumpus Aberration | The target decides, and the creature enters under their control (CR 110.2a, 608.2d). |
| Anthem of Rakdos | It triggers for each attacker, and its own damage is doubled too (CR 508.3, 614.1a). |
| Meletis Charlatan | The spell's controller also controls the copy and may choose its targets (CR 707.10, 707.10c). |
| Undergrowth | One of two shields, depending on the cost that was paid (CR 601.2b, 615.1a). |
| Loxodon Peacekeeper | Its controller chooses only if several players are tied (CR 608.2d). |
| Avenging Druid | Without a land the whole library is put into the graveyard (CR 608.2c, 701.20a). |
| Nether Shadow | A card is above another one if it was put into the graveyard later. It is checked twice (CR 404.2, 603.4). |
| Laccolith Rig | It is about the creature that became blocked, also if the Aura has moved since (CR 603.10, 608.2h). |
| Blazing Torch | The Torch deals the damage, and the creature's ability has the target (CR 109.5, 608.2h). |
| Mind Carver | Its bonus is one or the other, and one opponent with eight cards is enough (CR 102.3). |
| Darigaaz, the Igniter | The colour is chosen after the payment, and the hand is counted right after it was revealed (CR 608.2c, 608.2d). |
| Spoils of the Vault | If no card has the name, the whole library is exiled and each card costs one life (CR 201.4, 608.2h). |
| Guinan, Ancient Advisor | The counters that were really put on creatures count, two on one creature too (CR 122.6, 608.2h). |
| Overgrown Pest | A card with two faces, transforming or modal (CR 712.1). |

## Batch 38

The second writer drafted 38 records from the printed text before reading the first drafts. The other cards need a
mechanism of their own. The two agree on every card in this list.

| Card | Review decision |
| --- | --- |
| Psychic Pickpocket | The target is chosen when it has connived (CR 603.12, 701.50b). |
| Advice from the Fae | The number of cards depends on a strict majority of creatures (CR 107.1). |
| Bone Dancer | The top creature card is the one that was put into that graveyard last (CR 404.2). |
| Clay Champion | Each full pair of mana of a colour counts, as it was paid for the spell (CR 106.6, 608.2h). |
| Goblin Flectomancer | All targets are changed or none (CR 115.7a). |
| Flame Wave | One damage event for the target and the creatures of that player, or of the planeswalker's controller (CR 120.4). |
| Krovikan Sorcerer, Casting of Bones | The discarded card is one of those that were just drawn (CR 608.2c). |
| Cerebral Eruption | It goes from the stack straight to its owner's hand, so it is never in the graveyard (CR 608.2n). |
| Coralhelm Chronicler | A card has a kicker ability if it has kicker or multikicker (CR 702.33a, 702.33c). |
| Leonin Bola | The creature's ability unattaches the Equipment that grants it (CR 201.5, 701.3d). |
| Blow Your House Down | Only Walls among the targets that are still legal are destroyed (CR 608.2b). |
| Trophy Hunter | Flying is looked at as the creature last was on the battlefield (CR 603.10a). |
| Primitive Etchings | The card is revealed as it is drawn (CR 701.20a). |
| March of Burgeoning Life | The mana value of the target is compared with X, however much was paid (CR 107.3a, 601.2f). |
| Goblin Lyre | The creatures of the planeswalker's controller count if a planeswalker is the target (CR 705.2). |
| Brothers Yamazaki | Three or more of them follow the legend rule again (CR 704.5j). |

## Batch 39

The second writer drafted 29 records from the printed text before reading the first drafts. The other cards need a
mechanism of their own. The two agree on every card in this list.

| Card | Review decision |
| --- | --- |
| Shuriken | The equipped creature's subtype is looked at on resolution, or as it last was. The first draft saves it with the cost, and the two differ only if it changes in between (CR 608.2h). |
| Check for Traps | If no card could be exiled, the controller loses the life (CR 608.2c). |
| Invasive Surgery | The card types are counted after the spell was countered, so that card counts too (CR 608.2c, 701.6a). |
| Timeline Inquiry | Teamwork is an additional cost, and the spell remembers if it was paid (CR 702.194a, 702.194b). |
| Council of the Absolute | The name can't be that of a card that is only a creature or only a land (CR 201.4). |
| Concussive Bolt | Creatures that arrive later can't block either, because nothing about the creatures themselves changes (CR 611.2c). |
| Ballroom Brawlers | One choice for both creatures (CR 608.2d). |
| Grisly Sigil | A copy made for casualty can already have dealt the damage that the original looks for (CR 702.153a). |
| Haphazard Bombardment | Two permanents with a counter are enough for the trigger, but one with indestructible is never picked (CR 603.4, 702.12b). |

## Batch 40

The second writer drafted 34 records from the printed text before reading the first drafts. Twenty are settled; the
other fourteen need a mechanism of their own. The two agree on every card in this list.

| Card | Review decision |
| --- | --- |
| Builder's Bane | Only artifacts that were put into a graveyard count, for the player who controlled them (CR 608.2h). |
| Burning of Xinye | The second player chooses after the first four lands are gone (CR 608.2c). |
| Creepy Puppeteer | Part N's record is used: it names the other attacker itself, also when that creature has left combat. |
| Death Spark | "Directly above" is the next card that was put there, and the order of a graveyard doesn't change (CR 404.2). |
| Demonic Hordes | The controller chooses which opponent chooses, and only when nothing was paid (CR 608.2d). |
| Dream Leash, Enthralling Hold | An untapped permanent is no choice only while the spell is cast. The Aura can enter attached to one in another way (CR 303.4f, 601.2c). |
| Nebuchadnezzar | Only the revealed cards are discarded, not another one with the same name that stayed hidden (CR 701.9a, 701.20a). |
| Quarry Colossus | With fewer cards than that in the library, the creature goes to the bottom (CR 401.7). |
| Torrent Sculptor | The ability for the discarded card triggers even if the draw was not possible (CR 603.12). |

## Batch 41

The second writer drafted 40 records from the printed text before reading the first drafts. Twenty-two are settled here,
and part N had settled three of them (Heat Wave, Reclamation, Combo Attack). Kudzu of batch 40 is here because it
shares its rule with Steam Vines. The two agree on every card in this list.

| Card | Review decision |
| --- | --- |
| Chaos Lord | The number of permanents counts as the ability resolves, not as it triggers (CR 608.2h). "As though it had haste" is haste itself on a creature without an ability that costs {T}. |
| Coalition Honor Guard | Only spells and activated abilities have to aim at a Flagbearer, and new targets don't (CR 601.2c, 602.2b, 707.10c). |
| Cytoshape | The creature to copy isn't a target and is chosen on resolution (CR 115.10a, 608.2d). |
| Dispossess | Any number of the cards that were found, so none is allowed (CR 701.19b). |
| Friendly Fire | Damage to the creature and to its controller are two instructions here, like in phase's records of similar cards. |
| Imperiosaur | Mana from another land's triggered ability comes from that ability's source (CR 106.12a). |
| Kudzu, Steam Vines | The controller of the land, as it last existed, chooses the next one. The Aura may stay where it is and then dies (CR 303.4c, 608.2h). |
| Rise | Fall reveals first, and only revealed cards are discarded (CR 701.9a). |
| Suppress | The end step belongs to the next turn of that player, not to the current one. |
| Three Wishes | The look lasts as long as the cards are exiled, longer than the permission to play them (CR 406.3). |
| Vampiric Embrace | The enchanted creature gets the counter, not the one that died. |

## Settled when the engine could play them

Both drafts said the same, and only the engine was missing something: Squee, Dubious Monarch; Liesa, Shroud of Dusk;
Raul, Trouble Shooter; Ninja Teen; Havengul Lich; Anrakyr the Traveller (batch 21); The Golden Throne; Aether Revolt
(batch 23).

| Card | Review decision |
| --- | --- |
| Academic Probation | The name is chosen on resolution and kept with the rule that lasts until your next turn (CR 611.2a). |
| Alpine Moon | Only a nonbasic land card can be named. The land loses its types and abilities before it gains the new one (CR 305.7, 613.1f). |
| Aquamorph Entity | The chosen size is part of the copiable values, and the choice is made again as it is turned face up (CR 614.1e, 707.2). |
| Aura Barbs | Two waves: the second one comes after the first, and an Aura deals its damage itself (CR 608.2c). |
| Celestial Convergence | With a tie for the highest life total the game is a draw, and nobody loses it (CR 104.4c). |
| Harsh Justice, Pale Moon, Prairie Dog | A rule for the turn, which also reaches what arrives later (CR 611.2c). |
| Invasive Surgery | Corrected: its controller looks for the cards, not the player whose cards they are (CR 701.19a). |
| Lost Legacy | Only cards that were in the hand count for the draw (CR 608.2h). |
| Maze's Mantle | Toxic counts from the card and from what gives it (CR 702.164b). |
| Meddle, Rebound | The new target has to be another one and of the named kind, or nothing changes (CR 115.7a). |
| Oath of Ghouls, Oath of Mages, Oath of Scholars | The player whose upkeep it is chooses the opponent. The comparison is a part of the target, so it is made again on resolution (CR 115.1, 608.2b). |
| Widespread Brutality | The Army deals the damage, with the power it has after it grew (CR 608.2c). |
| Withering Wisps | The Swamps are counted for each activation (CR 602.5b). |

### Second round of facts, entries and single rules

Both drafts said the same, and the engine has the rule now: Slippery Bogbonder, Minthara, Invasion of Fiora (batch 23); Churning
Reservoir (35); Captured by the Consulate, Halls of Mist, Invasion of Pyrulea (36); Mindstorm Crown (38); Inferno Trap (40); Thirsting Axe, Giant Turtle (41);
Adrestia, Farideh, The Ghoul, Voracious Dragon, Happily Ever After, Thromok, Animus of Predation, Caller of the Untamed (drafts of
other parts, which differ only in their words). Dancing Sword (37) plays because another part built the loss of all artifact types.

| Card | Review decision |
| --- | --- |
| Disciple of Caelus Nin | Each player chooses in turn order and sees the earlier choices. All others phase out together (CR 101.4, 702.26). |
| Lethal Exploit | The modified creatures are counted once, as the spell is cast (CR 601.2, 608.2h). |
| Molten Sentry | Nobody calls the coin, so nobody wins the flip. The size is copiable, and a copy that enters flips its own coin (CR 705.2, 707.2, official rulings). |
| Equinox | Corrected: any spell is a legal target, and on resolution the ability asks whether that spell would destroy a land right now. Choices, chance and damage don't count (official rulings). |
| Ulamog's Despoiler | Both cards or none (CR 614.1c). A card that is face down in exile is chosen like any other, although its owner should pick it by chance. |
| Dragon's Disciple | A shown card and a Dragon that is there give the same one counter, never two (official rulings). |
| Deadpool, Trading Card | The other creature is chosen as he enters and is no target (CR 612.5, 614.12). |
| Rescuer Sphinx, Overlaid Terrain, Sheltered Valley | What is entering can't be returned or sacrificed for its own entry (CR 614.12). |
| Monstrous War-Leech, Pharika's Spawn, Scaleguard Sentinels | How it was cast is known as it enters (CR 614.12). |
| Smuggler Captain | Part U's record, and part R read it again and agrees. The library can be searched and is shuffled, and no card is found (CR 701.23b). |
| Regicide, Paliano, and the other cards of a draft | A game here has no draft, so nothing was noted: Regicide has no legal target, and Paliano adds no mana (official rulings). |

## Batch 21 independent review

The independent records for all 60 cards are preserved in the first commit of
`second-21.json`. The table records decisions made when comparing the drafts.

| Card | Decision | Rules basis |
| --- | --- | --- |
| Liliana of the Veil | Retained the existing descriptions of the two simpler abilities and used the target-player pile plan for the final ability. | CR 115.1c, 608.2d. The target is announced, and that player chooses one of the two groups during resolution. |
| Reckless Endeavor | Kept one roll for two dice and a distinct quantity for each outcome. | CR 608.2c, 706.2. Only the chosen result determines damage. The other result supplies the token count. |
| Reins of Power | Announces an opponent before the reciprocal-control instruction and uses its saved pair of creature groups for haste. | CR 115.1a, 608.2c, 611.2a. The two groups untap before control changes. |
| Consuming Tide | Uses the grouped choice and return plan in the independent record. | CR 101.4, 608.2c. All keepers are known before the return. The draw uses the hands after the return. |
| Great Unclean One | Uses one token instruction for the number of qualifying opponents. | CR 101.4, 608.2c. Apply the life loss before counting opponents whose life totals are lower. |
| Ivy, Gleeful Spellthief | Uses the single-distinct-target predicate and requires the copy's targets to be the ability source. | CR 115.9c, 707.10e. Multiple occurrences of the same creature can qualify. An illegal required target prevents the copy. |
| Bane's Contingency | Snapshots the target spell's aim at the controller's commander before the counter instruction. | CR 608.2b, 608.2c, 608.2h. Both bonuses consult the same saved fact, including when the counter attempt fails. |
| Carth the Lion | Applies a signed adjustment to loyalty activations by the source's controller. | CR 602.2b, 606.4. A cost of minus one becomes zero. |
| Fractured Powerstone | Rolls the planar die as an effect. | CR 901.9. The roll has no planar special-action cost and does not raise its next cost. |
| Apothecary White | Allows any qualifying untapped Food to be tapped for the announced amount. | CR 107.3a, 508.3, 602.2b. The Food count comes from defending players in the current declaration. |
| Liesa, Shroud of Dusk | Pays life for the command-zone surcharge and retains the separate trigger for each spell. | CR 118.4, 601.2f, 903.8. The casting cost still includes the spell's mana cost and other adjustments. |
| Altar of the Pantheon | Grants one additional devotion and checks a single union of qualifying permanents during the mana ability. | CR 605.1a, 608.2c, 700.5. A two-colour devotion measurement gets one increase. |
| Chaos Defiler | Makes one public choice per opponent, then takes a random member of those choices. | CR 101.4, 608.2d, 701.8a. These are choices during resolution. |
| Profane Transfusion | Announces two distinct players and uses the absolute difference of their life totals after trying the exchange. | CR 115.3, 608.2c, 701.10a. Both values are measured after the instruction, even when an exchange is prevented. |
| Marcus, Mutant Mayor | Puts the counter check and its alternative inside the resolution. | CR 603.2c, 608.2d. The ability triggers regardless of the source's counters at trigger time. |
| Vault 12: The Necropolis | Totals the players' rad counters and uses a union filter for the final chapter. | CR 101.4, 122.1, 714.2. A creature that has both subtypes receives one pair of counters. |
| Zariel, Archduke of Avernus | Uses a token with its own death trigger and puts the extra combat in the first-combat emblem trigger. | CR 111.3, 114.4, 500.8, 603.2. The special combat instruction runs after the end of the first combat on the emblem controller's turn. |
| Blightwing Bandit | Binds the library to the active player, conceals the exiled card, and grants lasting permission to play that exile incarnation. | CR 400.7j, 603.2c, 701.11a. Only the ability's controller may look at the exiled card. |
| Karn, Living Legacy | Reuses the chosen mana payment X as the number of cards to look at and gives the emblem a command-zone activation. | CR 107.3, 113.6, 114.4. Tapping an untapped artifact is the cost of the emblem's ability. |
| Requiem Monolith | Both instructions in the granted trigger use the original damage amount. | CR 603.2c, 608.2c. The cards actually drawn do not determine the life loss. |
| Sudden Substitution | The spell's controller chooses targets after the exchange attempt. | CR 115.7d, 608.2b, 701.10a. The retarget instruction follows the current controller even if the exchange fails. |
| Vastwood Hydra | Uses the departed creature's counter count and distributes it without targets during resolution. | CR 115.1d, 608.2h, 122.1. Choices and quantities are made together before any counter is put on a creature. |
| Aether Refinery | Doubles additions of energy counters for the controller and retains the amount of a positive payment. | CR 118.4, 122.1, 614.1a. The optional payment sets both token characteristics. |
| Enhanced Surveillance | Treats the additional cards as an optional additive replacement of the surveil event. | CR 614.1a, 616.1, 701.45a. Each bonus can apply once. |
| Strong, the Brutish Thespian | Replaces only a radiation-caused loss of life with a gain of the same amount. | CR 614.1a, 729.1. Ordinary losses and life payments are outside the radiation condition. |
| Font of Agonies | Listens to a payment event, preserving the amount of life paid. The activation removes blood counters from its source. | CR 118.4, 119.4, 602.2b. Damage and ordinary loss of life do not constitute payments. |
| Fatespinner | The player whose upkeep began chooses a segment, which stays skipped for each remaining instance in the turn. | CR 500.8, 614.10a, 616.1. Neither extra phases nor a competing one-time skip consume the turn-long effect. |
| Ephara, God of the Polis | Checks who controlled each creature as it entered on the prior turn, excluding only the source's own incarnation. | CR 400.7, 603.4, 700.5. The historical condition applies when the upkeep ability triggers and again when it resolves. |
| Green Sun's Twilight | Selects up to one distinct card per category from the same reveal, then offers a single alternate destination for the selected group. | CR 608.2c, 608.2d, 701.20a. The remaining revealed cards go to the bottom in random order. |
| Bloatfly Swarm | The prevention rider removes counters using the incoming amount of damage and gives players rad counters using the count actually removed. | CR 615.5, 615.12. The ruling applies the rider even when the damage cannot be prevented. |
| Fallaji Wayfarer | Sets the card's characteristics in every zone while preserving its separate colour identity, then grants convoke through a multicolour predicate. | CR 604.3, 702.51a, 903.4. The card's own colour ability does not add colours to its Commander identity. |
| Summon: Kujata | Makes the third chapter's mandatory discard produce a separate reflexive ability carrying that card's mana value. The chapter continues to the draw. | CR 603.12, 608.2c, 608.2h, 714.2. The reflexive ability goes on the stack only after the chapter finishes. |
| Mighty Servant of Leuk-o | Records the first crew when the particular crew ability resolves, then checks how many creatures paid that ability's cost. | CR 603.2, 603.4, 611.2a, 702.122a. An earlier crew using one or three creatures still consumes the first occurrence this turn. |
| Ochre Jelly | Saves the counter total on the departing object and passes half, rounded down, to the delayed copy's entry. | CR 603.7, 608.2h, 614.1c, 707.2. The saved count is an entry effect, separate from the copy's own characteristics. |
| Crypt Rats | Applies the black mana restriction to the announced X and keeps any separate increases in the generic cost. | CR 106.6, 107.3a, 120.4b, 602.2b. The ability makes one damage event across the creature and player groups. |
| Trickbind | Captures the ability's source before the counter attempt and applies the activation restriction only after that ability is countered. | CR 400.7, 602.5, 701.6, 702.61. An ability whose source is now a different object does not restrict the new permanent. |
| Black Cat, Cunning Thief | Announces the opponent, makes a private selection from their library, and grants a lasting permission tied to the concealed cards. | CR 400.7j, 406.3, 608.2d. Only the ability controller can look at and play those cards. |
| Firkraag, Cunning Instigator | Groups attacking Dragons by the opponent they attack. Its other trigger reads the damage source's own attack requirement from that combat. | CR 508.1d, 508.3, 603.4. A requirement imposed on the attacking player alone is insufficient. |
| Fiery Gambit | Announces the creature, runs the coin sequence, and uses one saved result for all three thresholds. | CR 115.1a, 608.2b, 608.2c, 705.1. A loss disqualifies every threshold even after one or more wins. |
| Rakdos, the Showstopper | Associates each face-only flip with its creature and destroys the tails group simultaneously. | CR 608.2c, 701.8a, 705.2. These flips have no winner or loser. |
| Kynaios and Tiro of Meletis | Draws first, collects the private choices in turn order, then reveals and puts the selected lands onto the battlefield together. | CR 101.4a, 608.2c, 608.2d. After the shared entry, each opponent who put no land onto the battlefield draws. |
| Whirlwind Denial | Each opponent chooses a group and pays its combined cost before one countering event. | CR 101.4, 608.2d, 701.6. Both spells and abilities are included. |
| Drana, the Last Bloodchief | Puts the defending player's chosen graveyard card onto the battlefield with its counter and added subtype. | CR 508.5, 608.2d, 611.2e. The subtype is present as it enters and lasts for that incarnation. |
| Serra the Benevolent | The emblem changes the loss of life caused by damage while its controller controls a creature. | CR 114.4, 120.4c, 120.4d, 614.1a. The ruling preserves lifelink and commander-damage tracking, and leaves ordinary life loss alone. |
| Auspicious Starrix | Counts mutations on the merged permanent at resolution, or uses its last count after departure. The exile sequence remembers the matching cards for the shared entry. | CR 400.7j, 608.2c, 608.2h, 702.140d. The other exiled cards stay in exile. |

## Part N's eight records

Rowen, Primitive Etchings, Keranos and Arcanum Wings had a second record already. Inquisitor Eisenhorn, Elvish Refueler, Gather
Specimens and Shaman's Trance have one now, in [second-part-n.json](second-part-n.json). All eight agree with
[part-n-first.json](part-n-first.json).

## The drafts that compiled without a second reading

I read the 91 open cards from the printed text and the rulings before opening a draft. 89 are accepted here, and two were
settled in batch 22 in the meantime. 52 readings compiled to the same rules. The others are below, and my reading is in
[second-ready.json](second-ready.json).

| Card | Decision | Rule or ruling |
| --- | --- | --- |
| Escape Detection | Second. The draft has no freerunning cost. | CR 702.173a. The cost returns a creature and is not mana, which the importer reads now. |
| Backslide | Second. Rebuilding the face lost its cycling ability. | CR 702.29a |
| Fire Giant's Fury | Second. The bonus belongs to the target, not to each Giant. The target doesn't have to be a creature. | CR 109.2, 115.1a |
| Karai, Future of the Foot | Second. The question is about this permanent's own sneak cost, not about any spell cast that way this turn. | CR 400.7d, 702.190a |
| Nimbus Champion | Second. The draft lost "you may". | CR 608.2d, ruling of 2018-06-08 |
| Huntmaster Liger, Pack Attack | Second. The number and the affected creatures are set once, as the instruction resolves. | CR 608.2h, 611.2c, ruling of 2020-04-17 |
| Greensleeves | Second. The last ability has no target. | CR 115.1c |
| Karona's Zealot | Second. The damage also goes to a target that is only a planeswalker or a battle by then. | CR 614.9, ruling of 2021-03-19 for the same wording |
| Thomil, the Destroyer | Second. The damage asks if anything was sacrificed, so it is also dealt when a sacrifice is forbidden. | CR 608.2c, 701.21a |
| Azra Oddsmaker | First. The watch is set up only after a discard. | CR 608.2c |
| Barrin's Spite, Retribution | Equivalent. The controller of the targets that are still legal picks one of those. | CR 608.2b, 701.21a |
| Kor Chant, Kor Dirge | Equivalent. Two different targets are announced, and the source is chosen on resolution. | CR 115.3, 609.7a |
| Arrow Storm, Lightning Surge | Equivalent. One of the two amounts is dealt, to the same target. | CR 608.2c |
| Aven, Cabal, Cephalid, Dwarven and Nantuko Shrine | Equivalent. Every spell is counted, with or without a filter for cards. | CR 201.2a, 608.2h |
| Minion of Leshrac, Mishra's War Machine | Equivalent. It is tapped only after it dealt some of the damage. | CR 120.4, ruling of 2008-10-01 |
| Elder Spawn | Equivalent. Any permanent with that subtype can be sacrificed. | CR 118.12a |
| Final-Word Phantom | Equivalent. Both permit it only in an opponent's end step. | CR 601.3b |
| Jhoira's Timebug, Shivan Sand-Mage, Timecrafting | Equivalent. A suspended card has suspend, is in exile and has a time counter. | CR 702.62b |
| Malignant Growth | Equivalent. Counters are read as they last were when the source is gone, and the damage counts cards that were drawn. | CR 121.2, 608.2h |
| Anurid Scavenger, Cry of the Carnarium, Daxos the Returned, Equal Treatment, Spiritualize, Tarmogoyf Nest, Weaver of Lies, Worzel, the Protector | Equivalent. Only the form of the record differs. | |

## Batches 20 and 25 to 27, first part

My readings of these cards were written before I opened the drafts. Most drafts use words that the importer doesn't have, so I
compared the two by reading them. They mean the same, except for these:

| Card | Decision | Rule or ruling |
| --- | --- | --- |
| Crown of Doom | Second. Only its controller can activate it, and only in their own turn. The draft let everybody do it. | CR 602.2 |
| Critical Hit | Second. Double strike goes to the target, not to every creature. The number on the die counts, before modifiers. | CR 115.1a, 706.2 |
| Study Hall | Second. A commander is yours if you own it. | CR 903.3, ruling for the same words |
| Rise and Shine | Second. The normal spell changes its target only. Overload changes each of them. | CR 702.96a |
| Ob Nixilis of the Black Oath | Equivalent. The size of the sacrificed creature is what it was on the battlefield. | CR 608.2h |
| Beastie Beatdown | Equivalent. Both targets are announced first, and the damage is dealt by the first one. | CR 115.1a, 120.1 |
| Thrasta, Tempest's Roar | Equivalent. The spell itself is not yet cast while its cost is worked out, so it doesn't count. | CR 601.2f, 601.2i |
| Tithe | Equivalent. One search for one card, or for up to two. | CR 608.2h, 701.23b |
| Show of Confidence | Second. The other spells are counted as the trigger resolves, so a spell cast in response counts too. | CR 608.2h |
| Avatar Destiny | Equivalent. The two cards go back one after the other here, and nothing can tell the difference. | CR 608.2c |

## Batches 28 to 31, first part

Written and compared in the same way.

| Card | Decision | Rule or ruling |
| --- | --- | --- |
| Peer Pressure | First. "More than each other player" isn't true for a tie. My reading asked for the most, which a tie has too. | CR 107.1 |
| Chandra Nalaar | First. The ten damage is dealt to the target and to the creatures at the same time. My reading had two steps. | CR 120.1, 608.2c |
| Ludevic, Necro-Alchemist | First. "If a player other than you lost life" stands at the end, so it only counts on resolution. My reading had it as a condition of the trigger. | CR 603.4 |
| Precursor Golem, Radiate | First. A spell that has the same target twice still targets only that one. | CR 115.9c |
| Precursor Golem | Second. A Golem is any permanent of that type, creature or not. | CR 109.2 |
| Sengir, the Dark Baron | First. "Another player" can be a teammate. | CR 102.3 |
| Overburden | Second. The player who put the creature there chooses the land. | CR 608.2d |
| Spiteful Repossession | Equivalent. Only an opponent with more lands is dealt damage, and the tokens count the damage that was dealt. | CR 120.4, 608.2c |
| Showstopping Surprise | Equivalent. Turning a face-up creature face up does nothing. | CR 708.8 |
| Weftwalking | Equivalent. The cast is free if no spell was cast yet in the caster's own turn. | CR 118.9, 601.2b |
| Goblin Assassin | Open. All players flip before anybody sacrifices, and my reading does both for one player after the other. Not accepted yet. | CR 101.4, 608.2c |
| Bag of Tricks | First. The creature card has to have a mana value equal to the result. Phase leaves that out, and I had copied its part. | CR 608.2h |
| Cut Short | Second. Any activated ability of the planeswalker counts, also one that isn't a loyalty ability. | Ruling of 2023-04-14 |
| Predatory Focus | Second. The choice is made once on resolution, for all creatures you control, also those that enter later. | Rulings of 2006-04-01 and 2008-04-01 |
| Orator of Ojutai | First. The condition stands right after the event, so it is checked as the ability triggers and again as it resolves. | CR 603.4 |
| Rigo, Streetwise Mentor | First. It triggers for each player or planeswalker that is attacked. | CR 508.3e |
| Splinter, Aging Champion | First. "Another target player" can't be its controller. | CR 109.5 |
| Frantic Scapegoat | First. The creature that gets suspected is one of those that just entered, and it is chosen on resolution. | CR 608.2d |
| Demonfire | First. Damage that can't be prevented belongs to the same condition. My reading left it out, so the card waits. | CR 615.12 |
| Gimli, Mournful Avenger | First. The fight is a trigger of its own that finds its target after the third time. My reading had it in the same ability, so the card waits. | CR 603.12 |
| Suspend Aggression | Equivalent. Both cards go into exile together, and each owner has until the end of their own next turn. | CR 611.2a |
| Rowan Kenrith | Equivalent. The creatures attack in each combat of that player's next turn, if they can. | CR 508.1d, 611.2a |
| Ink-Treader Nephilim | First. You control the copies, and which creatures the spell could target is asked for the player who cast it. | Rulings of 2006-02-01 |
| Crimson Honor Guard | Equivalent. Any player's commander counts, and it is checked on resolution. | Rulings of 2017-08-25 |
| Sorcerer's Wand, Mana Short, Simulacrum, Kalitas, Bloodchief of Ghet | Equivalent. Only the form of the record differs. | |
| Crazed Firecat | First. All counters are put on at once after the last flip. My reading put on one after each flip. | CR 608.2c, 705.2 |
| Thranduil's Decree | First. Only a permanent spell goes into exile. Any other spell is countered as usual. My reading exiled both. | CR 608.2c, 701.6a |
| Radiant Performer | Equivalent. You control the copies, and what the spell could target is asked for the player who controls the original. | Rulings of 2021-04-16 |
| Power Sink | Equivalent. The lands are tapped and the mana is lost only if the player doesn't pay. | Rulings of 2004-10-04 |
| Enchanter's Bane | Equivalent. The controller of the enchantment decides on resolution, and the enchantment deals the damage. | CR 118.12a |
| Epochrasite | Equivalent. A spell that somebody else cast from their hand also doesn't count as cast by you from yours. | Ruling of 2007-05-01 |
| Dovin Baan, Curse of Shaken Faith, Ennis, Debate Moderator, Gideon, Champion of Justice, Kalamax, the Stormsire, Sivitri, Dragon Master | Equivalent. Only the form of the record differs. | |

## Batches 25 to 27, second part

Nineteen more cards whose rules the engine had to learn first. The first drafts and my readings say the same thing, except where noted.

| Card | Which reading, and why | Source |
| --- | --- | --- |
| Thran Turbine | First. The mana can pay for anything but spells, also an upkeep cost. My reading only allowed abilities. | CR 106.6 |
| Convert to Slime | Equivalent. The card types are counted after the permanents were destroyed, and their mana values are those they last had. | Rulings of 2024-09-20 |
| Candlekeep Inspiration | Equivalent. X and the group of creatures are fixed on resolution. | Rulings of 2022-06-10 |
| Curie, Emergent Intelligence | Equivalent. The base power is the last one it had if it is gone. | Rulings of 2024-03-08 |
| Dead Man's Chest | Equivalent. The cards come from the library of the creature's owner, not of its last controller. | Ruling of 2018-01-19 |
| Geth's Summons | Equivalent. Who has three poison counters is looked at as the targets are chosen. | CR 601.2c |
| Master of Predicaments | Equivalent. The player who guesses only hears the number. | Ruling of 2014-07-18 |
| Niv-Mizzet Reborn | Equivalent. A card is chosen for each colour pair that has one. | Ruling of 2019-05-03 |
| Furygale Flocking | Equivalent. The tokens have haste and have to attack only this turn. | Rulings of 2026-03-20 |
| Khorvath's Fury | Equivalent. All friends finish before the first foe is dealt damage. | Rulings of 2018-06-08 |
| Missy | Equivalent. One opponent after the other chooses, and what they chose happens at once. | CR 701.55d |
| Savage Summoning | Equivalent. All three things belong to the same next creature spell. | Rulings of 2013-07-01 |
| From Under the Floorboards, Squee's Revenge, Tablet of the Guilds, Yidris, Jaya Ballard, Gideon of the Trials, Galadriel, Elven-Queen | Equivalent. Only the form of the record differs. | |
| Hinata, Dawn-Crowned; Battlefield Thaumaturge | Second. The same player or object chosen twice is one target. The first draft of Hinata counted each choice. | Rulings of 2022-02-18 and 2014-04-26 |
| Hunted by The Family | First. "You don't control" includes a teammate's creatures. My reading said an opponent's. | CR 102.3, 109.5 |
| Stardew Valley | First. "Another player" can be a teammate. My reading only let you choose an opponent. | CR 102.3 |
| Vaevictis Asmadi, the Dire | Equivalent. Each player who sacrificed something reveals a card, and only a permanent card is put onto the battlefield. | CR 608.2c |
| Ursine Monstrosity | Equivalent. The creature has to attack that player only in this combat. | Rulings of 2024-09-20 |
| Serra Paragon | Equivalent. A land or one spell in each of your turns, and either gains the ability. | CR 601.3 |
| Robber of the Rich, Monk Class | Equivalent. When the card can be cast is looked at again each time. | CR 601.3 |
| Hoarder's Greed, Insatiable Frugivore | Equivalent. The whole process repeats while the clash is won, or while three cards are exiled. | Rulings of 2007-10-01 and 2024-07-26 |
| Wonderscape Sage | Equivalent. The five basic land types are not among the nonbasic ones. | CR 205.3i, 305.6 |
| Denry Klin; Sail into the West, Smoke Spirits' Aid, Rip, Spawn Hunter, Niv-Mizzet, Guildpact, Territorial Aetherkite | Equivalent. Only the form of the record differs. | |

## The last eighteen planes, schemes, phenomena and vanguards

The first drafts are in [part-i-round4-first.json](part-i-round4-first.json), the independent second ones in [second-n.json](second-n.json). Twelve pairs compile to the same rules: Furnace Layer, Glimmervoid Basin, Kharasha Foothills, Mirri, Morphic Tide, Running Is Useless, Sea of Sand, Singing Towers of Darillium, Skybreen, Stensia, Strixhaven and Unyaro. The other six are settled like this.

| Card | Preferred | Rule | Decision |
| --- | --- | --- | --- |
| Hotel of Fears | Second | CR 701.21a | A player can only sacrifice what they control, so the record says so. |
| Into the Earthen Maw | First | CR 603.10a, 608.2f | One instruction exiles both creatures and the graveyard at the same time, so abilities that see something leave see all of it. |
| Know Evil | First | CR 115.1d, 601.2c | Each of the three optional targets says that no player is chosen twice. |
| Valor's Reach | First | CR 508.3d | The number is that of the whole declaration, also when several players of the team attack together. |
| Your Nightmares Are Delicious | First | CR 107.1b | The hand size minus five is enough. A negative number of cards is zero. |
| Your Plans Mean Nothing | Second | CR 115.1d | Any number of players can be the targets, without a limit in the record. |

## Five cards that silently lacked an ability

Phase wrote one sentence of each as a static ability that changes nothing, and we took that. The first drafts are in [combat-2.json](combat-2.json). The second ones were written by the lead before reading them. All five agree and are accepted as the first writer has them.

| Card | Difference between the two | Rule |
| --- | --- | --- |
| Archon of Coronation | The player is named as "you" in two ways. | CR 120.3a |
| Radiant Destiny | None. | CR 702.131c |
| Seton's Desire | None. | CR 509.1c |
| Unable to Scream | None. | CR 708.7 |
| Wardscale Dragon | One also says "during combat". A creature is only attacking during combat. | CR 508.1k, 601.3 |

## Part K's combat drafts

The first drafts are in [combat-2.json](combat-2.json), the independent second ones in [second-n-2.json](second-n-2.json). There are 107 second records. Three of them are not fully independent, because a lookup showed pieces of still older drafts: Norn's Decree, Rampaging Geoderm and Nemesis Phoenix. 75 pairs compile to the same rules. Fourteen cards had an accepted record already, and the lead settled five more in the meantime (see above). Those records stay. In fourteen more pairs only the words differ: Anowon, the Ruin Thief, Capricopian, General Jarkeld, Nemesis Phoenix, Path of Mettle, Rampaging Geoderm, Rite of Replication, Sab-Sunen, Luxa Embodied, Spellbinding Soprano, Tahngarth, First Mate, The Muckslinger Gang, Ursine Monstrosity, Valgavoth, Terror Eater and Winter, Misanthropic Guide. The others are settled like this.

| Card | Preferred | Rule | Decision |
| --- | --- | --- | --- |
| Balduvian Warlord | First | CR 506.4, 509.1h | The creature leaves combat before it blocks again. Otherwise it would block both attackers. |
| Dimir Strandcatcher | Second | CR 111.6 | Only cards count, and a token isn't a card. Only opponents count as attacked. |
| Hero's Uncle | First | CR 608.2c | Who doesn't search doesn't shuffle. |
| Hollow Warrior | First | CR 509.1d | The cost is for the creature that blocks, and not for each attacker it blocks. |
| Ib Halfheart, Goblin Tactician | Both | CR 608.2h | The first draft takes the blockers from the history of this combat, because the attacker is gone. "Blocking" is added, so that a creature that an effect took out of combat isn't hit. |
| Mirkwood Trapper | Second | CR 508.3e | Phase's own record of the first ability is right, so only the second one is written. |
| Outmaneuver | Second | CR 510.1c | The text has no choice: the creatures assign their damage as though they weren't blocked. |
| Predatory Focus | Second | CR 611.2c | The rulings: whoever chooses it can't have any creature deal damage to blockers, and it also applies to creatures that come later. |
| Razorfield Ripper | First | CR 702.151b | While it is attached it isn't a creature. The record needs that static ability. |
| Rigo, Streetwise Mentor | Second | CR 508.3e, 603.2c | It triggers once for each player or planeswalker that is attacked like this. |
| Shredder, Shadow Master | First | CR 603.7 | The effect for the copies already sacrifices them at the end of combat. |
| The Beamtown Bullies | Second | CR 400.7 | It could be read only in this form. What follows is about the new permanent, and the importer sees that now. |

Parts L and M accepted 25 of these cards at the same time, from the drafts of batches 20 to 34. For 20 of them that record stays: it says the same in other words, or better, as for Nelly Borca and Norn's Decree, which now trigger once for each player who controls some of the creatures (CR 603.2c). For five the record of this list is used:

| Card | Rule | Decision |
| --- | --- | --- |
| Azula, Ruthless Firebender | CR 608.2c | The counters come also when no card was discarded for this ability: "then" isn't "if you do". |
| Crosis, the Purger | CR 701.20a | The hand is revealed to all players, not only to the one who controls the ability. |
| Dimir Strandcatcher | CR 508.3d | Only opponents count as attacked. |
| Huatli, Warrior Poet | CR 120.4, 608.2h | Only creatures that were dealt damage can't block, not each target. |
| Ib Halfheart, Goblin Tactician | CR 509.1g | Only creatures that still block are dealt damage. |

Three more drafts from the same file are accepted without an independent second record, because phase's own shorter records were in use and wrong: Cemetery Illuminator (phase loses that the spell has to share a card type with an exiled card), One with the Multiverse (it also casts from the top of the library for free) and Zefram Cochrane, Warp Pioneer (only on its controller's own turns). They were checked against the card texts after reading the drafts.

Both writers had the same fault in No Quarter: the importer compared the power of a creature with its own. The accepted record is the same, and the importer compares the two creatures of the block now (CR 509.3d).

## Four records that phase's own record met later

| Card | Decision | Rule |
| --- | --- | --- |
| Timecrafting | Ours stays, marked as correct: phase removes no counter where the text says X. | CR 107.3a |
| Pollywog Symbiote | Phase's trigger is used: its condition is also checked when the ability resolves. | CR 603.4 |
| Invasion of New Capenna, Lavinia, Azorius Renegade | Phase's triggers say the same, so our parts are gone. | |

Grizzlegom, Hurloon Hero and Tolabow, Loch Rascal had to wait for a deck check that knows their first line (CR 903.5e). It is a record of its own now, `Rulebreaker` with a filter over the cards of a deck, and `keep` no longer hides it.

## The 31 fronts of part S

The first drafts are in batches 13 to 43 under the name of the front face. The second ones are in [part-s-first.json](part-s-first.json) and were
written without reading them, because the list named the back faces. Two pairs compile to the same rules (Drowner of Truth, Hidetsugu Consumes
All), one differs only in words, and the other 28 can't be compared by the importer yet, so I compared them by reading. Eight are accepted:
Arlinn, Ballista Watcher, Drowner of Truth, Elbrus, Flesh, Hidetsugu Consumes All, Ore-Rich Stalactite and Ultra Magnus.

| Card | Preferred | Rule or ruling | Decision |
| --- | --- | --- | --- |
| Arlinn, the Pack's Hope | Second | CR 205.1a | The back becomes a creature and nothing says that it is still a planeswalker. The first draft added the type. |
| Elbrus, the Binding Blade | Equivalent | CR 301.5 | What it is attached to, or a creature it is attached to: an Equipment is only on a creature. |
| Flesh | Second | CR 608.2c, ruling of 2013-04-15 | Without a card that was exiled the number is 0, so the counters need no condition. |
| Ore-Rich Stalactite | Second | Ruling of 2023-11-10 | The player may cast the card that was chosen at random. The first draft left out the choice. |
| Ultra Magnus, Tactician | Equivalent | CR 508.4 | The creature card is chosen on resolution. |
| Invasion of Fiora | Second | CR 603.4 | The condition of the back's upkeep trigger is checked before it triggers too. |
| Toralf, God of Fury | Second | Ruling of 2021-02-05 | The Hammer deals the damage of the ability that it gives. The first draft named no source. |
| Urabrask | Second | CR 120.4 | The first chapter is one event for the opponent and their creatures. The first draft had two. |

The two drafts of Ballista Watcher say the same. They also do for the other 20, where only the words for a rule that the engine doesn't have are different: Altar of the
Wretched, Chandra, Curse of Leeches, Enduring Angel, Eye of Ojer Taq, Flamescroll Celebrant, Flotsam, Invasion of Arcavios, Invasion of Pyrulea,
Invasion of Tarkir, Jacob Hauken, Megatron, Paleontologist's Pick-Axe, Research, Rise, Sasaya, Smoky Lounge, The Enigma Jewel, Throne of the Grim
Captain and Torrent Sculptor. They wait for the rules in [needs-s.md](needs-s.md).
## Part R: batches 42 and 43

The first drafts are in [batch-42.json](batch-42.json) and [batch-43.json](batch-43.json), the independent second ones in [second-42.json](second-42.json) and [second-43.json](second-43.json). Only the record of Tourach's Chant was changed after the comparison. The two say the same rules for 87 of the 92 cards. The first drafts often use words of their own, so the accepted form is the second one, which keeps to phase's words. Cards that need a new word aren't accepted: see [needs-r.md](needs-r.md). The five differences:

| Card | Who was right | Rule | Reason |
| --- | --- | --- | --- |
| Gurzigost | Second | CR 510.1c, 608.2d | The ruling of 2008-04-01: the choice is made as the ability resolves. The first draft asks again as damage is assigned. |
| Tourach's Chant | First | CR 603.2 | "That player" is who put the Forest onto the battlefield, also when somebody else controls it. My reading took its controller. The ruling for Thelon's Chant says the same. |
| Deep Water | Second | CR 106.12b | The ruling of 2008-08-01: the amount of mana stays the same. The first draft makes it one. |
| Pick the Brain | Second | CR 608.2c | The ruling of 2016-04-08: with delirium the search and the shuffle also happen when no card was exiled. |
| Vexing Arcanix | Second | CR 608.2c | The ruling of 2004-10-04: with an empty library nothing happens. The first draft deals 2 damage then. |

In three pairs the words could be read in two ways, and both writers mean the same. Common Cause: the creatures share one colour and can have others too. Krovikan Vampire: every fitting creature card comes back, also one that died after the ability triggered. Kai Winn, Faithless Leader: two triggers, one for the spell and one for the ability.

## Part R: batches 44 and 45

The first drafts are in [batch-44.json](batch-44.json) and [batch-45.json](batch-45.json), the independent second ones in [second-44.json](second-44.json) and [second-45.json](second-45.json). 70 of the 71 pairs say the same rules. 28 cards are accepted, and the others need a new word: see [needs-r.md](needs-r.md). For Hungering Yeti the rules are the same too, but its record was written again after the comparison: the first form compiled to a permission that only works on the battlefield.

| Card | Who was right | Rule | Reason |
| --- | --- | --- | --- |
| North Star | Second | CR 609.4b | "For one spell this turn" is a spell of the player's choice. The first draft gives it to the next one. |

Four points that both writers read the same way, and that are easy to miss:

| Card | Rule | Decision |
| --- | --- | --- |
| Search the City | CR 608.2c | The check for an empty exile comes after "then", so it also happens when no card was put into a hand. The extra turn needs the sacrifice. |
| Wojek Apothecary | CR 615.11 | Each creature gets a shield of its own as the ability resolves. Creatures that come later get none. |
| Ogre Enforcer | CR 704.5g, 704.5h | Only the check for lethal damage is about a single source. Deathtouch still destroys it. |
| Sundering Titan | CR 608.2d | The rulings of 2020-08-07: a land with two basic types can be chosen twice, and your own lands have to be chosen if there is no other. |

## Part R: the 77 cards of batches 20 to 34 without a second record

The first drafts are in the files of batches 20 and 25 to 34, my independent ones in [second-r2.json](second-r2.json). 75 pairs say the same rules. 19 cards are accepted. The other 58 need a new word, which stands with its meaning in [needs-r.md](needs-r.md).

| Card | Who was right | Rule | Reason |
| --- | --- | --- | --- |
| Stalking Leonin | Second | CR 608.2c, 115.1 | Any creature that attacks you can be the target. Whether the chosen player controls it is asked as the ability resolves. The first draft makes it a condition of the target. |
| Selective Adaptation | Second | CR 608.2d | The ruling: you pick for which of its keywords a card is chosen, and then another card is chosen for the other keyword. The first draft lets one card count for several. |

The record of Demonfire was written again after the comparison, with the same rules: in the first form the exile only happened with an empty hand.

## Part R: the cards left over from batches 3 to 14

39 cards, my independent records are in [second-r3.json](second-r3.json). 34 pairs say the same rules. 38 cards are accepted. Fyndhorn Druid needs a new word: see [needs-r.md](needs-r.md).

| Card | Who was right | Rule | Reason |
| --- | --- | --- | --- |
| Souls of the Faultless | Second | CR 506.2, 608.2c | The rulings: the attacking player loses the life, also when somebody else controls the source of the damage. The draft of batch 14 says this too. The one of batch 6 takes the controller of the source. |
| Rumbling Ruin | Second | CR 608.2h, 611.2c | The ruling: the counters are counted once, as the ability resolves, and which creatures can't block follows their power all turn. |
| Fyndhorn Druid | Second | CR 509.1h | It has to have been blocked. The word in the first draft means that it blocked. |
| Garruk Relentless | Second | CR 120.1, 608.2c | The creature deals its damage to Garruk. The first draft keeps phase's record, where the creature deals it to itself. |
| Astral Confrontation | Both in part | CR 601.2f, 506.2 | It counts the opponents that you attack at this moment. My first form also counted on another player's turn, and has a condition for it now. The first draft counts everybody that you attacked this combat, also when no attacker is left. |

## Part R: the 53 cards of part S that are no back faces

The first drafts are in `part-s-first.json` on part S's branch, my independent records in [second-s.json](second-s.json): 43 records for 53 cards. Nine cards need no record, because phase's own is right and only the engine misses the rule. Both writers name the same nine. Boltwave plays already, and its second face is a digital card. 42 cards have a record of both writers, and 39 pairs say the same rules. 12 cards are accepted.

| Card | Who was right | Rule | Reason |
| --- | --- | --- | --- |
| Hedonist's Trove | First | CR 115.1 | One opponent is the target. I had kept phase's record of that line, and it compiles to the graveyards of all opponents without a target. My record has the first draft's form now. |
| Qasali Ambusher | Second | CR 508.1b | The ruling: a creature that attacks only a planeswalker doesn't count. `Attacking` without a `scope` counts it. |
| Soulflayer | Open | CR 607.2, 702.66a | The first draft asks whether the card is still in exile, mine doesn't. The text says "was exiled", and no ruling is about it. It needs a new word anyway. |

The two forms of Dragon Grip compile to different rules only because one of them adds +0 to the toughness.
## Batches 20 and 25 to 34, third part

Each second record was written from the printed text before the first draft was opened. After that the compiled rules of every card were read line by line, because "it compiles" doesn't say that it is right. That found eight wrong records, also Tibalt's Trickery and Azula, Ruthless Firebender from the second part. In both, what comes after "you may" was skipped for a player who declines (CR 608.2c).

| Card | Decision | Rule |
| --- | --- | --- |
| Alhammarret, High Arbiter | Equivalent. The opponents show their hands as it enters, and only the name of a nonland card among them can be chosen. | CR 201.4, 614.12 |
| Hypergenesis, Eureka | Equivalent. The rounds go on until everybody declines in a row, and somebody who declined may go on in the next one. | CR 101.4, 608.2c |
| Illicit Auction, Pain's Reward, Mages' Contest | Equivalent. The high bidder loses the life and doesn't pay it, so they may bid more than they have. | CR 119.4, 608.2c |
| Erestor of the Council, Model of Unity | Equivalent. The trigger waits until all votes are known, and it asks who chose something that you chose too. | CR 701.38 |
| Psychic Surgery | Equivalent. After a card is exiled, or none, the rest goes back in any order. My first version forgot the order. | CR 701.24 |
| Sanwell, Avenger Ace; Talent of the Telepath; Muse Vortex | Equivalent. What comes after "you may cast" also happens for a player who casts nothing. | CR 608.2c |
| Brilliant Ultimatum | First. Any number of cards from the chosen pile can be played. My first version allowed one. | CR 608.2g |
| Death or Glory | Equivalent. The creature cards in the graveyard are the piles, and an opponent chooses the one that is exiled. | CR 700.3 |
| Dermotaxi, Phylactery Lich | First. The choice is made as the permanent enters, without a target. My first version of Dermotaxi had a target. | CR 115.10a, 614.12 |
| Thief of Blood | Equivalent. The counters are removed as it enters, before anything hears that it entered. | CR 614.1c, 614.12 |
| Urborg Lhurgoyf | Equivalent. The cards are milled as it enters, once for each time it was kicked. | CR 614.12, 702.33 |
| Gluttonous Hellkite | Equivalent. The spell keeps the number of creatures that were sacrificed until it enters. | CR 614.1c |
| Blade of Shared Souls; Eriette, the Beguiler | Equivalent. It lasts while this attachment stays on that permanent. Moving it to another one ends it. | CR 611.2b, 701.3 |
| Eriette, the Beguiler | The mana values are compared as the Aura becomes attached. In my record the Aura is the object of the event: the other word compared the permanent with itself. | CR 603.2 |
| Garland, Royal Kidnapper; Callous Oppressor | Equivalent. The control ends for good as soon as that player is no longer the monarch, or the creature untaps. | CR 611.2b |
| Portal Manipulator, Windshaper Planetar | Equivalent. The creatures stay attacking. They weren't declared again, so nothing triggers for attacking. | CR 508.7 |
| Nemesis Phoenix | Equivalent. Its controller chooses whom it attacks, and it was never declared as an attacker. | CR 508.4 |
| Scythe Specter; Cait, Cage Brawler | Equivalent. Everybody has discarded before the mana values are compared, and with a tie all of them count. | CR 101.4, 608.2h |
| Oath of Druids | Equivalent. Whether the opponent has more creatures is asked again as the ability resolves. | CR 608.2b |
| Quicksilver Fountain | Equivalent. The land is only an Island while the counter is there, whoever controls it. | CR 305.7, 611.2b |
| Ian the Reckless; Tetsuo, Imperial Champion | First. The "if" is asked again as the ability resolves. My first version asked only once. | CR 603.4 |
| Ian the Reckless | The damage to you comes before the damage to the target. Both are parts of one instruction, and nothing can happen between them. | CR 608.2c |
| Overclocked Electromancer | Equivalent. The number is all the excess damage that the creature was dealt this turn. | CR 120.10 |
| Embodiment of Agonies | Equivalent. Two costs differ when one symbol does. The same mana value isn't enough. | CR 202.1 |
| Diligent Zookeeper, Valiant Changeling | Equivalent. A creature with changeling has every creature type, so the limit counts. | CR 205.3m, 702.73a |
| Goliath Hatchery | Equivalent. The creature isn't a target, and its total toxic value counts. | CR 702.164b |
| Radiant Scrollwielder | First. The spell has lifelink, also when it is a copy. The card in the graveyard doesn't. | CR 702.15 |
| Soulfire Grand Master | Equivalent. The spell goes to the hand as the last part of its resolution. A countered one doesn't. | CR 608.2n |
| Share the Spoils; Ian Malcolm, Chaotician | Equivalent. Each player may use it once in each of their own turns. | CR 601.3 |
| Haldan, Avid Arcanist | Equivalent. Only cards that you exiled count. Another player's fetch counters aren't enough. | CR 607.2 |
| Ethereal Valkyrie; Jacob Hauken, Inspector; Extract Power | Equivalent. Only the player who exiled the card may look at it. | CR 406.3, 702.143 |
| Obsidian Charmaw | Equivalent. A tapped land counts for what it could make. | CR 106.7 |
| Nathan Drake, Treasure Hunter | Equivalent. The permission only changes how a cost can be paid. | CR 609.4b |
| Kaya, Bane of the Dead | Second. Only you may aim as though the hexproof weren't there, so the record names who profits. | CR 702.11 |
| Divine Intervention | Equivalent. The game ends at once, and nobody has won. | CR 104.4c |
| Incite Rebellion | First. All of the damage is dealt at the same time. My first version hit one player after the other. | Rulings of 2014-11-07; CR 120.3 |
| Fateful Tempest | Second. The mana value is added up for everything that was milled, also when that is nothing, and only then come the exiled cards. In the first draft each choice has its own outcome. | CR 608.2c, 701.38 |
| Ultra Magnus, Tactician | Equivalent. The other side needs its own words for being a creature on your turn, because the whole face is written. | CR 702.161 |
| Medomai's Prophecy | Equivalent. One player looks at all of the cards, and nobody else does. | CR 701.20e |
| The Three Seasons | Equivalent. You choose for each graveyard, and each owner shuffles. | CR 701.24 |
| Say Its Name | Equivalent. The search can include one, two or all three places. | CR 701.23 |
| Ore-Rich Stalactite | Equivalent. Only a card that was used to craft it can be chosen. | CR 607.2, 702.167 |
| Endless Whispers | Equivalent. The player is chosen as the creature dies, and gets the card at the beginning of the next end step if it is still in the graveyard. | CR 400.7, 603.7 |
| Selvala's Stampede | Equivalent. The creatures enter together, and after them the permanents from the hand. The library is shuffled also when nobody voted for the first choice. | CR 608.2c, 701.24c |
| Sin, Unending Cataclysm | Equivalent. The permanents that lose their counters are chosen as it enters, without a target. | CR 614.12 |
| Dimir Machinations | Equivalent. What isn't exiled goes back in any order. | CR 608.2c |
| Caravan Vigil | Equivalent. A player who doesn't put the card onto the battlefield gets it in their hand, and the library is shuffled in both cases. | CR 608.2c |
| Ghouls' Night Out | Equivalent. You choose for each graveyard, and the cards enter together. | CR 101.4, 608.2c |
| Surestrike Trident | Equivalent. The creature deals the damage. The Equipment is only unattached for the cost. | CR 113.7, 602.2b |
| Angrath, Minotaur Pirate | First. The power of a creature that wasn't destroyed counts too, as it is now. My first version only counted the destroyed ones. | Rulings of 2018-01-19 |
| The Muckslinger Gang | Equivalent. The bonus also counts in the hand, the library, the graveyard and exile, and for creature spells. | CR 604.1, 611.3 |
| Toralf, God of Fury | Equivalent. The creature deals the damage, and the Hammer goes back to its owner's hand. | CR 113.7 |
| Goldberry, River-Daughter | Equivalent. One counter of each kind that Goldberry doesn't have moves. "One or more" is asked for each kind. | CR 122.5 |
| The Fourth Doctor | Equivalent. "When you do" is a trigger of its own, about the card that was played. | CR 603.12 |
| Avacyn's Judgment | Second, with a correction: any number of targets can also be none. | CR 115.1, 601.2d |
| Axebane Ferox | Equivalent. A ward cost can be the collecting of evidence. | CR 702.21a |
| Eye of Duskmantle | Equivalent. Only cards that surveil put there count, and paying life is the only way to cast them. | Rulings of 2024-02-02 |
| Hew the Entwood | Equivalent. The lands enter after the other cards, and tapped. | CR 608.2c |
| Doom Foretold | First. The player whose upkeep it is sacrifices. In my first version its controller did. | CR 701.21a |
| Wiretapping | Equivalent. Only the first card of a draw step triggers it, not the first card of the turn. | CR 504.1 |
| Conundrum Sphinx | Equivalent. All names are chosen before a card is shown. | CR 101.4, 201.4 |
| Devouring Greed | Second. "That much" is the life that was lost, also when something changed it. | CR 608.2c |
| Getaway Barrel | Equivalent. Nobody chooses the creature card. | CR 701.20 |
| Order of Succession | Equivalent. Nobody is a target, and everything changes hands at once. | CR 115.10a, 608.2f |
| Song of Inspiration | Equivalent. The mana value is added up before the cards move. | CR 608.2h |
| Spiny Starfish | Equivalent. A shield that was used counts, one that was only made doesn't. | CR 701.19 |
| Nahiri's Wrath | Equivalent. The mana value of all discarded cards is remembered with the spell, so a copy has it too. | CR 608.2h, 707.10 |
| The Weaver King | First. You choose the cards, and every way from a library to the graveyard counts, not only milling. | CR 608.2d |
| All Suns' Dawn, Rogues' Gallery | Equivalent. There is one optional target for each colour, and a card has to have that colour as the spell resolves too. | Rulings of 2004-12-01; CR 608.2b |
| Blinding Powder | Equivalent. The creature has the ability, and the Equipment is unattached for the cost. | CR 602.2b |
| Flamescroll Celebrant | Equivalent. The other side also forbids loyalty abilities for the turn. | CR 606.2 |
| Path of Mettle | Equivalent. The two creatures are counted as they attack, not again as the ability resolves. A creature that was put onto the battlefield attacking can't be the one chosen at random. | CR 508.3, 508.4; rulings of 2018-01-19 |
| Ruthless Radrat, Thrill-Kill Disciple | Equivalent. A squad cost can be something other than mana, and is paid as often as you like. | CR 702.157 |
| Goldwardens' Gambit; Reckless Crew | Second. Everything is chosen first and moves at once, so one Equipment can't go to two tokens. The first draft attaches them one after the other. | Rulings of both cards; CR 608.2f |
| Helm of Kaldra | Equivalent. If an effect makes a second token, one of them gets all three Equipment. | CR 608.2d |
| Pit Automaton; Dynaheir, Invoker Adept | Equivalent. The trigger waits for the next such ability of this turn and copies it once. Mana abilities don't count. | CR 603.7b, 707.10 |
| Verrak, Warped Sengir | Second. It asks who activated the ability. The first draft asks whose source it is. | CR 602.2 |
| Agrus Kos, Eternal Soldier | Equivalent. An ability that names it more than once still targets only it. | CR 115.9c |
| Dark Sphere; Forcefield | Equivalent. The source is chosen as the ability resolves, and the shield is used up by one event. What isn't prevented is dealt. | CR 609.7, 615.7 |
| Hyperion, Supreme Hero | Equivalent. It counts for you and for each Hero you control, and for each source on its own. | CR 615.1, 616.1 |
| The Ur-Sphinx | Equivalent. One card of each owner, in any order, during the resolution. | CR 608.2g |
| Gale, Waterdeep Prodigy | Equivalent. The card is a target, and its cost is paid. Two triggers stand for the two types. | CR 601.2, 608.2g |
| Chandra, Fire of Kaladesh | Equivalent. All damage it dealt this turn counts. She comes back under her owner's control. | CR 608.2h, 712.11a |
| The Eleventh Doctor | Equivalent. The card isn't revealed before it is exiled, and it only gains suspend if it had none. | CR 702.62 |
| Savior of Ollenbock | First. All exiled cards come back together. My first version chose one of them as a target. | CR 603.6c, 702.149c |
| Aegis of the Legion | Equivalent. The trigger comes when the mentor ability resolves, whichever mentor ability of that creature it is. | CR 702.134c |
| Jolly Gerbils | Equivalent. A spell gives its gift as it resolves, and a permanent when its trigger resolves. | CR 702.174c |
| Dance with Calamity, Wand of Wonder, Extract Brain, Commander Spock | Equivalent. A spell is cast while the ability resolves, and its timing doesn't matter. In Dance with Calamity each card is seen before the player decides about the next one. In Extract Brain only the caster sees the chosen cards. | CR 608.2c, 608.2g |
| Arcane Endeavor, Chandra Ablaze | Equivalent. One result is for the cards and the other one is the limit. Any number of red instants and sorceries can be cast, one after the other. | CR 706.2, 608.2g |
| Skyway Robber, Forger's Foundry | Equivalent. The cards that were exiled to pay for escape are exiled with the creature. In the Foundry a spell counts as exiled with it once it has resolved. | CR 607.2q, 607.2a |
| Elite Arcanist, Mysterious Stranger, Bloodthirsty Adversary | Equivalent. A copy of the exiled card is made and cast. {X} in the Arcanist's cost is the mana value, and nobody chooses it. | CR 707.12, 107.3 |
| Fiery Encore | Equivalent. My first version drew the card only after a nonland card was discarded, because the last step had no `sub_link`. The compiled form showed it. | CR 608.2c, 603.12 |
| Jason Bright, Glowing Prophet; Arni Brokenbrow; Skeletal Swarming; Seal of the Guildpact | Equivalent. The power of a creature that died is the one it had last. The number of Skeletons is counted for each Skeleton. | CR 608.2h, 613.4c |
| Druidic Satchel | Equivalent. The three results exclude each other, except that a land creature gives both a token and the land. | CR 608.2c |
| The First Tyrannic War | Mine. The number of lands is counted for you, the first draft counts all lands. | CR 109.5 |
| Kaust, Eyes of the Glade; Oblivious Bookworm; Laboratory Drudge; Visions of Phyrexia | Equivalent. Each asks for a fact of this turn that the game writes down only when a card needs it. | CR 608.2i |
| Desolation, Creeping Dread, Hollow Marauder, Burn at the Stake | Equivalent. The discarded card types are compared before anybody loses life. A player who has no card didn't discard one worth enough. | CR 608.2c |
| Over the Top; Collision of Realms; Sway of the Stars; Thieves' Auction; Guff Rewrites History | Equivalent. All players count before anything moves, and everything moves at once. In Thieves' Auction the controller takes the first card. | CR 101.4, 608.2f |
| Dust of Moments, Alaundo the Seer | Equivalent. Permanents and suspended cards are one group. The card that Alaundo just exiled keeps its counters. | CR 122.1, 702.62 |
| Malik, Grim Manipulator; Prisoner's Dilemma; Vault 11: Voter's Dilemma; Elrond of the White Council | Equivalent. Nothing is written down before everybody has chosen, so no view shows an earlier choice. Without a vote each player draws. | CR 101.4, 701.38 |
| Ranar the Ever-Watchful, Hero of Bretagard, The Madcap Jester, Bell Borca, Spectral Sergeant | Mine. The first drafts have two triggers for one text, one for the hand and one for the battlefield. One event of both kinds triggers once. | CR 603.2c |
| Cosmos Charger | Equivalent. Foretelling is a special action, so the discount doesn't touch the later cost. | CR 702.143a |
| Mairsil, the Pretender | Equivalent. Each of the abilities can be used once each turn, and not only one of them. | CR 113.3b |
| Flickerform, Fumble, Auratouched Mage | Equivalent. An Aura that can't enchant the creature any more stays in exile. Without another creature the Auras of Fumble stay where they are and go to the graveyard. | CR 303.4g, 704.5m |
| Guided Passage, Deliver Unto Evil | Equivalent. The opponent chooses, and what fits two of the filters can stand for only one. | CR 608.2d |
| Infernal Offering, Stick Together, Sculpted Sunburst, Trial of Agony | Equivalent. All players choose first, and then everything moves. A creature of two classes stands for one of them in a party. | CR 101.4, 700.8a |
| Trial of a Time Lord, Custodi Squire, Travel Through Caradhras | Equivalent. With a tie the exiled cards stay. In Custodi Squire all cards with the most votes return. | CR 701.38 |
| Soulgorger Orgg | Equivalent. The amount belongs to the permanent that entered, so a later Orgg has an amount of its own. | CR 607.1 |
| Exotic Pets | Equivalent. One counter for each kind, and the player chooses the token each time. | CR 122.1 |
| Timesifter | Equivalent. Only the tied players exile another card. | CR 500.7 |
| Helm of Obedience | Equivalent. A card that is exiled instead doesn't count, so the library can run out. | CR 614.6 |
| Queen Kayla bin-Kroog, Isildur's Fateful Strike | Equivalent. Up to one card for each of the three values. The hand is counted after the creature is destroyed. | CR 608.2c |
| Boreas Charger, Signal the Clans, Sphinx Ambassador | Equivalent. A search for a described card can fail to find it, a search for just a card can't. The player who names a card hasn't seen the one that was found. | CR 701.23b, 701.23d |
| Lim-Dûl's Vault | Equivalent. Paying is a choice each time, and a player without life can't pay. | CR 119.4 |
| Discerning Taste, Moorland Rescuer | Equivalent. A creature with less than 0 power doesn't take life. The Rescuer's power is the one it had last. | CR 608.2h |
| Liar's Pendulum | Equivalent. The hand is shown only if you want to, and only a wrong guess draws. | CR 608.2d |
| Frantic Scapegoat | Equivalent. Nothing happens when the other creature can't become suspected. | CR 701.60 |
| Explosion of Riches, Crooked Scales, Tide of War | Equivalent. There is one trigger for each card that is drawn. The coin is flipped again only after the payment. | CR 603.12, 705.2 |
| Volcano Hellion | Mine and the first agree. My first version dealt the damage in two steps, and the second one read the result of the first. | CR 120.4 |
| Archfiend of Spite | Equivalent. All or nothing: somebody who doesn't have enough permanents loses the life. | CR 118.12 |
| Fight or Flight | Equivalent. Creatures that come later are in no pile and can't attack. | CR 700.3 |
| Drain Power | Equivalent. The other player chooses the abilities. | CR 605.3 |
| Three Dog, Galaxy News DJ | Equivalent. The tokens are copies of the Aura as it last was. | CR 608.2h, 303.4g |
| Exterminator Magmarch; Feather, Radiant Arbiter | Equivalent. A spell that aims at the same permanent twice counts as well. | CR 115.9c, 707.10e |
| Ecological Appreciation, Turtles Forever | Equivalent. One search over both places, and all the names differ. Four Turtles or nothing. In a Commander game nothing comes from outside. | CR 701.23, 903.11 |
| Verdant Mastery, Dina's Guidance | Equivalent. With too few lands the first instruction gets one first. The found card is shown before its place is chosen. | CR 608.2c |
| Grim Reminder, Lobotomy, Pick the Brain | Equivalent. A spell counts with the name it had when it was cast. The chosen card stays in the hand until the search finds it. | CR 201.2, 608.2c |
| Elfhame Sanctuary | Mine and the first agree: only the draw step of this turn is skipped. Phase skips the next one, whenever that is. | CR 614.10 |
| Kasmina, Enigma Sage; Scheming Fence; Sharkey, Tyrant of the Shire; The Enigma Jewel | Equivalent. An ability belongs to the permanent that has it now, so loyalty is counted there. The materials of a craft are exiled with the card. | CR 113.3b, 607.2a, 702.167b |
| Forgotten Lore, Shrouded Lore, Trade Secrets | Equivalent. Nobody is asked to pay when no other card is left to choose. | CR 608.2c |
| Scalpelexis, Rally the Horde, Venture Forth, Thought Dissector | Equivalent. An empty library ends the process. With X = 0 nothing is revealed. | CR 608.2c, 701.20a |
| Cyclone | Equivalent. One payment for all the counters, and the damage counts them after it. | CR 118.12 |
| Wheel of Potential | Equivalent. All players decide before a hand is exiled. | CR 101.4 |
| Seasons Past, Selective Adaptation | Equivalent. One card can stand for several abilities. Only a permanent card can be the one that enters. | CR 608.2d |
| Cultural Exchange, Juxtapose | Equivalent. All creatures of an exchange change hands or none does. | CR 701.12a |
| Invasion of Arcavios, Research, Legion Angel | Equivalent. Who finds the card in the graveyard doesn't have to search the library. | CR 400.11, 701.23 |
| Raiding Party | Equivalent. Every player can spare lands of any player. | CR 608.2f |
| Write into Being, Dubious Challenge | Equivalent. The opponent chooses first, and the rest comes afterwards. | CR 701.40a |
| Dominion Saboteur, Dance of Many, Saproling Burst | Equivalent. The tokens are known also after the enchantment has left. Their size follows its counters. Phase exiles Dance of Many itself and not the token, so that trigger has a record too. | CR 607.2, 707.9 |
| Volrath's Curse, Lost in Thought, Damping Engine | Equivalent. Paying is a special action at any time that player has priority, and it is about this permanent only. | CR 116.2d |
| Hibernation's End, Quenchable Fire, Sundering Titan | The settled records in the words that are read now. The trigger of the Fire is about the same target. | CR 603.7 |
| Ob Nixilis, the Adversary | The settled record says "power X or greater" for a chosen X. Mine takes the power of the creature for X, because a smaller X never helps. | CR 702.153a |
| Elkin Lair, Vortex Elemental, Infectious Rage | Equivalent. A card that was played isn't in exile any more at the end step. Only creatures that the Aura can enchant are in the draw. | CR 303.4f, 701.24 |
| Pendant of Prosperity, Mohiam, Pyxis of Pandemonium, Invasion of Tarkir | Equivalent. A plotted card can be cast by its owner on a later turn. The damage waits for a trigger, also when no card was shown. | CR 603.12, 702.170 |
| Debt of Loyalty, Matopi Golem, Soldevi Sentry | Equivalent. The trigger belongs to one shield. With several shields those that nothing waits for are used first. | CR 616.1, 701.19 |
| Legerdemain, Gauntlets of Chaos | Equivalent. The shared type has to be one of those the text names, and is checked again on resolution. | CR 608.2b, 701.12 |
| Chancellor of the Annex | Mine follows the second record. It's asked once whether it was the first spell of the game, so a spell in response doesn't change that. | CR 103.6b, 603.2 |
| Disa the Restless, Shah of Naar Isle | Equivalent. The Tarmogoyf token has the abilities and the mana cost of that card. The echo is paid in the ability of the Shah, and the draw waits for that. | CR 111.10, 603.12, 702.30 |
| Tomik, Distinguished Advokist | Equivalent. Only a land that is played from a graveyard is forbidden. One that is put onto the battlefield isn't. | CR 305.4 |
| Tevesh Szat, Doom of Fools; Autumn's Veil; Zevlor, Elturel Exile | Equivalent. The Veil is about creatures that come later this turn too. | CR 611.2c, 707.10 |
| Curse of Surveillance; Sivriss, Nightmare Speaker; Stardew Valley; Ingenious Mastery; Liege of the Tangle; Chandra, Pyromaster; Gandalf, Westward Voyager; Capricious Hellraiser; Rosheen, Roaring Prophet; Lethal Throwdown; Sigardian Zealot; Storm of Forms; Brad Boimler, Eager Ensign; Lim-Dûl's Hex; Freelance Muscle; Skyship Weatherlight; Starfleet Communicator; Lumbering Megasloth; Arbiter of the Ideal; Choice of Damnations; Dream Halls; Pia Nalaar, Chief Mechanic; Stitcher Geralf; Wurmquake; Glimpse the Cosmos; Risen Executioner; Neyam Shai Murad; Shackles of Treachery; Ecstatic Beauty; Smelting Vat; Tunnel Vision; Mitotic Manipulation; Teferi's Reproach; Hurkyl, Master Wizard | Equivalent. Only the form of the record differs. | |

## Four of part N's eight first drafts

The first drafts are in [part-n-first.json](part-n-first.json), my independent ones in [second-n.json](second-n.json). All four compile to the same rules and are accepted.

| Card | Decision | Rule |
| --- | --- | --- |
| Elvish Refueler | Equivalent. "You haven't activated an exhaust ability this turn" is a part of the permission itself. | CR 702.177b |
| Arcanum Wings | Equivalent. If the Aura from the hand can't enchant the creature, nothing is exchanged. | CR 701.12, 702.65 |
| Gather Specimens | Equivalent. It changes who controls creatures as they enter, whichever way they come, also tokens. | CR 614.1a, 616.1 |
| Shaman's Trance | Equivalent. Other players' cards count as cards in your graveyard, so flashback can be used too. | CR 609.4a |

## Part R: Unfinity, part Q's records

Part Q's first drafts are in [unfinity-first.json](unfinity-first.json), my independent ones in [second-q.json](second-q.json). I committed each of mine before I opened theirs: 62 cards, 48 sticker sheets and Nim Deathmantle. I compared the compiled forms, with part Q's importer. 95 of the 111 are the same form. The other 16 are here. All 111 are accepted, and all compile.

| Card | Decision | Rule |
| --- | --- | --- |
| Balloon Stand; Done for the Day; Goblin Airbrusher; Wee Champion; Magar of the Magic Strings; Nim Deathmantle; Unhinged Beast Hunt | Equivalent. Only a player can sacrifice what they control, a card in your graveyard is yours, and "instead" is two conditions that exclude each other. | CR 614.1a, 701.21a |
| Black Hole | Mine. It is one instruction, so all creatures are destroyed at the same time and see each other die. The first draft destroys the first one alone. | CR 608.2c, 603.10a |
| Roxi, Publicist to the Stars | Mine. "Up to two" already allows none, so there is no separate "you may". | CR 608.2d |
| Hall of Mirrors | First. The chosen creature doesn't become a copy of itself, so it stays legendary. My property only works while targets are chosen. | CR 707.2 |
| Last Voyage of the _____ | First. It becomes an Aura and returns the creature with or without the sticker. Mine made both depend on it. | ruling of 2022-10-07 |
| Clandestine Chameleon; Lineprancers; Myra the Magnificent; Pair o' Dice Lost | First. Mine say the same, in words that the importer doesn't have. | CR 608.2d, 509.1c, 603.7c |
| Captain Rex Nebula | Both together. The permanent loses all its earlier subtypes, also artifact types such as Equipment. | CR 205.1a, ruling of 2022-10-07 |

Finishing Move was wrong in my first version: the damage depended on the sticker. The note of part Q named it before I compared, and I corrected it (CR 608.2c). Comet, Stellar Pup needs no record.

## Part R: part V's first round of the open cards

Part V's records are in [open-v.json](open-v.json) (4661759d), my independent ones in [second-r-v.json](second-r-v.json), committed before I opened theirs (6b4657c3). All eleven are accepted in part V's form.

| Card | Decision | Rule |
| --- | --- | --- |
| Camel; Ojer Axonil, Deepest Might; Ria Ivor, Bane of Bladehold; Sea Troll; Time to Reflect | The same rules. | CR 614.1a, 615.1, 608.2i |
| Blood of the Martyr; Judgment of Alexander; Samite Ministration; Well-Laid Plans | Part V. Mine say the same in fields that the importer doesn't take. That it has to be another creature is in the word `DamageRecipient` itself. | CR 614.9, 615.5 |
| Magma Pummeler | Part V. "That much damage" is the number of counters that were really removed, as in the same words about counters on Shalai and Hallar. I had all of the prevented damage. A ruling speaks of damage greater than the counters and can be read both ways. The counters also go when the damage can't be prevented, which mine left out. | CR 608.2c, 615.12 |
| March from Velis Vel | Part V. Haste is no part of the copy, so nothing that copies such a land gets it. It has to come first, because the lands lose the chosen type as they become copies. | CR 707.2, 707.9b, 611.2c |

Read against text, rulings and engine as well, and right: Brine Hag, Callous Giant, Curse of Bloodletting, Eerie Interference, Endure, Fear, Fire, Foes!, Feint, Garruk, Veiled Butcher, Kill-Suit Cultist, Lulu, Vengeful Hollyphant, Phyrexian Vindicator, Pyramids, Safe Passage, Sewers of Estark, Shadowbane, Shimmer, Souls of the Faultless, Take the Bait, Terrifying Presence, The Fallen. Thirteen of them play from records that were accepted before.



## Part X: part T's round b55b6254

48 new and 8 changed records of part T. My independent records are in [second-x-t.json](second-x-t.json). I wrote them from the printed text, the rulings and the rules, and committed them before I opened part T's. I had read the new words in WRITING.md, the importer's code with its comments and the titles of part T's commits first, so the two readings share their words. For Halfdane, Krovikan Vampire and Stalking Leonin I had also seen the earlier decisions above.

29 pairs compile to the same rules. For 14 more only the form differs. I was wrong in four, part T in six. Three couldn't be compared by the lab program that I had, and there both say the same.

| Card | Who was right | Rule | Reason |
| --- | --- | --- | --- |
| Golgothian Sylex | Second | CR 701.21a, 109.5 | Each player sacrifices all of their own. With `controller: "You"` in the `count`, everybody sacrifices as many as the controller of the Sylex has. It has to be `ScopedPlayer`. |
| City in a Bottle | Second | CR 701.21a, 109.5 | The same `count`. It doesn't play yet: the ban on playing lands can't ask for a name. |
| Chef's Kiss | Second | CR 115.9c | The ruling: a spell with several targets that are all the same permanent or player is legal. `HasSingleTarget` counts each of them (CR 115.9a), and `TargetsOnly` already asks for just one. |
| Emissary of Grudges | Second | CR 608.2c, 115.1 | Any spell or ability can be the target. Whether the chosen player controls it, and whether it targets you or yours, is asked on resolution, as for Stalking Leonin. |
| Complicate | Neither, phase's record | CR 118.12a | Settled before: the spell's controller is asked first. The reason is in checked.json, so our record is gone again. |
| Search for Survivors | Second | CR 608.2c | "Otherwise" belongs to the same question. As a second condition it would be asked again after the card moved. It doesn't play yet. |
| Coffin Queen | First | CR 603.7c | The delayed trigger is about the creature that was put onto the battlefield, so it needs `OriginalParentTarget`. |
| Tidal Flats | First | CR 509.1g | Only creatures that are blocking it now. With the scope `ThisCombat` one that was removed from combat counts too. |
| Unleash the Inferno | First | CR 120.10, 603.12 | The ruling: there is no excess damage of 0. My record triggered without any. |
| Boltbender | First | CR 115.7d | "Other" was missing in my record. |
| Gimli, Mournful Avenger | First, equivalent with two players | CR 102.3 | A teammate's creature is one you don't control. |

Only the form differs: Alchemist's Gambit, Descent into Madness, Divergent Transformations, Etched Host Doombringer, Grip of Amnesia, Krovikan Vampire, Menacing Ogre, Multiple Choice, Portent Tracker, Repeated Reverberation, Stalking Leonin, Stronghold Gambit, Worldpurge. Pollen Lullaby has the same words on both sides. Turf War and Nicol Bolas, Dragon-God say the same and don't play yet. The compiled forms of Pollen Lullaby and Descendants' Fury still have to be read once with a lab program built from b55b6254, because mine was one commit older.

### Right in the record, wrong in the engine

| Card | Rule | What happens |
| --- | --- | --- |
| Goblin Charbelcher (phase's record) | CR 608.2c | The question whether the revealed land is a Mountain is asked about the target of the damage, so the damage is never doubled for a revealed Mountain. In the importer, a step of damage between the reveal and the condition hides the reveal. |
| Stalking Leonin, Emissary of Grudges | Rulings of both cards, CR 607.2d | Whoever gains control of it can pay "Reveal the player you chose". Only the player who chose can. |
| Laquatus's Champion, Soul Scourge | Ruling of Laquatus's Champion, CR 607.2 | The player is only remembered when the first ability resolves. While it is still on the stack, the target of it gains the life too. |
| Soulfire Eruption, Kaboom!, Divergent Transformations | Rulings of the three cards, CR 101.4 | The controller orders all targets freely. They have to go in turn order, and only the order within one player's targets is free. |
| Tsabo's Web, Ravager Wurm | CR 113.1a, 605.1a | Only printed abilities count. A land that was given an activated ability by something else counts too. |
| Blinding Beam | Its ruling, CR 611.2c | Creatures of other players that untap in that untap step have to stay tapped too. |
| Descendants' Fury, Endemic Plague, Pyre of Heroes | CR 608.2h | The creature types of the sacrificed creature are read from its card. Types that an effect gave it or took from it are missing. |
## Part R: part L's round of 172e4abf

127 new records and 8 rewritten ones. My independent versions are in [second-r-l.json](second-r-l.json): 102 that compile. For the other 32 I wrote a version too, but with words that the importer doesn't take, so there I compared part L's compiled form with my reading of the text. Ob Nixilis, the Adversary has no version of mine; I only read part L's form.

| Card | Decision | Rule |
| --- | --- | --- |
| Autumn's Veil | Mine. `Card` in a filter for spells leaves out copied spells, and a copied blue spell is a blue spell. | CR 707.10, 700.1 |
| Arni Brokenbrow | Mine, the same rule in the word that all other boast abilities use. | CR 702.142a |
| Alaundo the Seer; Bloodthirsty Adversary; Chancellor of the Annex; Cultural Exchange; Damping Engine; Elfhame Sanctuary; Feather, Radiant Arbiter; Hibernation's End; Invasion of Tarkir; Lost in Thought; Seasons Past; Venture Forth; Zevlor, Elturel Exile | Part L. Mine missed something: the second target player has to be another one, the damage goes to any other target, the shuffle only follows a search, or phase's record stayed in place. | text of the card |
| Tevesh Szat, Doom of Fools | Part L. My form asks whether what was sacrificed was a commander, and that question is always answered with no (number 97 in the list of engine faults). | CR 608.2h |
| Fiery Encore; Skyway Robber | Part L. Both ways work. | CR 603.12, 702.138 |
| all others | The same rules. | |

What an instruction for one card does is only in the engine code, so I read those functions against the rulings. Wrong there, and reported to part L: Boreas Charger, Sphinx Ambassador, Signal the Clans and Auratouched Mage (no shuffle when nothing is searched), Queen Kayla bin-Kroog (cards that went to exile instead), Vortex Elemental (when it is gone already), Stick Together (a player who can't be made to sacrifice), Bell Borca, Spectral Sergeant (after a change of control), Thieves' Auction (an Aura that can't enter can be chosen again later).

Read again after part L's fixes (45319a62): all nine are right, and so are Helm of Obedience and Explosion of Riches. Left for later: in Explosion of Riches every player should choose before anybody draws, and Auratouched Mage offers too many Auras when it is gone already.

## Part R: part M's round of 14edaa17

34 new records and Saproling Infestation. My independent versions that compile are in [second-r-m.json](second-r-m.json). For the others I had words that the importer doesn't take, and compared part M's compiled form with my reading of the text.

All 35 stay as part M wrote them. Mine missed something in one: Farideh, Devil's Chosen looks at the highest of the dice, not at their sum (CR 706.4). Disciple of Caelus Nin and Dragon's Disciple have records that the importer still refuses.

The 51 other cards that newly play are right as well, 42 of them with an older record: read against text, rulings and the engine code for facts of a turn, of earlier turns, and for what happens as a permanent enters.

Against a ruling, and reported:

| Card | What is wrong | Rule |
| --- | --- | --- |
| Scaleguard Sentinels | A copy of the spell also gets the counter because its player controlled a Dragon while the original was cast. Number 98 in the list of engine faults, together with eight cards from before. | CR 707.10, ruling of 2015-02-25 |
| Adrestia | It asks whether a creature that crewed it is an Assassin now. It has to have been one as it was tapped. | ruling of the card |

## Part R: part K's round of 93ed5788

Part K's records are in open-k.json (93ed5788), my independent ones in [second-r-k.json](second-r-k.json), committed before I opened theirs. The 34 settled records are in accepted.json on the branch t3/part-r-k, directly on top of part K's commit.

| Card | Decision | Rule |
| --- | --- | --- |
| Ral, Monsoon Mage | Part K, corrected. On the back, the first and the third loyalty ability had no `AsSorcery`. The engine only looks at that, so they could be used at any time. | CR 606.3 |
| Cosima, God of the Voyage | Part K. The cards are drawn before it comes back, because the counters are gone as it leaves exile. The number is the same. | CR 608.2h, 122.2 |
| Chiss-Goria, Forge Tyrant; The Holodeck | Part K. Affinity counts your artifacts, and the card has to be one that you own. Mine were too wide. | CR 702.41a |
| Transmutation Font | The same record. The lab that I had is older than part K's last fix and still refuses it. | CR 201.2b |
| all others | The same rules. | |

Of the 39 other cards that newly play one is wrong, and reported: Harvest Mage makes one mana, whatever the land would have made. The importer accepts `"amount": 1` with `ControllerChoosesColor` and then forgets it (`engine/import/changes.blood`), so two mana of the chosen color come from a land that makes two.

## Part R: part M's 34 records for its next round

Part M's records are in open-m.json (50729fdd), my independent ones in [second-r-m2.json](second-r-m2.json), committed before I saw theirs (3bebce0d). Mine use many words that the importer doesn't take, so I compared the meaning: my reading of the text against part M's compiled form.

33 of 34 stay as part M wrote them. The Raven's Warning needs a record for its second chapter too: phase's own words make it trigger once for each creature and not once for each player (number 99 in the list of engine faults). Mine has `DamageDoneOnceByController` there (CR 603.2c).

## Part R: part P's second round of b4d3e995

20 records of part P, compared with my independent ones in [second-r-p.json](second-r-p.json), which I committed before I opened part P's (1957b8fc). 13 of mine use words that the importer doesn't take, so there I compared my reading of the text with part P's compiled form.

| Card | Decision | Rule |
| --- | --- | --- |
| Quicksilver Dragon | Mine. The ability can target any spell, and only its effect asks for a single target. The new target has to be another creature, which part P's filter doesn't say. | CR 115.7a, 608.2c |
| Joint Assault; Kosei, Penitent Warlord; Phyrexian Ingester; Confusion in the Ranks; Captured by the Consulate | The same rules, written another way. | |
| Phyrexian Grimoire | The same. The opponent chooses, and `own_only` means the graveyard of the ability's controller. | CR 608.2d |
| all others | The same rules. | |

The 57 other cards of the round are right as well: 40 newly play against the base, and 17 played there already. Read against text and rulings, and for Discordant Dirge, Snort, Vexing Arcanix and Phyrexian Grimoire in the engine code.

## Part R: part X's 16 records from the open list (67185a06)

My own versions are in `second-r-x.json`, written before I opened `open-x.json`. All 16 of part X's records stay.

- **Same rules in both (14):** Fell Shepherd, Finest Hour, Gandalf, Greymond, Grudge Keeper, Ill-Timed Explosion, Jenson Carthalion, Knollspine Dragon, Koya, Swashbuckler Extraordinaire, Trenzalore Clocktower, Truth or Consequences. Manabond and Wolf of Devil's Breach say the same too, but the importer refuses my wording.
- **Mindblade Render:** part X is right. It triggers once for the whole combat damage event. My version would have triggered once for each Warrior.
- **Fatal Grudge:** needs part T's `scope_timing`. In part T's lab it compiles to what the text says.
- **Knollspine Dragon** with an empty hand: the engine lets the player discard no cards, and the draw follows.

The next nine (32f2cbba) stay too: Carrionette, Emergent Sequence, Livio, Xathrid Gorgon, Induced Amnesia, Tamiyo Meets the Story Circle, Lockjaw, Martha Jones, Sizzling Soloist (with part U's words). Six compile to the same rules. The other three:

- **Emergent Sequence:** part X also takes away other creature types, as "becomes a Fractal creature" says. That is the better one.
- **Induced Amnesia:** the same number, counted in two ways.
- **Carrionette:** the text exiles both in one instruction. My version does that with `ExileTogether`, and part X's exiles one after the other. Both give the same result in every case that I could think of.

The next 13 (5a112e83) stay too. Ten compile to the same rules: Infernal Harvest, Mutable Explorer, Split the Party, Staff of Eden, Telemin Performance, Thieves' Tools, Underrealm Lich, Weathered Runestone, Ghostly Dancers, Worlds Within Worlds (with part T's words). The other three:

- **Phantom Steed:** part X is right. "The exiled card" is no target, and mine would have made it one.
- **Kheru Mind-Eater:** part X is right. Mine left out that its controller may look at the cards.
- **Synthetic Destiny:** the same number, counted in two ways.

## Part R: part X's next 34 records from the open lists (22547a61)

23 from the tables of parts L and W, ten counters on entering, and the first line of Sothera, the Supervoid. My own versions of the 24 are in [second-r-x.json](second-r-x.json), written before I opened part X's. For the ten counters I only looked at the condition, the kind and the number.

| Card | Decision | Rule |
| --- | --- | --- |
| Sevinne, the Chronoclasm | Part X, with one more word. "From your graveyard" needs `Owned` by you in both filters. Without it a spell that you cast from an opponent's graveyard counts too. | text |
| Guidelight Pathmaker | Part X. Mine didn't shuffle after a card went to the hand. | CR 701.23 |
| Campfire | Part X. Mine had no word for all commanders of the command zone. A player has at most two, so two picks are enough. | CR 903.3 |
| Rashmi and Ragavan | Part X. Mine isn't taken by the importer. The Treasure comes first there and the exile after it, which is one instruction in the text. | CR 608.2c |
| Krang & Shredder | Part X. Mine left out that the whole ability is optional. It plays the same: a window for up to one spell can also stay empty. | |
| Coin of Fate (04a3b250) | Part X. Mine isn't taken by the importer. A card exiled as a cost counts as exiled with the artifact. | CR 601.2h |
| Telling Time (04a3b250) | Part X. Right with three, two and one card. It waits for a word of part L, and one look with a second choice would say it more plainly. | ruling |
| Gathering Stone, The Deck of Many Things, Enduring Renewal | Part X. The importer refuses both versions. Read against the text: they say the same. | |
| all others | The same rules. | |

## Part R: the 134 cards that newly play with part M's 3c3f64c2

They play with phase's record or an older one of ours. I read each compiled form against the printed text, and the engine code where a form leaves something open: counts of life lost, X as a spell is cast, sacrifices by each opponent, choices from a hand, discards of a whole hand, and mana that can only be made as an instant.

133 are right. **Dihada, Binder of Wills is wrong:** her second ability counts the cards that go to the graveyard, and `.Take` only counts the cards that were taken (`before_moves` gets `top` and not `rest`). So she never makes a Treasure (CR 608.2c).

## Part R: part M's next 30 records (open-m2.json at 6600492a)

My own versions are in [second-r-m.json](second-r-m.json), written before I opened part M's. 19 of them compile with part M's lab of 87df9be2. The compiled forms are the same, or say the same rules, for all but two.

| Card | Decision | Rule |
| --- | --- | --- |
| Maddening Imp | Changed. "Each of those creatures" are the ones the active player controlled as the ability resolved. Part M's end step looks again and would also destroy a creature that came after combat. And "only before combat" ends with the first main phase, while `BeforeAttackersDeclared` still allows the beginning of combat. | CR 603.7c, 506.1 |
| Impact Resonance | Part M, with X as the most targets. Every target has to get at least 1 damage. | ruling, CR 601.2d |
| Reap, Emrakul's Evangel, Grime Gorger, Maddening Hex, Mysterio, Shape of the Wiitigo, Specter of Mortality | Part M. Mine used words that the importer doesn't have. | |
| Agitator Ant, Radiant Lotus | Part M, by reading only: that lab refuses both. | |
| Cosmic Cube, Kiora, Sovereign of the Deep, Perception Bobblehead, Velomachus Lorehold, Flamehold Grappler, Splinter, the Mentor, Insidious Dreams | Phase's record is right, as part M says in checked.json. | |

The instructions of single cards in `listed_deeds.blood` follow the texts and rulings. One small thing: in Mist of Stagnation a player may untap fewer permanents than they have cards in the graveyard, also when every permanent is tapped and they would have to choose them.

## Part R: part X's 26 records from the older list (old-x.json at 19a6bc13)

My own versions of the 18 new ones are in [second-r-x.json](second-r-x.json), written before I opened part X's; 8 of them compile with up-lab-d936442c. The other 8 are older records of one writer, read against text and rulings.

| Card | Decision | Rule |
| --- | --- | --- |
| Swindler's Scheme | Wrong in both versions. After the counter, `TrackedSet` is the countered spell's card (`.Counter` sets `r.moved`), so the opponent is offered that card out of the graveyard and not the revealed one. It needs a word for "the revealed card" after another instruction. | CR 608.2c |
| Tourach's Chant, Thelon's Chant, Nature's Wrath | Part X, with one difference that the engine can't tell yet: "that player" is who puts the permanent onto the battlefield, and the trigger only knows who controls it afterwards. No card hears a blight today, so `Blight` 1 does no harm. | ruling of Thelon's Chant and Nature's Wrath |
| Rite of Ruin | The same in both. A choice between actions must not leave out an order whose first type nobody has. Part R's rule for impossible choices was too strict for that and is changed. | CR 608.2d |
| Holistic Wisdom, Bound, Death-Mask Duplicant, Imaginary Threats, Jace, Mirror Mage, Living Lore, Soldevi Digger | Part X. Mine used words that the importer doesn't have. | |
| all others, and the eight older ones | The same rules. | |

## Part X: part T's round b55b6254

48 new and 8 changed records of part T. My independent records are in [second-x-t.json](second-x-t.json). I wrote them from the printed text, the rulings and the rules, and committed them before I opened part T's. I had read the new words in WRITING.md, the importer's code with its comments and the titles of part T's commits first, so the two readings share their words. For Halfdane, Krovikan Vampire and Stalking Leonin I had also seen the earlier decisions above.

29 pairs compile to the same rules. For 14 more only the form differs. I was wrong in four, part T in six. Three couldn't be compared by the lab program that I had, and there both say the same.

| Card | Who was right | Rule | Reason |
| --- | --- | --- | --- |
| Golgothian Sylex | Second | CR 701.21a, 109.5 | Each player sacrifices all of their own. With `controller: "You"` in the `count`, everybody sacrifices as many as the controller of the Sylex has. It has to be `ScopedPlayer`. |
| City in a Bottle | Second | CR 701.21a, 109.5 | The same `count`. It doesn't play yet: the ban on playing lands can't ask for a name. |
| Chef's Kiss | Second | CR 115.9c | The ruling: a spell with several targets that are all the same permanent or player is legal. `HasSingleTarget` counts each of them (CR 115.9a), and `TargetsOnly` already asks for just one. |
| Emissary of Grudges | Second | CR 608.2c, 115.1 | Any spell or ability can be the target. Whether the chosen player controls it, and whether it targets you or yours, is asked on resolution, as for Stalking Leonin. |
| Complicate | Neither, phase's record | CR 118.12a | Settled before: the spell's controller is asked first. The reason is in checked.json, so our record is gone again. |
| Search for Survivors | Second | CR 608.2c | "Otherwise" belongs to the same question. As a second condition it would be asked again after the card moved. It doesn't play yet. |
| Coffin Queen | First | CR 603.7c | The delayed trigger is about the creature that was put onto the battlefield, so it needs `OriginalParentTarget`. |
| Tidal Flats | First | CR 509.1g | Only creatures that are blocking it now. With the scope `ThisCombat` one that was removed from combat counts too. |
| Unleash the Inferno | First | CR 120.10, 603.12 | The ruling: there is no excess damage of 0. My record triggered without any. |
| Boltbender | First | CR 115.7d | "Other" was missing in my record. |
| Gimli, Mournful Avenger | First, equivalent with two players | CR 102.3 | A teammate's creature is one you don't control. |

Only the form differs: Alchemist's Gambit, Descent into Madness, Divergent Transformations, Etched Host Doombringer, Grip of Amnesia, Krovikan Vampire, Menacing Ogre, Multiple Choice, Portent Tracker, Repeated Reverberation, Stalking Leonin, Stronghold Gambit, Worldpurge. Pollen Lullaby has the same words on both sides. Turf War and Nicol Bolas, Dragon-God say the same and don't play yet. The compiled forms of Pollen Lullaby and Descendants' Fury still have to be read once with a lab program built from b55b6254, because mine was one commit older.

### Right in the record, wrong in the engine

| Card | Rule | What happens |
| --- | --- | --- |
| Goblin Charbelcher (phase's record) | CR 608.2c | The question whether the revealed land is a Mountain is asked about the target of the damage, so the damage is never doubled for a revealed Mountain. In the importer, a step of damage between the reveal and the condition hides the reveal. |
| Stalking Leonin, Emissary of Grudges | Rulings of both cards, CR 607.2d | Whoever gains control of it can pay "Reveal the player you chose". Only the player who chose can. |
| Laquatus's Champion, Soul Scourge | Ruling of Laquatus's Champion, CR 607.2 | The player is only remembered when the first ability resolves. While it is still on the stack, the target of it gains the life too. |
| Soulfire Eruption, Kaboom!, Divergent Transformations | Rulings of the three cards, CR 101.4 | The controller orders all targets freely. They have to go in turn order, and only the order within one player's targets is free. |
| Tsabo's Web, Ravager Wurm | CR 113.1a, 605.1a | Only printed abilities count. A land that was given an activated ability by something else counts too. |
| Blinding Beam | Its ruling, CR 611.2c | Creatures of other players that untap in that untap step have to stay tapped too. |
| Descendants' Fury, Endemic Plague, Pyre of Heroes | CR 608.2h | The creature types of the sacrificed creature are read from its card. Types that an effect gave it or took from it are missing. |

## Part X: part R's first round of 82 open cards

Part R's records are in [open-R.json](open-R.json) (9b2040d9), my independent ones in [second-x-r.json](second-x-r.json), committed before I opened theirs (2ea99777). Both sets compile with the lab up-lab-5eaa4b7f, so I compared the compiled forms: 44 are the same, 31 are the same rules written another way, and 7 can play differently (the first seven of the table).

| Card | Decision | Rule |
| --- | --- | --- |
| Sadistic Sacrament | Mine. With `"target_player": ParentTarget` the engine lets the target player look through the library and choose the cards. It has to be the spell's controller, and the importer only does that for a target that stands in the search itself. | CR 701.23a, 608.2c |
| Desperate Measures | Mine. Part R's trigger asks whether it was still a creature. It only has to be that permanent, and to be put into a graveyard from the battlefield. | CR 700.4 |
| Incite | Part R. Mine gave the creature a keyword, and an effect that takes away all abilities would have ended it. Having to attack isn't an ability. | CR 113.12, 613.11 |
| Long River Lurker | Part R. "Other Frogs" are permanents with that type, not only creatures. I had kept phase's line. | CR 109.2 |
| Myojin of Cryptic Dreams | Part R, corrected. It said only "cast from a hand". You have to cast it, and it has to be your hand (`controller` and `owner`). Mine lacked the second half. | text |
| The Eagles Are Coming! | Part R. It counts what arrived in the hand, tokens too. Mine also counted a commander that goes to the command zone instead. | CR 903.9b, ruling of the card |
| Momentum Rumbler | Part R. Mine asked in addition whether it is still a creature. | CR 603.4 |
| Ad Nauseam | Part R. The life is lost before the card goes to the hand, the text has it the other way round. Nothing can happen in between, so it plays the same. | CR 608.2c |
| Exponential Growth | Part R. +X/+0 each time, with the power it has by then. | CR 701.10b |
| all others | The same rules. | |

The 82 settled records are in accepted.json. No code belongs to this round, so no other card changes.

Found on the way, by reading the engine:

| What | Cards | Rule |
| --- | --- | --- |
| "Can't be blocked this turn" is a keyword in the engine (`CantBeBlocked` in a loan). A later effect that takes away all abilities ends it, and it shouldn't. | every card with these words, here Niko Aris and Long River Lurker | CR 113.12 |
| The importer doesn't take the condition `CastFromZone` for counters on entering. `WasCast` with zone, controller and owner is the same and works. | 10 other Myojins and Patched Plaything are refused for it | |



## Part X: the 38 records of open-x.json

Part R read all of them second, with its own versions written first, and kept them. Its notes and versions are on t3/part-r (second-r-x.json). 37 are in accepted.json. Sizzling Soloist is agreed too, but it needs words of part U and stays in [open-x.json](open-x.json) until those are in.

One changed afterwards. Carrionette's text exiles the card and the creature in one instruction, and mine moved one after the other. Now it uses part R's `ExileTogether`. An ability that triggers once for "one or more cards put into exile", as on Ketramose, the New Dawn, would have triggered twice (CR 603.2c).

## Part X: the older records of mechanisms.md, read again

Of the 952 cards in the list, 472 had records that nobody had settled. Every version of each was tried with the lab up-lab-d936442c. Where a first and a second version exist, I am the third reader: I read the compiled form against the printed text and the rulings. I saw both versions before I decided, so this is a check and no third independent writing.

| Card | Decision | Rule |
| --- | --- | --- |
| Dragonlord's Prerogative, Otherworldly Escort, Rocket Launcher, Sarkhan's Whelp, Soulquake, Mungha Wurm | The first version. The second says the same in words that the importer doesn't know. | text |
| I Call on the Ancient Magics | The second. A search for "a card" has to find one if there is one, and the first left that open. | CR 701.23d |
| Quantum Reduction | The first. The second adds a change of +0/+0 that isn't in the text. | text |
| Aphetto Dredging, Selective Snare, Penumbra Umbra | Part U's first and part T's second version. Part W's versions of the first two say the same in words that the importer doesn't know. | text |
| Sycorax Commander | Both. Phase's record plays today and is wrong: it asks for a target player and counts that player's hand. Each opponent faces the choice, with their own hand. | CR 701.55b |
| the other 30 | The second. The first says the same in older words, or has the same form. | text |

Not settled, although one version compiles: Monastery Raid (cast for its mana cost, the two cards could never be played), I Call for Slaughter (the scheme got haste and not the Devils) and Fyndhorn Druid ("blocked this turn" is about blocking, and the Druid has to have been blocked). The first two are written again in [old-x.json](old-x.json).

One settled record changed. Reviving Vapors counted the mana value only if the card arrived in the hand. The text doesn't ask that: you gain life equal to that card's mana value, wherever it went (CR 608.2c). Without that word it plays.

Five cards of the list play from phase's record and need none of ours: Maular, the Next Evolution; The Everforger; Urza's Engine; Shelkin Brownie; Wall of Caltrops. So do Standard Bearer, Coalition Flag and Word of Command.

## Part X: 31 more records of open-x.json

Part R read them second, with its own versions of 24 written before it opened mine. Its notes come with its own branch. 31 are in accepted.json.

| Card | Decision | Rule |
| --- | --- | --- |
| Sevinne, the Chronoclasm | Mine, with part R's correction: the card has to be yours. Before, a spell cast from an opponent's graveyard counted too. | text, CR 404.2 |
| Krang & Shredder | Mine. The window for one spell already leaves the choice, so `optional` is gone. It makes no difference in play: with it, the player was asked once too (`cast_now` in `rules/cast_offer.blood`). | CR 608.2d |
| the other 29 | Both the same. | |

Enduring Renewal and The Deck of Many Things are agreed by their words, but no lab compiles them yet, so they stay in [open-x.json](open-x.json) like Sizzling Soloist. Gathering Stone compiles since part L's round, and it is settled. Coin of Fate is settled too: a card exiled as a cost is recorded with the source before that is sacrificed, so the choice finds exactly those two (CR 607.2a). Telling Time is agreed by its words and waits for the look of part L that keeps cards on top. The nine Myojins and Patched Plaything can go again when the importer of part L reads their condition by itself.

## Part X: 25 older records of old-x.json

Part R read all 26 of [old-x.json](old-x.json) second. It wrote 18 of its own before it opened mine, and 8 of those compile. The other eight it read against the text and the rulings. 25 are in accepted.json. All of this is by reading and compiling, without games.

| Card | Decision | Rule |
| --- | --- | --- |
| Rite of Ruin | Mine: the six orders of the three types, one of them chosen on resolution. | text, CR 608.2d |
| Holistic Wisdom | Mine: whether the card shares a type is asked on resolution, because the text says "if it shares". | CR 608.2c |
| Tourach's Chant, Thelon's Chant, Nature's Wrath | Both the same, and they stay with one known gap: "a player puts" means the player who puts the permanent onto the battlefield. The engine only knows who controls it, so an effect that puts it down under somebody else's control picks the wrong player. | rulings of Thelon's Chant and Nature's Wrath |
| the other 20 | Mine. Part R found nothing wrong. | |

Swindler's Scheme isn't settled and is no longer in old-x.json. After `Counter`, `TrackedSet` is the countered spell and not the revealed card, so the opponent would be offered the wrong one, and nothing when the spell can't be countered. Both of us had this mistake. Part R brings the word for it: `CastFromZone` with the target `LastRevealed`.

## Part R: 21 records of open-R.json, read by part X

Part X wrote 16 of them in full before it opened mine, and had the meaning of the other five ready. The compiled forms were compared. 20 are in accepted.json.

| Card | Decision | Rule |
| --- | --- | --- |
| Rottenmouth Viper | Part X's. Each opponent makes all of their choices before the next opponent does, and mine went around the table once for each counter. The discards and losses still don't happen together at the end. | official ruling |
| Ugin, the Ineffable | Mine: the token first and then the exiled card. | text |
| Zombie Boa | Mine: each activation keeps the color that was chosen for it. | CR 608.2h |
| Sinister Concierge | Mine: a creature card that has suspend already doesn't get it a second time. | text |
| the other 16 | Mine. Part X's say the same. | |

Discover the Impossible is open. The spell has to be an instant and not the card: a creature card with an instant Adventure can be cast that way. Part X writes the word for it.

## Part R: part P's third round (0c4d7d76)

My own 28 versions are in second-r-p3.json, written before I opened part P's. The compiled forms were compared in part P's lab of that commit.

| Card | Decision | Rule |
| --- | --- | --- |
| Cranial Extraction | Part P's. The search is for all cards with that name, so those in the graveyard have to be found. Mine let the player leave some. | text |
| Skullwinder, Petra Sphinx, Dual-Sun Technique, Hidden Stag, Desperate Research | Part P's. Mine have another form and do the same. | |
| the other 22 | Both the same. | |

The 95 cards that play from phase's record: I read each compiled form against text and rulings. Five of the names are second halves or back faces and were read with their fronts. Four cards play wrongly:

| Card | What is wrong | Rule |
| --- | --- | --- |
| Polukranos, World Eater; Living Inferno; Ravenous Gigantotherium | Each target damages itself, and not the creature that dealt the damage. `DamageRecipient.Source` is the creature that deals it. | text |
| Witch-king, Sky Scourge | A Wraith that left the battlefield isn't counted. It counts with its last power. | official ruling |

Icewrought Sentry, Sharae of Numbing Depths and Solitary Sanctuary also trigger when an opponent taps the creature for an ability of yours, such as Tangle Wire's. The rulings say that they don't.

## Part R: part M's 16 single cards (open-m3.json), what each has to do

Written before I opened part M's records. Most of them have a word of their own, so I wrote down the meaning and not a record.

| Card | What has to be right |
| --- | --- |
| Backdraft | No target. The player and then the spell are chosen as it resolves, and only sorceries that were cast this turn. Half of all damage that spell dealt this turn, to anything, rounded down. |
| Tsabo's Assassin | Any creature can be the target. The colors of all permanents are counted as it resolves, a permanent with two colors for both. A tie counts for all of its colors. No regeneration. |
| Oracle en-Vec | The opponent chooses as it resolves, also none. In that player's next turn the chosen ones attack if able and every other creature can't, also one that came later. The end step of that turn destroys the chosen ones that didn't attack. Only in your turn. |
| Musician | The counter always goes on. The ability comes only once, has no end, and belongs to the creature's controller. It asks for {1} for each music counter. |
| Dimensional Breach | In each upkeep only the player whose upkeep it is returns one card they own, as long as one of these cards is in exile. It is not only the next upkeep. |
| Guardian Beast | Only while it is untapped. Auras that are there stay. Other players can't gain control, and the owner of the Beast still can. |
| Takeno, Samurai General | The points of all its bushido abilities together, also those it was given. Not Takeno itself. |
| Primitive Justice | One target and one more for each payment, all different. Life only for each {1}{G}. |
| Frankenstein's Monster | X cards or it doesn't enter at all. One counter for each card, and each can be another kind. |
| Cyclopean Tomb | The land is a Swamp as long as it has a mire counter, also without the Tomb. After the Tomb died, one land in each of your upkeeps loses all mire counters, wherever they came from, and each land only once. |
| Suffocation | The last red instant or sorcery spell that damaged you this turn, and its controller. The card is drawn in the next upkeep of anybody. |
| Bomb Squad | Each Bomb Squad sees each creature with four counters. The damage comes from that creature, also when it regenerates. |
| Glyph of Reincarnation | Only after combat. First all are destroyed, then the cards are chosen, one for each that died, from the graveyard of the player who controlled it as it was blocked. |
| Ramses, Assassin Lord | The Assassin was declared as an attacker against that player this turn, and was an Assassin and yours at that time. |
| Emblazoned Golem | Only colored mana for X, and one of each color at the most, so X is five at the most. |
| Sanity Grinding | As many cards as there are blue symbols, hybrid ones too. The revealed cards go to the bottom in an order that you choose, after the milling. |

The ten of them that compile are right and go into part M's accepted.json. Two small things stay open: Cyclopean Tomb also counts lands of a Tomb that left and came back, and bushido that another card gives isn't counted for Takeno.

## Part R: 49 more records of open-R.json, read by part X

Part X wrote all 49 before it opened mine. 48 are in accepted.json, 35 of them with the same compiled form.

| Card | Decision | Rule |
| --- | --- | --- |
| Parnesse, the Subtle Brush | Part X's. When a player is the target, `TriggeringPlayer` is that player, so mine asked the wrong one to pay. `ParentTargetController` is the player whose spell or ability it is. | text |
| Simic Guildmage | Part X's. "Another" is about the first target and not about the Guildmage, which can get the counter. | text |
| Brudiclad, Telchor Engineer | Mine. "Each other token" is about the chosen token. | text |
| Pact Weapon | Mine. The creature that attacked gets the bonus, also when the Equipment has moved since. | text |
| the other 44 | Mine. Part X's do the same. | |

Aspiring Champion is open: its damage has to be the power that the creature has on the battlefield, and both versions took another one. Part X writes the word for it.

## Part R: part L's 74 records of the open list (5ea7ffbb)

My own 74 versions are in second-r-l2.json, written before I opened part L's. The compiled forms were compared in part L's lab of 9:56. 66 of mine compile there, and 70 of part L's.

| Card | Decision | Rule |
| --- | --- | --- |
| Currency Converter | Neither as it is. Part L's makes a Rogue also when no card was exiled with the artifact, because "nonland" is the "otherwise" of "land". It needs a condition of its own for each token, as mine has. Mine asked whether the card arrived in the graveyard, and the text doesn't. | text |
| Magnanimous Magistrate | Mine. Part L's asks for enough counters already as it triggers. More can be put on it in response, and the engine offers the choice only when there are enough. | CR 603.4 |
| Bogardan Phoenix | Part L's. The counter is put on after it has entered. | text |
| Lim-Dûl the Necromancer | Part L's. It speaks of the card that was returned, and mine of the creature that died. | text |
| Birthing Ritual, Moonhold, Rowdy Crew, Treasure Chest | Part L's. Mine say the same in words that don't compile. | |
| Break Out, Knight-Errant of Eos, Stream of Thought, Whiskervale Forerunner | Open until a lab compiles them. | |
| the other 62 | Both the same, or another form with the same effect. Part L's go in. | |

Goblin Assassin of part L's older records stays open. In its compiled form the player who controls the Goblin that entered sacrifices for each tails, whoever flipped it. Also all players have to flip before anybody sacrifices (CR 101.4), and nobody wins or loses this flip (ruling). Myr Superion and Tolaria are right.

The four that waited, Break Out, Knight-Errant of Eos, Whiskervale Forerunner and Stream of Thought, are right in part L's lab of 03e6bc59. All 74 are settled.

## Part R: 20 records of part T's table, read by part X

| Card | Decision | Rule |
| --- | --- | --- |
| Sin Prodder | Part X's. In mine the damage went to the controller of Sin Prodder, and not to the opponent who put the card into the graveyard. | text |
| Aether Rift | Part X's. The card returns from the graveyard, so it has to have arrived there. | text |
| Ashnod's Cylix, Codie, Crabomination, Druid of the Emerald Grove, Etrata, Indomitable Creativity, Itazura, Lady Loki, Memories Returning, Moonlight Bargain, Stench of Evil, Swindler's Scheme, Sword-Point Diplomacy, Tempt with Immortality, The Parting of the Ways, Trepanation Blade | Mine. | |
| Invasion of Alara | Mine, in the third group below. | ruling |
| Umori, the Collector | Not written. The engine has no rule for companion yet, and the record left the word out. | CR 702.139 |

## Part R: three more of part X's older list

My own versions are in second-r-x.json. They were compiled in part L's lab of 03e6bc59, and all three wait for part L's round.

| Card | Decision | Rule |
| --- | --- | --- |
| Heart-Shaped Herb | Part X's. In mine a sacrificed token made nobody the monarch, because the second "if you do" asked about the return. | text |
| Bison Whistle | Part X's. Mine says the same in words that don't compile. | |
| Gathering Stone | Both the same. | ruling |

## Part X: Monument to Perfection finds only the lands that it names

The settled record corrected the second ability only. For the first one phase's record was used, and its search had no condition, so it found any card. Part X and part M wrote that ability independently and in the same words: a basic, Sphere, or Locus land card. The player may fail to find one (CR 701.23b). No other card that plays has an empty search from phase's record.

## Part X: two records took a distance for a subtraction

`Difference` is the distance between two numbers, so it is the same in both directions. Both records were settled, and both readers missed it. All other cards that use it ask first which number is greater, or mean the distance.

| Card | What happened | Decision | Rule |
| --- | --- | --- | --- |
| Shadow of Mortality | It also cost less with more life than at the start. `ClampMin` around a distance does nothing. | `PositiveDifference` of starting life and life. | text, CR 601.2f |
| Roiling Horror | It was big when an opponent had more life. | `Add` with `Negate`: its power and toughness can be 0 or less. | ruling, CR 107.1b, 704.5f |

## Part T: 31 records of open-T.json

Part X read all 33 that compile. 32 are right, 31 are in accepted.json, and Monument to Perfection was there already in the same meaning. Their words are in `import/pay_for_each.blood`, `import/paired_deeds.blood`, `import/at_once.blood` and `import/players.blood`.

| Cards | How part X read them |
| --- | --- |
| Toolcraft Exemplar, Skull Rend, Insatiable Appetite, Pippin's Bravery, Peregrination, Adarkar Valkyrie, Thunderblade Charge, First Responder | It wrote its own version first, and the compiled form is the same. |
| Porphyry Nodes, Drop of Honey, Purging Scythe, Quarantine Field | Its own version came first with the same idea, in words that no lab knew. |
| the other 19 | Not independent: it read the record, the rule and the compiled form against the text and the rulings. |

Triton Tactics was wrong: at the end of combat the two targets stayed tapped, and not the creatures that they had blocked. In a delayed text `TrackedSet` is what the trigger remembers. After `SetTapState` with `All` it now means the creatures that were just tapped (CR 608.2c). The record is the same as before, and it stays in [open-T.json](open-T.json) until part X has read the new form.

Known and harmless: with Noble Heritage the counters go down player by player, and only something that counts events would notice. In Ezuri's Predation nobody is asked which token fights which creature, because the tokens are alike.

## Part X: 32 open cards, read by part R

Part X wrote these records together with the words that the importer lacked. Part R wrote 29 of the 33 before looking and read the forms, the rulings and the changes in the engine. For Arcane Bombardment and Ruthless Technomancer part R only read the form, and for Discover the Impossible and Aspiring Champion part X's record replaces an older one of part R.

| Card | Decision | Rule |
| --- | --- | --- |
| Lurking Evil | It becomes a creature and is no enchantment any more, and creature types that it had are gone. Phase's record kept the enchantment. | ruling, CR 205.1a |
| Revival Experiment | Six permanent types: a battle is one too. | CR 110.4 |
| Elesh Norn | "That source's controller" pays or loses life, and not the player who was hit. | text |
| Samite Elder; Éowyn, Fearless Knight | The colors are taken once, as the ability resolves. | rulings |
| Conformer Shuriken | The counters are the distance of the two powers, and only when the other one is greater. | text |
| T'Pring, Never Parted; Tamiyo, Field Researcher | Each creature is watched on its own, so both can trigger. | ruling |
| Display of Dominance; Chief Montgomery Scott; Turtle Tracks; Darigaaz Reincarnated; All Hallow's Eve; Danitha, Benalia's Hope; Invoke Calamity; Discover the Impossible; Aspiring Champion; Blood on the Snow; Ward of Bones; Siren's Call; Deepglow Skate; Calamity, Galloping Inferno; Arcane Bombardment; Ruthless Technomancer; Hand of Vecna; River Song's Diary; Dragon's Fire; Fathom Trawl; Jinxed Choker; Ogre Geargrabber; Pale Wayfarer; Wishmonger | Both agree. | |

Still open: Behemoth of Vault 0. "When you do" has to be an ability of its own that players can respond to (CR 603.12). Part Q's word for it comes later. In a team game Ward of Bones would also stop a teammate, because `PlayBan` asks every player.
## Part M: the 30 records of open-m2.json are settled

Part R wrote its own versions first (93c4976e on `t3/part-r-open`) and then read the compiled forms with the lab of 8d780db5. 28 records stayed as part M wrote them. Two changed after part R's reading: Maddening Imp keeps the group that was there, and ends before the combat phase, and Impact Resonance has at most X targets. All 30 are in `accepted.json`.

## Part M: ten records of open-m3.json are settled

Part R wrote down what each card has to do before it opened my records (102a7e9d on `t3/part-r-open`), and then read the compiled forms with the lab of 8d780db5: Backdraft, Tsabo's Assassin, Oracle en-Vec, Musician, Dimensional Breach, Guardian Beast, Takeno, Samurai General, Primitive Justice, Frankenstein's Monster, Cyclopean Tomb. They are in `accepted.json`. Two limits are known: lands of an earlier Cyclopean Tomb that is the same card count too, and only printed bushido counts for Takeno.

Two more cards are settled with the lab of e63d6c9b: Sanity Grinding from open-m3.json, and Beseech the Mirror with part R's record. Phase makes "if it wasn't cast this way" the opposite of "bargained", so a card that was bargained for and not cast stayed in exile. Part M read the record and its compiled form, and the importer refuses that shape now.

The last five of open-m3.json are settled with the lab of 17133ee2: Suffocation, Bomb Squad, Glyph of Reincarnation, Ramses, Assassin Lord and Emblazoned Golem. All 16 are in `accepted.json` now. After part R's reading, Glyph of Reincarnation destroys only what is still a creature.

## Part L: 74 records of open-l.json

Part R wrote its own versions of all of them first ([second-r-l2.json](second-r-l2.json)) and then compared the compiled forms. All 74 are settled. 70 stay as they were written, and four were changed (below). Break Out, Knight-Errant of Eos, Whiskervale Forerunner and Stream of Thought were read last, in a newer lab. Part R read Stream of Thought against the text and the rulings only, because its own version doesn't compile.

| Cards | Decision | Rule |
| --- | --- | --- |
| Currency Converter | Changed as part R asked. Each token has a condition of its own. In my first version the Rogue also came when no card was exiled and nothing moved. | CR 608.2c |
| Magnanimous Magistrate | Changed as part R asked. The ability triggers with too few counters too, because more can be added in response. Removing them is only offered when there are enough. | CR 603.4, 608.2d |
| Shifty Doppelganger | Settled, and changed for the control of the card. The text names nobody, so it comes back under the control of the player whose ability it is. For Tatsumasa the text names the owner. | CR 110.2a |
| Lurker | Settled, and changed. What attacked or blocked this turn can be a target, also when it is no creature any more. | CR 608.2i |
| Myr Superion, Tolaria | Two older records of mine that compile now. Part R agrees with both. | CR 106.6, 702.22 |
| Goblin Assassin | Stays refused. The flips of several players don't say whose coin it is, all flip before anybody sacrifices, and nobody wins or loses this flip. | CR 101.4, 705.2 |

## Part R: the last six records of part T's table so far, read by part X

| Card | Decision | Rule |
| --- | --- | --- |
| Invasion of Alara | Mine, without `all`. We both thought that the second of the two cards goes to the bottom when nobody casts one. A ruling says that it stays in exile, so `BottomOthers` lost that field again. | ruling |
| Echo Mage, Increasing Vengeance | Mine. Part X wrote both first, and theirs do the same. | |
| Deadbridge Chant, Transmute Artifact, Vault 21: House Gambit | Mine. Part X read the record and the rule, and wrote no version of its own. | |

Shadow of Mortality and Roiling Horror, which part X repaired in 85cfd2c5, are right: `Difference` is a distance and never negative, so one takes `PositiveDifference` and the other `Add` with `Negate`.

## Part R: part X's 33 records with the importer words of 7e7582c7

29 versions of my own are in second-r-x.json, written before I opened part X's. 17 of them compiled in part X's lab.

| Card | Decision | Rule |
| --- | --- | --- |
| Lurking Evil | Part X's, with `RemoveAllSubtypes` added: the new creature types replace those it had. | CR 205.1a |
| Behemoth of Vault 0 | Open. "When you do" is an ability of its own that players can respond to. It waits for part Q's `TriggerAbout`. | ruling |
| Revival Experiment | Part X's. A battle is a permanent type too, and mine left it out. | CR 110.4 |
| Elesh Norn | Part X's. Mine asked the player who was hit instead of the source's controller. | text |
| Samite Elder, Éowyn, Fearless Knight | Part X's. Mine looked at the colors again later. | ruling |
| Discover the Impossible, Aspiring Champion | Part X's. Mine never compiled. | |
| the other 25 | Part X's. Mine say the same, or didn't compile. | |

## Part R: 99 cards of part L's round that play from phase's record

Read in part L's lab of 7c5f38c6, with their rulings. 98 were right, and the last one is since its repair.

| Card | Decision | Rule |
| --- | --- | --- |
| Owlbear Cub | Right since part L's repair (ce17dda1), read in the lab of f8bf24c3: the card attacks the player who is attacked. Phase's record leaves out whom. | CR 508.4 |
| Lurker | Part R's version stays, without a condition about a creature. | text |
| Shifty Doppelganger, Currency Converter, Magnanimous Magistrate | Right in their changed form. | |

## Part R: Canoptek Wraith and two cards that phase's record played wrongly, read by part X

| Card | Decision | Rule |
| --- | --- | --- |
| Canoptek Wraith | Part X's form. In my first version whoever didn't pay still searched and shuffled. | text |
| Lorthos, the Tidemaker | Both the same. Without paying {8} nothing happens to the targets. | text |
| Obzedat, Ghost Council | Both the same. The haste belongs to the return. It needs the importer's `kept_or_moved`, because a card that comes back is another object. | ruling, CR 400.7 |

## Part M: 27 cards that play from phase's own record

They began to play with the rules of part M's third round, without a record of ours, so nobody had read them. Part R read all 27 with the lab of 4d7c0b72 and found 26 right. Twilight Diviner copied the first creature that fitted, although you choose one of them. It was repaired in the importer in 4d7c0b72, and part R read it again. One gap stays: a creature of the group that has died since can't be chosen (row 152 of the fault list).
## Part R: 27 cards of part M's round that play from phase's record

Read in part M's lab of 7f182dd3, with their rulings. 26 were right, and Twilight Diviner is since part M's repair.

| Card | Decision | Rule |
| --- | --- | --- |
| Twilight Diviner | Right since 4d7c0b72: its controller chooses which of the creatures the token copies. One that is gone can't be chosen while others are there. | text, CR 608.2h |
| Kathril, Aspect Warper | Right. It doesn't give a counter for a variant such as hexproof from one color. | ruling |
| Channel Harm, Comeuppance, Consulate Crackdown, Kotis | Right. | |

## Part R: 23 cards of part P's round that play from phase's record

Read in part P's lab of fc56fd32, with their rulings and the code of what they give to cards in other zones. All are right: seven that give miracle, cycling or dredge to cards in a hand or a graveyard, three with encore, one each with warp and mayhem, and ten that give types to spells and to cards that aren't on the battlefield. Yixlid Jailer (0777ef06) is right too, except that a card with flash keeps it in the graveyard while something else lets its owner cast it from there (CR 702.8a). Part P repairs that.

## Part R: 15 cards of the table of part T that play from phase's record since part T's rules

Read in my lab of 0832027d. All are right: Aetherspouts, Bladegraft Aspirant, Cleansing, Cloud, Delaying Shield, Dwarven Mauler, Fervent Champion, Gaze of the Gorgon, Glyph of Doom, Graveyard Trespasser, Helitrooper, Kopala, Read the Runes, Strong Back, Venomous Breath.

## Part Q's 173 records, the first half

Part Q wrote the 86 records from Angry Mob to Mirror Shield, and part X read them. For 73 of them part X had written a record from the printed text first. The other 13 it only read (Blade of the Swarm, Dáin Ironfoot, Deadly Cover-Up, Empty City Ruse, False Peace, Fortified Beachhead, Fraying Sanity, Gwyndala, Heroic Return, Infinite Diversity, Kellan, Lavinia, Loot). 82 are settled. In Forth Eorlingas! the later trigger says `DamageDone` without a `valid_target`: "to one or more players" is one trigger in all (CR 603.2c). These four aren't settled:

| Card | What is wrong | Rule |
| --- | --- | --- |
| Firemane Commando | "Another player" is a teammate too, and the record says an opponent. | CR 102.3 |
| Kinzu of the Bleak Coven | The token is made also when the card couldn't be exiled. "If you do" asks for both, the life and the exile. | CR 608.2c |
| Come Back Wrong | The record is right. The engine asks before the move whether it was a creature, so a land that was a creature for the turn comes back too. The text asks for a creature card in the graveyard. | CR 109.2a |
| Chandra, Heart of Fire | The record is right. In a search of the graveyard and the library for any number of cards, the engine asks for at least as many as fit in the graveyard. | CR 701.23b |

## Part X's first batch of open cards: 15 records and 33 cards from phase's record

Part X wrote the 15 records. Part R wrote 14 of them from the printed text before it opened part X's, and for Champion of the Weird it had written down only its reading. All 15 are right and settled. Two of them play right but for something in the engine that isn't the record's:

- Etched Slith: "when you do" triggers once for each counter that was put on it, and the engine triggers once in all (ruling, CR 603.2c).
- Clockspinning: a permanent without a counter still brings the question whether to put one or to take one. It changes nothing.

Of the 33 cards that play from phase's record 30 are right. Part R found three wrong:

| Card | What was wrong | Rule | Now |
| --- | --- | --- | --- |
| Step Between Worlds | One player shuffled and drew before the next one decided. All decide first. | ruling, CR 101.4 | repaired in the importer |
| Turtles in Time | The same. | ruling, CR 101.4 | repaired in the importer |
| Zenos yae Galvus | Its back face chooses an opponent as it transforms. Ours was a trigger that players could respond to. | CR 603.6d | refused until the engine can do something as a permanent transforms |

## Part Q's 173 records, the ones that were held back

Part Q repaired them in 7e84a50a, and part X read them again with the lab of that commit: text, rulings, the compiled form and the engine code behind it. Part S read six of them at the same time and settled them with the same records. Ten are settled: Firemane Commando, Kinzu of the Bleak Coven, Winter, Chandra, Heart of Fire, Come Back Wrong, The Great Aurora, Thought Prison, Shiko and Narset, Viewpoint Synchronization, Pitchstone Wall. For all ten part X had written a record of its own from the printed text before it opened part Q's.

Part S then found one gap in Kinzu: the life could be paid when the card had left the graveyard already. Paying and exiling is one choice, and nobody can choose what is impossible (CR 608.2d, and the ruling on Timothar, which has the same words). Its record asks for the card first now.

Rakdos Roustabout and Bold Plagiarist play from phase's record, and both forms are right. Wernog, Rider's Chaplain is the only one still open.

## Settled records that the importer refused: five in other words

Part X wrote the rules for 36 settled cards that no lab compiled. Five of those records say the same in other words now, because the importer reads them in that form. Each needs a second reader for the new words, not for what the card does.

| Card | Before | Now |
| --- | --- | --- |
| Master Chef | two abilities given to the commander | two replacements for what enters. The second counts the commanders of its own player among "other creatures", for the player whose creature enters |
| Cloudsteel Kirin | the creature gets two abilities about players | two rules of the Equipment itself, `said_by` the creature, so that "you" is its controller |
| Idris, Soul of the TARDIS | one ability with abilities and size | two, for the same line |
| Spirit of Resilience | a choice among the cards that left, then a copy | one instruction. What was printed on the card counts, wherever it is by then (rulings) |
| Pure Intentions | `ChangeZoneAll` | `ChangeZone` with the same `EventObjects` |

## Part X's second batch and its cards for the last evening

The records are in [open-x-tonight.json](open-x-tonight.json), and nobody else has read them yet. While part X compared the compiled forms with the texts, it found mistakes of its own that no refusal showed:

- Basalt Golem: the creature that blocked wouldn't have been sacrificed, because the ability's controller doesn't control it (CR 701.21a).
- Wizard's Spellbook: with a 20 no card would have been found, because the exile wasn't linked to the artifact inside a die roll (CR 607.2a).
- Triumph of Saint Katherine: "put into your graveyard from the battlefield" never triggered. Zodiac Dragon, Enigma Sphinx, Brood of Cockroaches and Unquenchable Fury had the same fault on `main`.

### Part Q's 57 cards of `round-next` (233cb66a), read by part X

How: from the printed texts I wrote down what I expect before I saw the records, then read the compiled forms and the engine's rules behind each new word. For Sakashima the Impostor and The Aetherspark there was no expectation, only the text. No full second record was written, so this is one reading of the forms and not two records that agree.

- 55 are right as they are.
- **Temporal Extortion** was wrong in that lab: every player is asked, in turn order. Repaired by part Q with a test. I read the repair, not its new form.
- **Voltaic Visionary**: the version of part Q turned the card back when a second exiled card is played in the same turn. The back face doesn't have the ability (CR 712.8e). Part U's rule stays instead.
- **Eunuchs' Intrigues** and **Goblin War Cry**: "can't block" changes no characteristics, so it is also for creatures that come later (CR 611.2c). Both of us had it that way, each on their own.
- **Aid from the Cowl**: a permanent card that isn't put onto the battlefield can go to the bottom too (official ruling).
- A card that gets jump-start, embalm or unearth, leaves the graveyard and comes back in the same turn keeps it. That is wrong by CR 400.7, rare, and marked in the code.
- **32 of its cards that play from phase's records** (Access Maze to Xira, and Providence): 31 are right. **Maralen, Fae Ascendant** could cast cards exiled in an earlier turn; part Q had repaired it after that lab was built. For Bone Mask, Sacred Boon and Scars of the Veteran the lab doesn't print the step that follows prevented damage, so that step was read in the importer.

### Part Q's evening group, records and rules read by part X

Expectations were written first, at 18:08 and 19:08.

- **Spellweaver Helix** would have heard the copy that it casts itself, without end: "casts a card" needs `RepresentedByCard` (CR 112.1a and 112.1b: a copy is a spell without a card). Repaired by part Q.
- **Ertai's Meddling**: the waiting trigger doesn't ask whether the card is still exiled (CR 603.4), so an empty trigger can stay for the rest of the game. No result changes.
- **Niko, Light of Hope**: the Shards copied the card in exile and not the creature as it last was, which differs for a creature that was a copy or had its back face up (official ruling, CR 608.2h). Told to part Q; the copy has to come before the exile.
- The other 22 of that lab (`round-tonight`) are right, form against text: Dutiful Knowledge Seeker, Wan Shi Tong, Olórin's Searing Light, Nefarious Lich, Atalya, Bargaining Table, Phyrexian Splicer, Tetzin, Summoner's Egg, Breathstealer's Crypt, Corpseberry Cultivator, Expose the Culprit, Golgari Brownscale, Sheltering Ancient, Niv-Mizzet, Nahiri, Lost Hours, Case of the Pilfered Proof, Jeweled Amulet, Captain America, Battletide Alchemist, Emissary of Soulfire.
- The last ten, read in `round-last` (e7cbd82a9), are right: Maralen, Kentaro, Land Grant, Spellweaver Helix, Urianger Augurelt, Blood Sun, Takklemaggot, Ice Cauldron, Soul Burn, Ertai's Meddling. So are Niko after its repair, and Binding Negotiation, Cloak and Dagger, Wall of Stolen Identity and Storage Matrix with the rules of parts T, L and P.
- **Wernog, Rider's Chaplain** is right as well, read against the text only: there was no expectation and there are no rulings. Everybody who makes a Clue there has investigated.
- Open, small: cards that **Urianger Augurelt** exiles after his last ability has resolved can't be played in that turn (CR 611.2c). He would have to untap in between.

## Part R: seven of part Q's cards again, after their repair

Read in part Q's lab of 7e84a50a, with their rulings. Colossal Grave-Reaver, Deadly Cover-Up, Myrkul's Edict, Gluntch, Bold Plagiarist, Hordewing Skaab and Fiery Annihilation are right now. Fork in the Road and Jarad's Orders show what they find. Orvar isn't in that lab.

## Part R: the evening of 2026-12-31

Read from text, rulings, compiled form and the rules behind it. For most of these cards I had written down what the form has to say before I opened the record.

| Round | Cards | Result |
| --- | --- | --- |
| Part L, lab of f6c73355 | 60 records | All right. Reyhan (a dying creature triggered it twice) and Tazri (its mana went over the stack) are since their repair. |
| Part T, w9.lab of 27fb366b2 | 41 records | All right. Snowblind with more than two players only since the commit after it. |
| Part M, lab of f20b8ed3 | 8 records, and Sanity Grinding again | All right. |
| Part L, l-lab-e1 | 11 records | All right. Leyline of Combustion (it hurt its own controller when that player was the target) is since its repair. |
| Part X, up-lab-3f661b7e | its first group: five records in other words, and 16 cards that play from phase's record | All right. |
| Parts L, P, T and X, up-lab-3f661b7e | the 50 of their open records that this lab can read | 47 right as written. Triumph of Saint Katherine, Kuroki and Basalt Golem were wrong, see below. |
| Part K, k-lab-joined-97586f42 | Chandra, North Star, Symbiote Spider-Man, Wakanda Forever!, Xira | Right, Xira since her repair. The Black Gate once more in the joined lab. |
| Part X, lab._j3 of 4d855600 | its second group of ten | Nine right, and Mirror-Shield Hoplite wrong, see below. |
| Parts K, L, P and T, part S's joined lab 315266b9 | the 77 open records that it can read and nobody had read, and 22 cards that play from phase's record | 95 settled with those of the lab before. Risky Move and The Black Gate wait for a repair, and Cmdr. Troi for a test. Call for Aid and Uba Mask are refused. |
| Part R, up-lab-3f661b7e | Garth One-Eye | The form says what I wrote. |

The records that the joined lab refused, compiled again after a repair:

| Cards | What was missing |
| --- | --- |
| Aegar, Synthesis Pod, Baba Lysaga, The Borg Queen, Vizier of the Anointed, Mangara's Tome, Opal Titan, Omnath, Moment of Silence | Another word in the record |
| The Tale of Tamiyo, Murderous Spoils, Mirage Phalanx | The flag for a card that phase has misread, or for a part that replaces phase's |
| Valgavoth's Onslaught | Nothing: it plays since part S's repairs of the importer |
| Primeval Spawn, Thran Portal, Leader | The importer skipped rules that name the card itself |
| Hellkite Courser, Pygmy Hippo | A deed that may be declined |
| Chronomantic Escape, Island Sanctuary, The Last Agni Kai, Phyrexian Purge, Jabari's Influence, Henry Wu, The Black Gate | One more word in the importer |
| Wandering Archaic, Rock Hydra, Whispersteel Dagger | A small rule each: cards that a player "looks at" and partly reveals, damage that is prevented only in part, and a permission for the graveyard of the player who was hit |
| Araumi of the Dead Tide | Encore that is given until the turn ends, and a test that pays one card for each opponent |
| Cmdr. Troi | The test about the hidden hand, which part S wrote and which passes |

Vizier of the Anointed shuffled the library also when its controller didn't want to search. Its record says so now.

Still open, and refused: Kotose, Tawnos's Coffin, Unexpected Request, Vazi (Treasure mana that was spent on an ability), Wheel of Sun and Moon, Genesis of the Daleks (the power of what died this turn), Serra's Emissary (a card type that is chosen), Call for Aid, Uba Mask, and 20 older drafts of part L in words that the importer never had: Duplicant, Sokrates, Sunken Palace, Scion of Halaster, Lucy MacLean, Mavinda, Grip of Chaos, Leori, Draugr Necromancer, Falkenrath Gorger, Guile, Concerted Effort, Lwaxana Troi, The Brothers' War, Martyrdom, Cruel Entertainment, C.A.M.P., Long List of the Ents, Nihiloor and Unpredictable Cyclone.

What was wrong, and is repaired:

- **Triumph of Saint Katherine** exiled the top cards also when it had left the graveyard, or when there were fewer than six. Its ruling says that nothing is exiled then.
- **Homura** came back under its owner's control. Whoever returns it gets it (CR 110.2a).
- **Kuroki** asked its own controller about the four cards, and a cast that was declined gave the counters too. Now the opponent is chosen first, and "if they don't" is the other branch.
- **Basalt Golem**: nobody sacrificed the blocker, because the record didn't say that its controller does it.
- **Xira**: her delayed trigger ended with the turn. It has no such limit.
- **Veiled Apparition** and **Opal Guardian** stayed enchantments when they became creatures, so they triggered again with every spell. Their rulings say that they are no enchantments any more (CR 205.1a). Veiled Apparition's record is changed in `accepted.json`, and Opal Guardian's is in `open-R.json` until somebody else has read it. The other 19 cards of this family that play are right.
- **Spark of Creativity**: the damage went to the exiled card. **Rescue from the Underworld** returned the cards in anybody's next upkeep. **Undiscovered Paradise**'s mana went over the stack. **Firesong and Sunspeaker** heard abilities of white cards too, and its ruling says only spells. **Necromancy**'s delayed sacrifice kept nothing, because the Aura was attached first. Their records are repaired.
- **Fyndhorn Druid** never gave its life. Its form was right, but the rule asked about the card in the graveyard as the ability resolved. One of part T's tests showed it, and I had settled the card before I ran that file.
- **Risky Move** gave itself away, and **The Black Gate** forgot the player who was chosen. Both were the importer, and both are settled now.
- **Mirror-Shield Hoplite** (part X, second group) copied the creature and not the backup ability. Part X repairs the importer.

Infinite Reflection copies the creature that it is attached to as the ability resolves, and its ruling says the one that it entered on. That only matters when it moves in between. It is in the list of faults.

## Part R's four, settled with part X

Part X had written its own version of each at 16:29, before it opened part R's.

| Card | Result |
| --- | --- |
| Grist, the Hunger Tide | Both records compile to the same form, line by line. |
| Valki, God of Lies | The same form, after `generic: 0` was added to the price of {X}: without it the importer refuses the record. |
| Hawkeye, Master Marksman; Tranquil Frillback | The records say the same. My own words for "up to three times" are refused, so here only part R's form was read against the text. It was compiled without `most`, because `shape.blood` didn't know that word yet; with it the two still have to be compiled once. |

## Part X's evening cards, read by part R

Part R read the forms in the lab of landing 2 (3f661b7e4) against text and rulings. 28 records are settled: Captain Benjamin Sisko, The Caretaker, Ultron, Artificial Malevolence, Expel the Unworthy, Evelyn, the Covetous, Courageous Resolve, Lamplight Phoenix, Ghastly Conscription, Jeskai Infiltrator, Triumph of Saint Katherine, Clear the Land, Basalt Golem, Faramir, Prince of Ithilien, Boneyard Parley, Dire Flail, Deep Gnome Terramancer, Glimpse of Tomorrow, Clay Golem, Angelic Arbiter, Noctis, Heir Apparent, Wizard's Spellbook, A Killer Among Us, Immard, the Stormcleaver, Kethis, the Hidden Hand, Case of the Uneaten Feast, Koh, the Face Stealer, The Best of Both Worlds, Behemoth of Vault 0.

- **Basalt Golem** was wrong: nobody sacrificed the creature that blocked. The record needed `player: EventTargetController`. Part X had described that repair here before, but the file didn't have it.
- **Triumph of Saint Katherine**: the record is right. The rule exiled the six cards also when the card itself was gone, or when the library had fewer than six (official ruling). Part R repaired it in ae1db24db on `t3/part-r-next`.
- The five settled records in other words (Master Chef, Cloudsteel Kirin, Idris, Spirit of Resilience, Pure Intentions) are right, and so are the 16 cards that play from phase's record with part X's rules.
- The second group, read by part R in the lab of 4d8556002: Karplusan Minotaur, Gideon Jura, Silver Surfer, Haunting Echoes and Guardian Angel with a record, and Quilled Greatwurm, Jötun Grunt, Varchild's War-Riders and Songcrafter Mage from phase's record, are right.
- **Mirror-Shield Hoplite** was wrong, found by part R: it tried to copy the creature and not the ability that targets it. `CopySpell` in a trigger for being targeted means the ability now (CR 702.165a, 707.10).
- **Master Chef** was wrong although its form is right: the number of the second rule asked for "its controller" before the game knew what enters, so it was always 0. Part X's own test showed it, after both of us had read the form (CR 614.12).
- **Call for Aid** stays refused, and it has never played in any lab; the sentence here that said otherwise was wrong. Two things are missing: `ForbidAttack.spared` has no role in `lost_references.blood`, and `CantBeSacrificed` with `bound_actor` for cards that were just taken is read by a rule that doesn't know it ("granting static mode").
- **Hawkeye, Master Marksman** and **Tranquil Frillback** are compiled with the full record now, in the lab of 57d9eee24: up to three payments, and up to that many modes. Both are right.
- **Gideon Jura** says the same in part Q's words since the join (`ForceAttack` for all creatures of `TargetOpponent`), because part Q had written that rule as well. The new form still has to be looked at once.
- Not read yet: Unexpected Request, Valgavoth's Onslaught, Wandering Archaic.

## Part L: 60 records of its next round, read by part R

Part R read the text, the rulings, the compiled forms and the new rules in the lab of f6c73355. 58 were right as they were, and two were changed.

| Cards | Decision | Rule |
| --- | --- | --- |
| Reyhan, Last of the Abzan | Changed as part R asked. My trigger heard the graveyard too, next to the one of phase's record, so a creature that died triggered it twice. Now it names only the command zone. | CR 603.2c |
| Tazri, Stalwart Survivor | Changed as part R asked. The ability that is given is a mana ability, and without saying so it went over the stack. | CR 605.1a |
| Aetherplasm, Doomsday Confluence, Idris, Profaner of the Dead, Spy Kit, Stangg | They were settled before in words that the importer doesn't know, or not all of them. These say the same and compile. | |
| Stangg, Echo Warrior | Right, with a simplification: when he has left before the ability resolves, the Twin gets no copies of what he wore last. It is in the list of faults. | CR 608.2h |
| Channel | Right, with a simplification: life for mana isn't offered in the middle of a payment. It is in the list of faults. | CR 605.3a |
| Unstable Glyphbridge | Right, with a simplification: a planeswalker that was attacked and is gone by now counts for its owner. | CR 506.2 |
| the other 50 | Right as written. | |

## Part L: eleven records of the last evening, read by part R

Read in the lab of 981a4c3c, with the rulings.

| Cards | Decision | Rule |
| --- | --- | --- |
| Leyline of Combustion | Changed as part R asked. The damage went to the player who was targeted, so it hit you when the spell aimed at you. Now it goes to the controller of the spell or ability. | CR 603.2 |
| Phyrexian Devourer | The card file adds up every card that was ever exiled with it. The record counts the card that was paid this time. | CR 602.2b |
| Journey to the Lost City | Right, with a simplification: the die is rolled before the four cards are exiled, so whoever can change the roll doesn't see them first. It is in the list of faults. | CR 706.2 |
| Urabrask, Can't Stay Away, Eater of Virtue, Syrix, Ms. Marvel, Cairn Wanderer, Evercoat Ursine, Peace in Our Time | Right as written. | |

## Part M: eight of the last ten cards of its list

Part R wrote its own versions first (521388e6, second-r-m3.json), and then read the compiled forms with the lab of f20b8ed3. All eight stayed as part M wrote them.

| Card | Decision | Rule |
| --- | --- | --- |
| Invasion of New Phyrexia | Both the same. The last ability of the back also triggers when no creature was tapped, and X is 0 then. | ruling, CR 603.12 |
| The Book of Vile Darkness | Both the same. Vecna has four triggered abilities, one of them the Book's own, because the Book is exiled too. They stand in the token's own text, so they are copied with it. When the Eye or the Hand that was exiled is really another card or a token, Vecna still has the printed abilities. | text, rulings |
| Fblthp, Lost on the Range | Mine. A card with a plot cost of its own can use either cost. | ruling, CR 702.170a |
| Crown of Convergence, Disrupting Shoal, Glorfindel, Pinnacle Starcage, Tetzin | Both the same. | |

Sanity Grinding was read again: its record says a plain mill now, and the importer goes back to the revealed cards.

### Part Q's last ten cards (`round-last`, e7cbd82a9), read by part X

All ten are right, form against text and rulings: Maralen, Kentaro, Land Grant, Spellweaver Helix, Urianger Augurelt, Blood Sun, Takklemaggot, Ice Cauldron, Soul Burn and Ertai's Meddling. Right again after a change: Niko, Binding Negotiation, Cloak and Dagger (Entwined), Wall of Stolen Identity and Storage Matrix.

- **Urianger Augurelt**: a card that he exiles later in the same turn isn't in the permission (CR 611.2c). Rare, marked in the code, number 174 in the list of engine faults.
- **Kuroki**: part T's first record gave the counters also when the opponent drew and nothing was cast from the hand, because a declined cast answers "if they don't". Part R has repaired it, and that record is the accepted one.
- **Wernog, Rider's Chaplain** is right, with the rule as it is since its change: a reading against the text, without an expectation written down before.
