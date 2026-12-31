# What part R's cards still need

Part R is the second writer for batches 42 to 45, for the 77 cards of batches 20 to 34 without a second record, and for the few left over in batches 3 to 14. My records are in the files `second-NN.json`.

- **Word missing**: phase's vocabulary and ours can't say it. The record in `second-NN.json` is complete and uses the word given here. It isn't in `accepted.json`.
- **Waits**: the record is accepted with words that exist, and it plays once the importer and the engine know this form.

Mechanisms that several cards need come first.

## Mechanisms for several cards

| Cards | What is missing | Word or form in the record | Rule | Word missing | Waits |
| --- | --- | --- | --- | --- | --- |
| 9 | Playing for ante: an ante zone, and cards that change their owner for good. Banned in every format | `AnteTop`, `Ante`, `RemovedFromDeckUnlessAnte`, `BecomeOwner`, `ExchangeOwnership`, `ExchangeCards` | CR 407 | Amulet of Quoz, Bronze Tablet, Contract from Below, Darkpact, Demonic Attorney, Jeweled Bird, Rebirth, Tempest Efreet, Timmerian Fiends | - |
| 4 | A special action: a player pays at any time they have priority, and a delayed trigger is gone, or an effect doesn't apply to them this turn | `end_cost` and `end_payer` on `CreateDelayedTrigger`; `ignore` with a cost, a payer and a duration on a static ability | CR 116.2c, 116.2d | Glass Asp, Nafs Asp, Lost in Thought, Quenchable Fire | - |
| 4 | Another player looks, names or chooses while an effect resolves | `viewer` on `Dig`; `chooser` on `ChooseFromZone` and on `Choose` with a card name. In Forgotten Lore the choice is in a loop: `repeat_while` on a later step and `NotChosenObject` for all choices of the loop | CR 608.2d | Tahngarth's Glare, Flaming Gambit, Forgotten Lore | Vexing Arcanix |
| 4 | A number about the cards that the step before moved or revealed | `PropertyAggregate` over a `TrackedSet` with a `destination` or with `ManaSymbolCount`; `DistinctCardTypes` of a `TrackedSet`; `Discard` of one of the cards just drawn (`InTrackedSet`) | CR 608.2c, 608.2h | - | Reviving Vapors, Phosphorescent Feast, Mount Velus Manticore, Soldevi Sage |
| 4 | Reveal any number of cards from your hand, or choose up to so many cards of a hand | `RevealHand` with `cardinality: "AnyNumber"` as something enters, with `choice_count`, and with `random` and a payment | CR 701.20a, 608.2d | - | Arsenal Thresher, Discordant Dirge, Wand of Ith, Reap Intellect |
| 3 | {X} is worked out from the game as the spell or ability is put on the stack, and nobody chooses it | `announced_x`. Reflecting Mirror reads its target, Spoils of War an opponent chosen then | CR 107.3c, 601.2b | Reflecting Mirror, Spoils of War | Voodoo Doll |
| 3 | Once for each object of a group, also with a payment by its controller | `for_each_object` with a filter; inside it `ParentTarget` is the object. Glyph of Reincarnation also needs who controlled the creature when it was last blocked. Giant Albatross needs `DealtDamageToSourceThisTurn` | CR 608.2c, 118.12 | Tidal Flats, Giant Albatross, Glyph of Reincarnation | - |
| 3 | Mana of lands or of all sources is replaced until end of turn | `GrantReplacement` with `ProduceMana` and a duration. False Dawn also needs `only: "Colored"` and `SpendManaAsAnyColor.input_type` | CR 106.12b, 614.1a, 611.2c | False Dawn | Deep Water, Harvest Mage |
| 3 | The order of a graveyard: the top card, the top two cards, a random order | `TopmostInGraveyard`; `top` on `ChooseFromZone`; `ReorderGraveyard` | CR 404.2 | Phyrexian Grimoire, Search for Survivors | Guiding Spirit |
| 3 | The other cards of a look or a reveal go somewhere else, or a reveal stops after so many cards | `Dig` with the rest to `Exile` or back on top (`rest_split_top_count`); `most` on `RevealUntil` | CR 701.20a, 608.2c | Thought Dissector | Eye of Yawgmoth, Sealed Fate |
| 3 | Compared by colour or name: with the creature that was sacrificed, with a permanent chosen on resolution, with another card in the same hand | `SharesQuality` `Color` with `CostPaidObject`; `ObjectsShareQuality` between two objects; `Name` with a filter for the same hand | CR 105.2, 608.2h | - | Mind Extraction, Guard Dogs, Hint of Insanity |
| 3 | Landwalk for snow lands of one type, or of a land type that is chosen | `Landwalk` with `Snow Swamp` or `Snow Forest`; `Landwalk` with `chosen_land_type` and `snow`. Phase's Traveler's Cloak and Camato Scout need the chosen type | CR 702.14a, 702.14c | Barbarian Guides, Legions of Lim-Dûl, Rime Dryad | - |
| 2 | The trigger is about who put the permanent onto the battlefield, and not about who controls it. The payment is a -1/-1 counter on one of their creatures | `triggering_player: "Actor"` on `ChangesZone`; `EffectCost` with `PutCounter` on another creature as `unless_pay` | CR 603.2, 118.12a | Tourach's Chant, Thelon's Chant | - |
| 2 | A shield for one creature or land for the next such event this turn, and something else happens instead | `AddTargetReplacement` with `DamageDone` or `Destroy`, `consume_on_apply` and `RemoveAllDamage` | CR 614.1a, 614.5, 701.8 | - | Kill-Suit Cultist, Pyramids |
| 2 | "When it leaves the battlefield this turn" as a delayed trigger about a target, with a sacrifice of the source | `WhenLeavesPlayFiltered` with a slot and `lifetime: "ThisTurn"`. Runesword also needs an exile replacement for all creatures that the target dealt damage to | CR 603.7, 603.10a | Runesword | Acidic Dagger |
| 2 | A trigger when an opponent's spell or ability makes you discard, for any card and for all cards of one event | `EventSourceControlledBy` on `Discarded` and `DiscardedAll` of a player. So far only for the card itself | CR 603.2c, 701.9a | - | Pure Intentions, Spiritual Focus |
| 2 | Search a graveyard, a hand and a library for the cards named like the one just chosen | `SearchLibrary` with `source_zones` and `SameNameAsParentTarget`, after a filtered `RevealHand` and under a condition | CR 201.2, 701.23 | - | Lobotomy, Pick the Brain |
| 2 | A number that is noted or counted as it enters or is cast, and read later | `NotedNumber` from `NoteNumber`; `AdditionalCostPaymentCount` with a repeatable extra cost | CR 607.2, 702.33 | - | Wood Elemental, Taste of Paradise |
| 2 | A cost that taps the enchanted creature | `EffectCost` with `SetTapState` on `EnchantedBy`, and `SourceUntappedAttachedTo`. Phase's own Earthlore and Tourach's Gate wait for it too | CR 602.2b, 118.3 | - | Veteran's Voice, Krovikan Plague |
| 2 | Cards from outside the game: shuffled into the library, or instead of a draw | `SearchOutsideGame` to `Library`; `CreateDrawReplacement` with it. The second half of Research needs a repeated offer to opponents | CR 400.11, 614.1a | - | Research, Ring of Ma'rûf |
| 2 | What a prevention does next depends on the source of the damage | `PostReplacementDamageSourceMatchesFilter` after `PreventDamage`, and you and your creatures as recipients (`ControllerAndControlledPermanents`). Samite Ministration has a trigger instead: `prevented_this_way`. Phase's Honorable Passage waits for the same | CR 615.5, 603.7 | Samite Ministration | Shadowbane |
| 2 | An extra cost that is a sacrifice, for spells and for activated abilities. For Drought as many as the black mana symbols in the cost | `ImposeAdditionalCost` with a counted `Sacrifice`; `action: "Activate"` and `ManaSymbolsInActivationCost` | CR 118.8, 601.2f, 602.2b | Drought, Brutal Suppression | - |
| 2 | Names first printed in one old set | property `OriginallyPrintedIn` with a list of names behind it | CR 206.3a, 206.3b | City in a Bottle, Golgothian Sylex | - |
| 2 | A cumulative upkeep is paid, or isn't paid | trigger modes `CumulativeUpkeepPaid` with `ManaSpentOnPayment` by colour, and `CumulativeUpkeepUnpaid`. For Heart of Bogardan the damage to the target and to the creatures is one event | CR 702.24a, 603.10a | Heart of Bogardan, Balduvian Fallen | - |
| 2 | Moving cards as a payment: two from a graveyard, one from a hand to the top of a library by the player who would discard | `MoveCardPayment` with `count: 2`, or `from: "Hand"`, `position: "Top"` and the target as `chooser` | CR 118.12 | - | Gurzigost, Tainted Specter |
| 2 | A permanent that attacked during its controller's last turn | property `AttackedDuringControllersLastTurn`. Phase's Giant Turtle needs it too | CR 502.3, 508.1k | Goblin Rock Sled, Tangle Kelp | - |
| 2 | Blocked or was blocked: this turn by a creature of a kind, or since your last upkeep | conditions `SourceInBlockThisTurn` with a filter on the other creature as it was then, and `SourceInBlockSince` | CR 509.1g, 509.1h, 608.2h | Sea Troll, Wiitigo | - |
| 2 | Can't be the target of some sources only: white ones, or spells but not abilities | `by` on `CantBeTargeted`. Phase's Rebel Informer needs it too. Raiding Party also needs a counted number of choices for each player, and one step after all of them | CR 115.4, 702.16b | Raiding Party, Lurker | - |
| 2 | Look at a target face-down creature | effect `LookAtFaceDown`, only for the player who controls the ability | CR 708.5, 701.20e | Aven Soulgazer, Smoke Teller | - |
| 2 | A physical flip of the card. Banned in every format | `FlipOntoBattlefield`, `TouchedByFlip`, `FlipTurnedOver` | CR 100.1 | Chaos Orb, Falling Star | - |
| 2 | What an attachment was attached to, after it was destroyed or sacrificed | `PreviousAttachmentHost`. So far only after `UnattachAll` with `remember_host` | CR 608.2h, 303.4 | - | Unforge, Cocoon |
| 2 | Control goes to the player who controls more of something than each other player | `GiveControl` with a `PlayerMatching` recipient, under `AnyPlayerMatches` with a strict `ControlsMost` | CR 603.4, 608.2h | - | Wild Mammoth, Thoughtbound Primoc |

