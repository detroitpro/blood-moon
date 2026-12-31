# What part R's cards still need

Part R is the second writer for batches 42 to 45, for the 77 cards of batches 20 to 34 without a second record, and for the few left over in batches 3 to 14. My records are in the files `second-NN.json`.

- **Word missing**: phase's vocabulary and ours can't say it. The record in `second-NN.json` is complete and uses the word given here. It isn't in `accepted.json`.
- **Waits**: the record is accepted with words that exist, and it plays once the importer and the engine know this form.

Mechanisms that several cards need come first.

## Mechanisms for several cards

| Cards | What is missing | Word or form in the record | Rule | Word missing | Waits |
| --- | --- | --- | --- | --- | --- |
| 4 | Another player looks, names or chooses while an effect resolves | `viewer` on `Dig`; `chooser` on `ChooseFromZone` and on `Choose` with a card name. In Forgotten Lore the choice is in a loop: `repeat_while` on a later step and `NotChosenObject` for all choices of the loop | CR 608.2d | Tahngarth's Glare, Flaming Gambit, Forgotten Lore | Vexing Arcanix |
| 4 | A number about the cards that the step before moved or revealed | `PropertyAggregate` over a `TrackedSet` with a `destination` or with `ManaSymbolCount`; `DistinctCardTypes` of a `TrackedSet`; `Discard` of one of the cards just drawn (`InTrackedSet`) | CR 608.2c, 608.2h | - | Reviving Vapors, Phosphorescent Feast, Mount Velus Manticore, Soldevi Sage |
| 3 | A special action: a player pays at any time they have priority, and a delayed trigger is gone, or an effect doesn't apply to them this turn | `end_cost` and `end_payer` on `CreateDelayedTrigger`; `ignore` with a cost, a payer and a duration on a static ability | CR 116.2c, 116.2d | Glass Asp, Nafs Asp, Lost in Thought | - |
| 3 | {X} is worked out from the game as the spell or ability is put on the stack, and nobody chooses it | `announced_x`. Reflecting Mirror reads its target, Spoils of War an opponent chosen then | CR 107.3c, 601.2b | Reflecting Mirror, Spoils of War | Voodoo Doll |
| 3 | Mana of lands or of all sources is replaced until end of turn | `GrantReplacement` with `ProduceMana` and a duration. False Dawn also needs `only: "Colored"` and `SpendManaAsAnyColor.input_type` | CR 106.12b, 614.1a, 611.2c | False Dawn | Deep Water, Harvest Mage |
| 3 | The order of a graveyard: the top card, the top two cards, a random order | `TopmostInGraveyard`; `top` on `ChooseFromZone`; `ReorderGraveyard` | CR 404.2 | Phyrexian Grimoire, Search for Survivors | Guiding Spirit |
| 3 | The other cards of a look or a reveal go somewhere else, or a reveal stops after so many cards | `Dig` with the rest to `Exile` or back on top (`rest_split_top_count`); `most` on `RevealUntil` | CR 701.20a, 608.2c | Thought Dissector | Eye of Yawgmoth, Sealed Fate |
| 3 | Reveal any number of cards from your hand, or choose up to so many cards of a hand | `RevealHand` with `cardinality: "AnyNumber"` as something enters, with `choice_count`, and with `random` and a payment | CR 701.20a, 608.2d | - | Arsenal Thresher, Discordant Dirge, Wand of Ith |
| 2 | The trigger is about who put the permanent onto the battlefield, and not about who controls it. The payment is a -1/-1 counter on one of their creatures | `triggering_player: "Actor"` on `ChangesZone`; `EffectCost` with `PutCounter` on another creature as `unless_pay` | CR 603.2, 118.12a | Tourach's Chant, Thelon's Chant | - |
| 2 | Once for each object of a group, also with a payment by its controller | `for_each_object` with a filter; inside it `ParentTarget` is the object | CR 608.2c, 118.12 | Tidal Flats, Giant Albatross | - |
| 2 | A shield for one creature or land for the next such event this turn, and something else happens instead | `AddTargetReplacement` with `DamageDone` or `Destroy`, `consume_on_apply` and `RemoveAllDamage` | CR 614.1a, 614.5, 701.8 | - | Kill-Suit Cultist, Pyramids |
| 2 | "When it leaves the battlefield this turn" as a delayed trigger about a target, with a sacrifice of the source | `WhenLeavesPlayFiltered` with a slot and `lifetime: "ThisTurn"`. Runesword also needs an exile replacement for all creatures that the target dealt damage to | CR 603.7, 603.10a | Runesword | Acidic Dagger |
| 2 | A trigger when an opponent's spell or ability makes you discard, for any card and for all cards of one event | `EventSourceControlledBy` on `Discarded` and `DiscardedAll` of a player. So far only for the card itself | CR 603.2c, 701.9a | - | Pure Intentions, Spiritual Focus |
| 2 | Search a graveyard, a hand and a library for the cards named like the one just chosen | `SearchLibrary` with `source_zones` and `SameNameAsParentTarget`, after a filtered `RevealHand` and under a condition | CR 201.2, 701.23 | - | Lobotomy, Pick the Brain |
| 2 | A number that is noted or counted as it enters or is cast, and read later | `NotedNumber` from `NoteNumber`; `AdditionalCostPaymentCount` with a repeatable extra cost | CR 607.2, 702.33 | - | Wood Elemental, Taste of Paradise |
| 2 | Compared by colour: with the creature that was sacrificed, with a permanent chosen on resolution | `SharesQuality` `Color` with `CostPaidObject`; `ObjectsShareQuality` between two objects | CR 105.2, 608.2h | - | Mind Extraction, Guard Dogs |
| 2 | Cards from outside the game: shuffled into the library, or instead of a draw | `SearchOutsideGame` to `Library`; `CreateDrawReplacement` with it. The second half of Research needs a repeated offer to opponents | CR 400.11, 614.1a | - | Research, Ring of Ma'rûf |
| 2 | What a prevention does next depends on the source of the damage | `PostReplacementDamageSourceMatchesFilter` after `PreventDamage`, and you and your creatures as recipients (`ControllerAndControlledPermanents`). Samite Ministration has a trigger instead: `prevented_this_way`. Phase's Honorable Passage waits for the same | CR 615.5, 603.7 | Samite Ministration | Shadowbane |