## Mechanisms for one card

| Cards | What is missing | Word or form in the record | Rule | Word missing | Waits |
| --- | --- | --- | --- | --- | --- |
| 1 | Every landwalk and protection ability of other cards | `AddKeywordKindFrom` with a kind and a source, also for Cairn Wanderer in part L's list | CR 702.14, 702.16 | Death-Mask Duplicant | - |
| 1 | Can't phase out | static mode `CantPhaseOut` until your next upkeep | CR 702.26b | Ertai's Familiar | - |
| 1 | A colour chosen before the game for a commander | event `GameBegins` and condition `IsYourCommander`. Faceless One and Clara Oswald too | CR 103.2, 105.2, 903.4 | The Prismatic Piper | - |
| 1 | Whether a sacrifice happens while a spell with emerge is being cast | trigger condition `WhileCastingSpell` with a filter | CR 601.2g, 702.119 | Foul Emissary | - |
| 1 | Until the end of your next upkeep | duration `UntilEndOfNextStepOf` | CR 611.2a | Halfdane | - |
| 1 | One of the spells cast this turn is chosen, and its damage is counted | `ChooseSpellCastThisTurn` | CR 608.2d, 608.2h | Backdraft | - |
| 1 | Something has to be exiled as it enters, or it goes to the graveyard, with a choice of counters for each | replacement mode `MustCost` | CR 614.1c, 614.12a | Frankenstein's Monster | - |
| 1 | Counter an ability by its source, and destroy that source | `source_filter` on `StackAbility`, `source_rider` on `Counter`. Phase's Green Slime waits for it | CR 113.7a, 701.6a | Ouphe Vandals | - |
| 1 | The mana cost of another object as a cost, and only one player may activate | mana cost `ManaCostOf`, activator `EnchantedCreatureController` | CR 118.9, 602.2 | Merseine | - |
| 1 | The card that was returned is revealed in the hand and can't be played for a while | static modes `RevealedInHand` and `CantBePlayed` | CR 400.7j, 611.2a | Firestorm Phoenix | - |
| 1 | Combat damage divided among the defending player and their creatures | static mode `MayDivideCombatDamage` | CR 510.1c | Butcher Orgg | - |
| 1 | A trigger for the rest of the game, about the lands that this card put counters on | `expiry: "RestOfGame"` and property `CounterPutBySource` | CR 603.7, 603.10a | Cyclopean Tomb | - |
| 1 | The last card drawn this turn as a discard cost | property `LastCardDrawnThisTurn` | CR 118.3, 121.1 | Jandor's Ring | - |
| 1 | Mana for cumulative upkeep only, and a choice between two amounts | restriction `CumulativeUpkeepOnly` | CR 106.6, 605.1a | Adarkar Unicorn | - |
| 1 | Whether a permanent was sacrificed | trigger condition `ZoneChangeCausedBySacrifice` | CR 603.4, 701.21a | Urza's Miter | - |
| 1 | Can be the target for one player in spite of shroud | static mode `IgnoreShroudFor` | CR 609.4, 702.18a | Autumn Willow | - |
| 1 | Counters on a permanent that was cast from the graveyard with its own permission | `enters_with_counters` on `GraveyardCastPermission` | CR 118.9, 614.1c | Worldheart Phoenix | - |
| 1 | A step is skipped by choice, and something happens instead | replacement event `BeginPhase` with a `phase` | CR 614.10 | Fasting | - |
| 1 | Whoever activates an ability of a source with the chosen name | `AbilityActivated` with `valid_card` `HasChosenName` | CR 201.2, 603.2 | - | Kai Winn, Faithless Leader |
| 1 | Sacrificed when you lose control of the source | `WhenNextEvent` with `ChangesController` about the source, and the cards of the step before as what is sacrificed | CR 603.7c | - | Krovikan Vampire |
| 1 | The process repeats while two of the exiled cards have the same name | `repeat_until` with `ObjectCountBySharedQuality` `Name` in a trigger. Phase's Grindstone has the same form with `Color` | CR 608.2c, 201.2 | - | Scalpelexis |
| 1 | The chosen colour is the most common one of the chosen player | condition `ChosenColorIs`, in a static ability and in a `StateCondition` | CR 603.8, 105.2 | - | Call to Arms |
| 1 | A colour word is replaced, and the enchantment gains cumulative upkeep | `WithoutKeywordKind` `CumulativeUpkeep`, `SubstituteTextWord`, `AddKeyword` | CR 612.2, 702.24 | - | Balduvian Shaman |
| 1 | What the new target has to be when a target is changed | `new_target` on `ChangeTargets`. Reflecting Mirror needs it too | CR 115.7a | Silver Wyvern | - |
| 1 | Combat damage of an unblocked creature goes to one creature of the defending player | static mode `MayAssignUnblockedDamageToCreature`. Close to Butcher Orgg | CR 510.1b, 510.1c | Cunning Giant | - |
| 1 | The creature that the target is paired with | property `PairedWith` | CR 702.95 | Joint Assault | - |
| 1 | Only one colour of the mana of one land is replaced, for as long as the land exists | `only` on `ReplaceWith`, and `GrantReplacement` with the duration `Permanent`. Close to False Dawn | CR 106.12b, 611.2a | Quarum Trench Gnomes | - |
| 1 | The owner of the source activates, and damage goes to that owner | `SourceOwner` for `activator_filter` and `redirect_to` | CR 108.3, 602.2, 614.9 | Personal Incarnation | - |
| 1 | The cards that were spliced onto a countered spell | `CardsSplicedOnto` | CR 702.47, 608.2h | Minamo's Meddling | - |
| 1 | When it regenerates this way | trigger mode `Regenerated`. Debt of Loyalty in part L's list needs it too | CR 603.7, 701.19 | Matopi Golem | - |
| 1 | Sources count as colourless when they deal damage | static mode `ColorlessSourceOfDamage` | CR 609.7, 702.16e | Ghostly Flame | - |
| 1 | Who controlled the last spell that dealt damage to you | player `ControllerOfLastDamageSource` | CR 608.2h | Suffocation | - |
| 1 | Which spell or ability makes a source deal the damage | `caused_by` on a damage replacement | CR 609.7, 615.1 | Silhouette | - |
| 1 | One spell of your choice this turn is paid with mana as though of any type | `GrantSpellAbility` with `SpendManaAsThough`, for the mana cost only. It doesn't have to be the next spell | CR 118.14, 609.4b | North Star | - |
| 1 | Flash under a condition for a card without any other ability | `casting_options` in `fields`. The importer knows the option, but the form of a record wants at least one part. See the note below | CR 601.3b | Hungering Yeti | - |
| 1 | Morph costs cost more | `keyword` on `ReduceActionCost`, for every player | CR 118.7, 702.37 | Exiled Doomsayer | - |
| 1 | Lethal damage only counts from a single source | static mode `LethalDamageOnlyFromSingleSource`. Damage with deathtouch still destroys it (CR 704.5h) | CR 704.5g | Ogre Enforcer | - |
| 1 | A payment with a gain, at any time a mana ability could be activated | effect `GrantPlayerAction` | CR 116.2, 605.3a | Channel | - |
| 1 | Another player decides whether everything is repeated | `repeat_until` with `PlayerChoice` | CR 608.2c | Trade Secrets | - |
| 1 | A subgame. Decided: these stay out | `PlaySubgame` | CR 729 | Shahrazad | - |
| 1 | Compared with the creature that is enchanted, for what it can block | `BlockRestriction` with `Toughness` of the `Recipient` | CR 509.1b | - | Ironclaw Curse |
| 1 | A size from what was sacrificed as it entered | `PropertyAggregate` over a `TrackedSet` in an entry replacement, for power and for toughness | CR 614.1c, 614.12a | - | Dracoplasm |
| 1 | Damage this turn by other sources with a name | `DamageDealtThisTurn` with a filter for the source, after both are gone | CR 608.2h | - | Blazing Effigy |
| 1 | A delayed trigger for the rest of combat about blocks, unless it is paid for | `WheneverEvent` with `BlocksOrBecomesBlocked` and `EndOfCombat`. The other creature is `EventTarget` | CR 603.7 | - | Goblin Flotilla |
| 1 | Opponents who cast a spell with the name of the card just found | `player_scope` with `SpellsCast` and `SameNameAsParentTarget` after a search | CR 608.2h | - | Grim Reminder |
| 1 | Whether the target already has a keyword with a number | `WithoutKeywordKind` `Rampage` | CR 702.23 | - | Rapid Fire |
| 1 | Exile the top card of the library as a cost, and look at which card it was | `Exile` from `Library` in a cost, and `CostPaidObjectMatchesFilter`. Phase's Royal Herbalist and Thought Lash have the same cost | CR 118.3, 608.2h | - | Storm Elemental |
| 1 | Several cards from the hand of a target player go on top of the library | `PutAtLibraryPosition` with a `count` of 3 and that player choosing the cards and the order | CR 401.4, 608.2d | - | Stunted Growth |
| 1 | A static ability that works on the stack and gives others an ability about that spell | `active_zones: ["Stack"]`, and `GrantingObject` as a source of damage | CR 113.6, 113.7 | - | Torrent of Lava |
| 1 | A creature gains a static ability about other creatures | `GrantStaticAbility` with `CantBeRegenerated` for creatures it dealt damage to. Close to Runesword | CR 113.3d, 608.2h | - | Bone Shaman |
| 1 | One land of each basic land type is chosen, and a land can be chosen twice | `ChooseOneForEachValue` with `BasicLandType` | CR 305.6, 608.2d | - | Sundering Titan |
| 1 | Skip your turn instead of beginning it, by choice | `BeginTurn` with `valid_player: "You"`, `Optional` and a condition about the source | CR 614.10 | - | Time Vault |

## Played wrongly, no mark

Cards whose own record in phase's data misses a part, that the engine plays, and that don't carry `confirmed_misparse`. Cards with the mark are on the lists of parts T to W.

None so far.

## Notes for the importer

- `CastWithFlash` with `SelfRef` is accepted by the importer, but the permission then only works while the permanent is on the battlefield, so the card can never use it. No accepted record has this form. It would be safer if the importer refused it.
- I read the compiled form of every record of batches 42 to 45 that plays already.