## Mechanisms for one card

| Cards | What is missing | Word or form in the record | Rule | Word missing | Waits |
| --- | --- | --- | --- | --- | --- |
| 1 | A cost that taps the enchanted creature | `EffectCost` with `SetTapState` on `EnchantedBy`, and `SourceUntappedAttachedTo`. Phase's own Earthlore and Tourach's Gate wait for it too | CR 602.2b, 118.3 | - | Veteran's Voice |
| 1 | Every landwalk and protection ability of other cards | `AddKeywordKindFrom` with a kind and a source, also for Cairn Wanderer in part L's list | CR 702.14, 702.16 | Death-Mask Duplicant | - |
| 1 | Landwalk of a land type that is chosen, also snow | `Landwalk` with `chosen_land_type` and `snow`. Phase's Traveler's Cloak and Camato Scout need the first half | CR 702.14a | Barbarian Guides | - |
| 1 | An extra cost that is a sacrifice, as many as the black mana symbols in the cost, also for abilities | `ImposeAdditionalCost` with a counted `Sacrifice`; `action: "Activate"` and `ManaSymbolsInActivationCost` | CR 118.8, 601.2f, 602.2b | Drought | - |
| 1 | Can't phase out | static mode `CantPhaseOut` until your next upkeep | CR 702.26b | Ertai's Familiar | - |
| 1 | A colour chosen before the game for a commander | event `GameBegins` and condition `IsYourCommander`. Faceless One and Clara Oswald too | CR 103.2, 105.2, 903.4 | The Prismatic Piper | - |
| 1 | Whether a sacrifice happens while a spell with emerge is being cast | trigger condition `WhileCastingSpell` with a filter | CR 601.2g, 702.119 | Foul Emissary | - |
| 1 | Until the end of your next upkeep | duration `UntilEndOfNextStepOf` | CR 611.2a | Halfdane | - |
| 1 | One of the spells cast this turn is chosen, and its damage is counted | `ChooseSpellCastThisTurn` | CR 608.2d, 608.2h | Backdraft | - |
| 1 | Something has to be exiled as it enters, or it goes to the graveyard, with a choice of counters for each | replacement mode `MustCost` | CR 614.1c, 614.12a | Frankenstein's Monster | - |
| 1 | Counter an ability by its source, and destroy that source | `source_filter` on `StackAbility`, `source_rider` on `Counter`. Phase's Green Slime waits for it, and see the last table | CR 113.7a, 701.6a | Ouphe Vandals | - |
| 1 | The mana cost of another object as a cost, and only one player may activate | mana cost `ManaCostOf`, activator `EnchantedCreatureController` | CR 118.9, 602.2 | Merseine | - |
| 1 | The card that was returned is revealed in the hand and can't be played for a while | static modes `RevealedInHand` and `CantBePlayed` | CR 400.7j, 611.2a | Firestorm Phoenix | - |
| 1 | Combat damage divided among the defending player and their creatures | static mode `MayDivideCombatDamage` | CR 510.1c | Butcher Orgg | - |
| 1 | A trigger for the rest of the game, about the lands that this card put counters on | `expiry: "RestOfGame"` and property `CounterPutBySource` | CR 603.7, 603.10a | Cyclopean Tomb | - |
| 1 | The last card drawn this turn as a discard cost | property `LastCardDrawnThisTurn` | CR 118.3, 121.1 | Jandor's Ring | - |
| 1 | Mana for cumulative upkeep only, and a choice between two amounts | restriction `CumulativeUpkeepOnly` | CR 106.6, 605.1a | Adarkar Unicorn | - |
| 1 | Whether a permanent was sacrificed | trigger condition `ZoneChangeCausedBySacrifice` | CR 603.4, 701.21a | Urza's Miter | - |
| 1 | Names first printed in one old set | property `OriginallyPrintedIn` | CR 206.3a, 206.3b | City in a Bottle | - |
| 1 | Can be the target for one player in spite of shroud | static mode `IgnoreShroudFor` | CR 609.4, 702.18a | Autumn Willow | - |
| 1 | Counters on a permanent that was cast from the graveyard with its own permission | `enters_with_counters` on `GraveyardCastPermission` | CR 118.9, 614.1c | Worldheart Phoenix | - |
| 1 | A player doesn't pay a cumulative upkeep | trigger mode `CumulativeUpkeepUnpaid`. The damage to the target and to the creatures is one event | CR 702.24a, 603.10a | Heart of Bogardan | - |
| 1 | A step is skipped by choice, and something happens instead | replacement event `BeginPhase` with a `phase` | CR 614.10 | Fasting | - |
| 1 | Remove two cards from a graveyard as a payment | `MoveCardPayment` with `count: 2`, and `MustAssignUnblocked` that is chosen on resolution | CR 118.12 | - | Gurzigost |
| 1 | Whoever activates an ability of a source with the chosen name | `AbilityActivated` with `valid_card` `HasChosenName` | CR 201.2, 603.2 | - | Kai Winn, Faithless Leader |
| 1 | Sacrificed when you lose control of the source | `WhenNextEvent` with `ChangesController` about the source, and the cards of the step before as what is sacrificed | CR 603.7c | - | Krovikan Vampire |
| 1 | The process repeats while two of the exiled cards have the same name | `repeat_until` with `ObjectCountBySharedQuality` `Name` in a trigger. Phase's Grindstone has the same form with `Color` | CR 608.2c, 201.2 | - | Scalpelexis |
| 1 | The chosen colour is the most common one of the chosen player | condition `ChosenColorIs`, in a static ability and in a `StateCondition` | CR 603.8, 105.2 | - | Call to Arms |
| 1 | A colour word is replaced, and the enchantment gains cumulative upkeep | `WithoutKeywordKind` `CumulativeUpkeep`, `SubstituteTextWord`, `AddKeyword` | CR 612.2, 702.24 | - | Balduvian Shaman |

## Cards that play already, but wrongly

I met these while looking for examples. Phase's own record counts as readable, so the engine plays it, but a part of the sentence is missing. None of them has a record of ours.

| Card | What phase's record leaves out | Rule |
| --- | --- | --- |
| Rust, Brown Ouphe, Ayesha Tanaka | Only abilities from an artifact source. They counter every activated ability now | CR 115.1, 113.7a |
| Brine Hag | Only creatures that dealt damage to it this turn. Every creature becomes 0/2 now | CR 608.2h |
| Mind Warp | X cards. The player discards only one now | CR 107.3a |
| Extortion | Up to two cards. It is exactly one now | CR 608.2d |
| Dragonlord Kolaghan | Only a spell with the same name as a card in that player's graveyard. Every creature and planeswalker spell costs 10 life now | CR 603.2, 201.2 |
