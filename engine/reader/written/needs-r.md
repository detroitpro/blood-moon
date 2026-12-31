# What part R's cards still need

Part R is the second writer for batches 42 to 45, for the 77 cards of batches 20 to 34 without a second record, for the 39 left over in batches 3 to 14, and for 53 cards of part S. My records are in the files `second-NN.json`.

- **Word missing**: phase's vocabulary and ours can't say it. The record in `second-NN.json` is complete and uses the word given here. It isn't in `accepted.json`.
- **Waits**: the record is accepted with words that exist, and it plays once the importer and the engine know this form.

Mechanisms that several cards need come first.

## Mechanisms for several cards

| Cards | What is missing | Word or form in the record | Rule | Word missing | Waits |
| --- | --- | --- | --- | --- | --- |
| 17 | What a player noted while they drafted cards of this name: the highest number, names, colors, a player, a right guess, cards that were removed or exiled. Without a draft a number is 0 and the rest is empty | part S's word `DraftNote` with a `note` and a `card` is the clearest one, and I take it over. A constant is enough until drafts exist. The reader refuses 14 of these cards because of the word "draft" in their text | CR 905.2b, 607.2e | Aether Searcher, Animus of Predation, Arcane Savant, Caller of the Untamed, Cogwork Grinder, Cogwork Spy, Cogwork Tracker, Custodi Peacekeeper, Garbage Fire, Lore Seeker, Lurking Automaton, Noble Banneret, Paliano, the High City, Pyretic Hunter, Regicide, Spire Phantasm, Volatile Chimera | - |
| 4 | A special action: a player pays at any time they have priority, and a delayed trigger is gone, or an effect doesn't apply to them this turn | `end_cost` and `end_payer` on `CreateDelayedTrigger`; `ignore` with a cost, a payer and a duration on a static ability | CR 116.2c, 116.2d | Glass Asp, Nafs Asp, Lost in Thought, Quenchable Fire | - |
| 4 | Mana of lands or of all sources is replaced until end of turn | `GrantReplacement` with `ProduceMana` and a duration. False Dawn also needs `only: "Colored"` and `SpendManaAsAnyColor.input_type`; Hall of Gemstone needs `only` with `ChosenColor` | CR 106.12b, 614.1a, 611.2c | False Dawn, Hall of Gemstone | Deep Water, Harvest Mage |
| 4 | Another player looks, names or chooses while an effect resolves | `viewer` on `Dig`; `chooser` on `ChooseFromZone` and on `Choose` with a card name. In Forgotten Lore the choice is in a loop: `repeat_while` on a later step and `NotChosenObject` for all choices of the loop | CR 608.2d | Tahngarth's Glare, Flaming Gambit, Forgotten Lore | Vexing Arcanix |
| 4 | A number about the cards that the step before moved or revealed | `PropertyAggregate` over a `TrackedSet` with a `destination` or with `ManaSymbolCount`; `DistinctCardTypes` of a `TrackedSet`; `Discard` of one of the cards just drawn (`InTrackedSet`) | CR 608.2c, 608.2h | - | Reviving Vapors, Phosphorescent Feast, Mount Velus Manticore, Soldevi Sage |
| 4 | Reveal any number of cards from your hand, or choose up to so many cards of a hand | `RevealHand` with `cardinality: "AnyNumber"` as something enters, with `choice_count`, and with `random` and a payment | CR 701.20a, 608.2d | - | Arsenal Thresher, Discordant Dirge, Wand of Ith, Reap Intellect |
| 4 | Copies of cards in exile that are cast: a linked group, the other one of two, a card that offers it itself, one from a graveyard | `CastCopyOfCard` with `count: "any"` and a `caster`; `OtherLinkedCard`; an activated ability on a card in exile; for Saruman a reflexive trigger that compares with the spell | CR 707.12, 608.2g, 607.2 | Eye of the Storm, Spellweaver Helix, Q, Stacking the Deck | Saruman of Many Colors |
| 4 | Piles: a face-down and a face-up one, from the top of the library or from a look at it, or three piles and chance | `ExilePiles`; `SeparateIntoPiles` with `pile_zone`, `pile_count`, `starting_with` and `selection`; `Cloak` with `shuffled` and `enter_tapped`; `PileAndGuessEffectsThisTurn` | CR 700.3, 701.58, 101.4 | Abstract Performance, Become Anonymous, The Celestial Toymaker, Whims of the Fates | - |
| 4 | A permanent or a token has, or loses, "prevent all damage that would be dealt to it" | `GrantReplacement` as a modification. For the two cats a word that takes it away: `RemoveReplacement` | CR 113.10, 613.1f, 614.1a | Glittering Lion, Glittering Lynx | Caduceus, Staff of Hermes, The Girl in the Fireplace |
| 3 | {X} is worked out from the game as the spell or ability is put on the stack, and nobody chooses it | `announced_x`. Reflecting Mirror reads its target, Spoils of War an opponent chosen then | CR 107.3c, 601.2b | Reflecting Mirror, Spoils of War | Voodoo Doll |
| 3 | Once for each object of a group, also with a payment by its controller | `for_each_object` with a filter; inside it `ParentTarget` is the object. Glyph of Reincarnation also needs who controlled the creature when it was last blocked. Giant Albatross needs `DealtDamageToSourceThisTurn` | CR 608.2c, 118.12 | Tidal Flats, Giant Albatross, Glyph of Reincarnation | - |
| 3 | The order of a graveyard: the top card, the top two cards, a random order | `TopmostInGraveyard`; `top` on `ChooseFromZone`; `ReorderGraveyard` | CR 404.2 | Phyrexian Grimoire, Search for Survivors | Guiding Spirit |
| 3 | The other cards of a look or a reveal go somewhere else, or a reveal stops after so many cards | `Dig` with the rest to `Exile` or back on top (`rest_split_top_count`); `most` on `RevealUntil` | CR 701.20a, 608.2c | Thought Dissector | Eye of Yawgmoth, Sealed Fate |
| 3 | Compared by colour or name: with the creature that was sacrificed, with a permanent chosen on resolution, with another card in the same hand | `SharesQuality` `Color` with `CostPaidObject`; `ObjectsShareQuality` between two objects; `Name` with a filter for the same hand | CR 105.2, 608.2h | - | Mind Extraction, Guard Dogs, Hint of Insanity |
| 3 | What a prevention does next depends on the source of the damage | `PostReplacementDamageSourceMatchesFilter` after `PreventDamage`, and you and your creatures as recipients (`ControllerAndControlledPermanents`). Samite Ministration has a trigger instead: `prevented_this_way`. Phase's Honorable Passage waits for the same | CR 615.5, 603.7 | Samite Ministration, Judgment of Alexander | Shadowbane |
| 3 | Landwalk for snow lands of one type, or of a land type that is chosen | `Landwalk` with `Snow Swamp` or `Snow Forest`; `Landwalk` with `chosen_land_type` and `snow`. Phase's Traveler's Cloak and Camato Scout need the chosen type | CR 702.14a, 702.14c | Barbarian Guides, Legions of Lim-Dûl, Rime Dryad | - |
| 3 | A cumulative upkeep is paid, or isn't paid | trigger modes `CumulativeUpkeepPaid` with `ManaSpentOnPayment` by colour, and `CumulativeUpkeepUnpaid`. For Heart of Bogardan the damage to the target and to the creatures is one event | CR 702.24a, 603.10a | Heart of Bogardan, Balduvian Fallen, Thought Lash | - |
| 3 | Blocked or was blocked: this turn by a creature of a kind, or since your last upkeep | conditions `SourceInBlockThisTurn` with a filter on the other creature as it was then, and `SourceInBlockSince`. For Fyndhorn Druid `role: "Attacker"`: it became blocked, and not that it blocked, asked as it last was | CR 509.1g, 509.1h, 608.2h | Sea Troll, Wiitigo, Fyndhorn Druid | - |
| 3 | The cards that a search found go several ways, also by an opponent's choice | `RemainingTracked` for the rest; `SearchZones` with `selection_constraint`, `OutsideGame` and `all_or_none`; `ChooseFromZone` by an opponent among `Tracked` cards; `enters_under` a chosen player | CR 701.23, 608.2c, 608.2d | Verdant Mastery, Ecological Appreciation, Turtles Forever | - |
| 3 | Craft with described materials, and what happens with them later | `shared_quality` and `each` on `ExileMaterials`; property `UsedToCraft`; `CopyChosen` for an equipped creature; `options_shared_by` for a card type | CR 702.167a, 702.167c | Eye of Ojer Taq, Throne of the Grim Captain, Paleontologist's Pick-Axe | - |
| 3 | Secret choices that are revealed together, and a secret choice of a player | `RevealChosenNumbers` with `PlayerChosenNumber`, as phase writes Menacing Ogre; `secret` on `Choose` and the cost `RevealChosenPlayer` | CR 607.2d, 608.2d | Stalking Leonin | Goblin Game, Expert-Level Safe |
| 3 | A permission to play a card with terms of its own | `alt_ability_cost` and `play_window` on a lasting `CastFromZone`; `enters_tapped` on it; for the Doctor `grants_permanent` with a `GrantReplacement` | CR 118.9, 611.2a, 614.1c, 701.67 | Hama, the Bloodbender, Jorn, God of Winter | The Eighth Doctor |
| 2 | The trigger is about who put the permanent onto the battlefield, and not about who controls it. The payment is a -1/-1 counter on one of their creatures | `triggering_player: "Actor"` on `ChangesZone`; `EffectCost` with `PutCounter` on another creature as `unless_pay` | CR 603.2, 118.12a | Tourach's Chant, Thelon's Chant | - |
| 2 | A shield for one creature or land for the next such event this turn, and something else happens instead | `AddTargetReplacement` with `DamageDone` or `Destroy`, `consume_on_apply` and `RemoveAllDamage` | CR 614.1a, 614.5, 701.8 | - | Kill-Suit Cultist, Pyramids |
| 2 | "When it leaves the battlefield this turn" as a delayed trigger about a target, with a sacrifice of the source | `WhenLeavesPlayFiltered` with a slot and `lifetime: "ThisTurn"`. Runesword also needs an exile replacement for all creatures that the target dealt damage to | CR 603.7, 603.10a | Runesword | Acidic Dagger |
| 2 | A trigger when an opponent's spell or ability makes you discard, for any card and for all cards of one event | `EventSourceControlledBy` on `Discarded` and `DiscardedAll` of a player. So far only for the card itself | CR 603.2c, 701.9a | - | Pure Intentions, Spiritual Focus |
| 2 | Search a graveyard, a hand and a library for the cards named like the one just chosen | `SearchLibrary` with `source_zones` and `SameNameAsParentTarget`, after a filtered `RevealHand` and under a condition | CR 201.2, 701.23 | - | Lobotomy, Pick the Brain |
| 2 | A number that is noted or counted as it enters or is cast, and read later | `NotedNumber` from `NoteNumber`; `AdditionalCostPaymentCount` with a repeatable extra cost | CR 607.2, 702.33 | - | Wood Elemental, Taste of Paradise |
| 2 | A cost that taps the enchanted creature | `EffectCost` with `SetTapState` on `EnchantedBy`, and `SourceUntappedAttachedTo`. Phase's own Earthlore and Tourach's Gate wait for it too | CR 602.2b, 118.3 | - | Veteran's Voice, Krovikan Plague |
| 2 | Cards from outside the game: shuffled into the library, or instead of a draw | `SearchOutsideGame` to `Library`; `CreateDrawReplacement` with it. The second half of Research needs a repeated offer to opponents | CR 400.11, 614.1a | - | Research, Ring of Ma'rûf |
| 2 | Every landwalk and protection ability of other cards | `AddKeywordKindFrom` with a kind and a source, also for Cairn Wanderer in part L's list. `RemoveKeywordKind` takes a whole family away, for Hammerheim and Tolaria | CR 702.14, 702.16 | Death-Mask Duplicant, Hammerheim | - |
| 2 | An extra cost that is a sacrifice, for spells and for activated abilities. For Drought as many as the black mana symbols in the cost | `ImposeAdditionalCost` with a counted `Sacrifice`; `action: "Activate"` and `ManaSymbolsInActivationCost` | CR 118.8, 601.2f, 602.2b | Drought, Brutal Suppression | - |
| 2 | A colour chosen before the game for a commander | event `GameBegins` and condition `IsYourCommander`. Faceless One too | CR 103.2, 105.2, 903.4 | The Prismatic Piper, Clara Oswald | - |
| 2 | Names first printed in one old set | property `OriginallyPrintedIn` with a list of names behind it | CR 206.3a, 206.3b | City in a Bottle, Golgothian Sylex | - |
| 2 | Moving cards as a payment: two from a graveyard, one from a hand to the top of a library by the player who would discard | `MoveCardPayment` with `count: 2`, or `from: "Hand"`, `position: "Top"` and the target as `chooser` | CR 118.12 | - | Gurzigost, Tainted Specter |
| 2 | A permanent that attacked during its controller's last turn | property `AttackedDuringControllersLastTurn`. Phase's Giant Turtle needs it too | CR 502.3, 508.1k | Goblin Rock Sled, Tangle Kelp | - |
| 2 | Can't be the target of some sources only: white ones, or spells but not abilities | `by` on `CantBeTargeted`. Phase's Rebel Informer needs it too. Raiding Party also needs a counted number of choices for each player, and one step after all of them | CR 115.1, 702.16b | Raiding Party, Lurker | - |
| 2 | Look at a target face-down creature | effect `LookAtFaceDown`, only for the player who controls the ability | CR 708.5, 701.20e | Aven Soulgazer, Smoke Teller | - |
| 2 | When it regenerates this way | trigger mode `Regenerated`. For Debt of Loyalty the effect is a change of control without an end | CR 603.7, 701.19 | Matopi Golem, Debt of Loyalty | - |
| 2 | What an attachment was attached to, after it was destroyed or sacrificed | `PreviousAttachmentHost`. So far only after `UnattachAll` with `remember_host` | CR 608.2h, 303.4 | - | Unforge, Cocoon |
| 2 | Control goes to the player who controls more of something than each other player | `GiveControl` with a `PlayerMatching` recipient, under `AnyPlayerMatches` with a strict `ControlsMost` | CR 603.4, 608.2h | - | Wild Mammoth, Thoughtbound Primoc |
| 2 | Damage to any creature of a group is dealt to something else for a while | `GrantReplacement` with `RedirectDamage` for a filter, until your next turn or by choice each time | CR 614.9, 616.1, 611.2a | Ascent of the Worthy, Blood of the Martyr | - |
| 2 | The words of a text: creature types | `SubstituteTextWord` with the domain `CreatureType`, with a fixed new word (`to`) or two chosen ones that exclude Wall | CR 612.1, 612.2, 205.3m | New Blood, Artificial Evolution | - |
| 2 | Which cards a deck may have because of its commander | `Rulebreaker` with a filter. The importer only reads one creature type so far | CR 903.5 | Maular, the Next Evolution, The Everforger | - |
| 2 | Abilities taken from another permanent, only some kinds | `GrantAllActivatedAbilitiesOf` with `kind: "Loyalty"` or `except_kind`; mana of any colour only for the abilities it got (`only_granted`) | CR 113.3b, 606.3, 609.4b | Scheming Fence | Kasmina, Enigma Sage |
| 2 | One choice over cards that a reveal or an event showed, in more than one zone | `candidate_source` `Revealed` or `EventObjects` on `ChooseFromZone`; for Kaya `BecomeCopy` of a card in exile for a target token | CR 608.2d, 701.20, 603.2c | Psychotic Episode, Kaya, Spirits' Justice | - |
| 2 | The kicker of the spell that a trigger is about: whether it was kicked, how often, or whether a replaced event was that | property `WasKicked` on `valid_card` of `SpellCast`; `KickerCount` with the scope `EventSource`. Phase's own Hallar and Verazol use the same words | CR 702.33d, 702.33f, 603.2 | - | Rumbling Aftershocks, Saproling Infestation |
| 2 | Counters as it enters, under a condition about how it was cast | an entry `Moved` replacement whose step has a `condition`: X is 5 or more, or three mana of one color were spent | CR 614.1c, 107.3m | - | Apocalypse Hydra, Henge Walker |
| 2 | Something else than counters or tapped happens as it enters | an entry `Moved` replacement with `Discard` of the whole hand, or with `TurnFaceDown` of all other nontoken creatures | CR 614.1c, 614.12 | - | Heightened Awareness, Ixidron |
| 2 | The defending player in a condition of a static ability, before an attack is declared | `DefendingPlayer` in `PlayerIsPoisoned` and in `GraveyardSize`, under `CantAttack`. It is asked for each player that it could attack | CR 508.1c, 508.5 | - | Chained Throatseeker, Vantress Gargoyle |
| 2 | A count of cards in exile that have a property, or that an opponent owns | `ZoneCardCount` of `Exile` with more filters: has an Adventure, or owned by an opponent | CR 406.1, 611.3a | - | Howling Galefang, Warden of the Beyond |
| 2 | How many lands of each type, or how many lands, another player controls | `BasicLandTypeCount` with `controller: "ScopedPlayer"`; `ControllerControls` with a number, asked for each permanent about its own controller | CR 305.6, 603.4 | - | Mask of Intolerance, Sheltering Prayers |
| 2 | Pay {0} instead of the cost of another keyword | `AlternativeKeywordCost` with `Echo` or `PowerUp`. The importer knows cycling and equip | CR 118.9, 702.30a | Thick-Skinned Goblin, Advancing the Spirit | - |
| 2 | A casting option that gives two permissions together, or one that depends on a cost that is paid later | `as_though_flash` on `CastWithoutManaCost`; `AdditionalCostPaid` with the origin `Teamwork` as the condition of `AsThoughHadFlash`. Qasali Ambusher also has no part of its own, like Hungering Yeti | CR 118.9, 601.3b, 601.3c | Qasali Ambusher, Quantum Reduction | - |

## Mechanisms for one card

| Cards | What is missing | Word or form in the record | Rule | Word missing | Waits |
| --- | --- | --- | --- | --- | --- |
| 1 | Can't phase out | static mode `CantPhaseOut` until your next upkeep | CR 702.26b | Ertai's Familiar | - |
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
| 1 | Sources count as colourless when they deal damage | static mode `ColorlessSourceOfDamage` | CR 609.7, 702.16e | Ghostly Flame | - |
| 1 | Who controlled the last spell that dealt damage to you | player `ControllerOfLastDamageSource` | CR 608.2h | Suffocation | - |
| 1 | Which spell or ability makes a source deal the damage | `caused_by` on a damage replacement | CR 609.7, 615.1 | Silhouette | - |
| 1 | One spell of your choice this turn is paid with mana as though of any type | `GrantSpellAbility` with `SpendManaAsThough`, for the mana cost only. It doesn't have to be the next spell | CR 118.14, 609.4b | North Star | - |
| 1 | Flash under a condition for a card without any other ability | `casting_options` in `fields`. The importer knows the option, but the form of a record wants at least one part. See the note below | CR 601.3b | Hungering Yeti | - |
| 1 | Morph costs cost more | `keyword` on `ReduceActionCost`, for every player | CR 118.7, 702.37 | Exiled Doomsayer | - |
| 1 | Lethal damage only counts from a single source | static mode `LethalDamageOnlyFromSingleSource`. Damage with deathtouch still destroys it (CR 704.5h) | CR 704.5g | Ogre Enforcer | - |
| 1 | A payment with a gain, at any time a mana ability could be activated | effect `GrantPlayerAction` | CR 116.2, 605.3a | Channel | - |
| 1 | Another player decides whether everything is repeated | `repeat_until` with `PlayerChoice` | CR 608.2c | Trade Secrets | - |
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
| 1 | Two text boxes are exchanged | effect `ExchangeTextBoxes` as it enters | CR 612.5 | Deadpool, Trading Card | - |
| 1 | A chosen planeswalker type, and the last loyalty counter stays | `PlaneswalkerType`, `IsChosenPlaneswalkerType`, and `RemoveCounter` as a replacement event with `LeaveAtLeast` | CR 205.3j, 120.3c | Deification | - |
| 1 | Exile cards with so many card types among them as a cost | `ExileWithAggregate` with `DistinctCardTypes` in an escape cost | CR 118.3, 702.138a | Nethergoyf | - |
| 1 | Creature types are noted on a token | `NoteCreatureType` and `NotedCreatureTypeCount` | CR 608.2d, 205.3m | Volo, Itinerant Scholar | - |
| 1 | A life total that would become 0 or less becomes something else | replacement event `LifeReduced` with `to_at_most`, and `TransformedThisWay` | CR 614.1a, 704.5a | Enduring Angel | - |
| 1 | A card revealed from the opening hand watches the first spell of each opponent | an opening action with `Reveal`; `NthSpellThisGame`; `expiry: "RestOfGame"` | CR 103.6b, 603.7 | Chancellor of the Annex | - |
| 1 | A target opponent does the same, and the exiled cards gain suspend | `enter_with_counters` from a hand, twice with two players, then `AddKeyword` `Suspend` for the cards without it | CR 608.2c, 702.62 | The Wedding of River Song | - |
| 1 | Auras enter attached to a permanent, any number from two zones | `attach_to` on `ChangeZone`, and `Attach` with `count: "any"` | CR 303.4f | Bruna, Light of Alabaster | - |
| 1 | When one of the exiled cards is played, its owner draws | `WheneverEvent` with `PlayCard` for a `TrackedSet`, and `TriggeringObjectOwner` | CR 603.7c, 305.1 | Apple of Eden, Isu Relic | - |
| 1 | Two colours circled when the deck was made | `ColorsCircledInDeck` and mana of `CircledColors` | CR 100.2, 707.2 | Cryptic Spires | - |
| 1 | One planar die more, and one is ignored | `RollDice` with `die: "Planar"` | CR 706.6, 901.3 | Ichor Elixir | - |
| 1 | Cast while searching the library | static mode `MayCastWhileSearchingLibrary` | CR 601.3, 701.23 | Panglacial Wurm | - |
| 1 | Two chosen groups of the same size change hands for good | `ExchangeControlGroups` with `first` and `second` | CR 701.12, 608.2d | Cultural Exchange | - |
| 1 | A copy for each other opponent | `one_for_each` on `CopySpellForOtherTargets`, with your choice of the player or a permanent | CR 707.10 | Zevlor, Elturel Exile | - |
| 1 | Draws become cards from an opponent's library, and each player may play what they exiled | `exiled_by` on `ExileTop`, `grantee: "ExilingPlayer"` on `ExileCastPermission` | CR 614.11, 406.6 | Shared Fate | - |
| 1 | One free cast from each opponent's graveyard | `count_per_owner` on `FreeCastFromZones`, on the back face Jetsam | CR 608.2g | Flotsam | - |
| 1 | A spell waits in exile and comes back onto the stack as a copy of itself | `PutOnStackAsCopy`, a delayed trigger with `expiry: "WhileCardIsExiled"` | CR 707.10, 603.7 | Ertai's Meddling | - |
| 1 | The targets are changed by the player with the greatest revealed mana value | trigger mode `TargetsChosen`, chooser `RevealedGreatest` | CR 603.2, 115.7d | Psychic Battle | - |
| 1 | Triggers that a card has while it is exiled | `GrantTrigger` for a card in exile, `threshold: 0` for the last counter, and `cast_cost_modifier` on `CastFromZone` | CR 113.6, 603.6 | Uvilda, Dean of Perfection | - |
| 1 | Snow mana was spent for the spell | `Snow` in `ManaColorSpent` | CR 107.4h | Berg Strider | - |
| 1 | The effect goes on until end of turn after the enchantment left | `after_leaving` on a static ability | CR 611.2a, 611.3 | Titania's Song | - |
| 1 | A colour for spells and for cards in every other zone, and mana that only counts as colourless | `SetColor` for the stack and for owned cards; `SpendManaOnlyAsColorless` | CR 105.3, 609.4b | Celestial Dawn | - |
| 1 | Chosen exiled cards become the library | `ChoiceResult` after another instruction moved cards | CR 608.2c, 401.4 | Mirror of Fate | - |
| 1 | One poison counter, and no more this turn | `SetTo` on `AddCounter` for a player, and the activity `GetCounters` | CR 614.1a, 122.1f | Melira, the Living Cure | - |
| 1 | The bushido points of a creature | amount `KeywordNumber` | CR 702.45 | Takeno, Samurai General | - |
| 1 | Its controller pays two, one or nothing for each target | `ChooseOneOf` with payments inside `for_each_target`; `MaximumX` from a count | CR 118.12, 107.3b | Winter's Chill | - |
| 1 | A card for each keyword among the top cards, and one of them enters | `one_selected_to` on `DigByCategory`. A card is chosen for one keyword only | CR 608.2d | Selective Adaptation | - |
| 1 | The creature chosen as it entered | `IsSourceChosenObject` as what an activated ability changes | CR 607.2d | - | Dauntless Bodyguard |
| 1 | Keyword counters for the keywords among discarded cards | `Discard` of any number in an entry replacement, then `PutCounter` under `ZoneChangedThisWay` | CR 122.1b, 614.12a | - | Indominus Rex, Alpha |
| 1 | Opponents can't cast spells with the mana value of the spell just cast | `ProhibitActivity` with a `Cmc` filter from `EventSource`, until your next turn | CR 601.3, 611.2a | - | Inventive Iteration |
| 1 | {X} can't be 0 in an ability with modes | `min_x_value` on an ability with `modal` | CR 107.3, 700.2 | - | Marath, Will of the Wild |
| 1 | Excess damage goes to the controller, and then something else happens | `excess` on `DealDamage`, then `PreviousEffectAmount` with the channel `Excess`, on the back face | CR 120.4a, 608.2c | - | Megatron, Tyrant |
| 1 | A chosen player returns a creature of theirs | `player_scope` with `ChosenPlayer` | CR 608.2d | - | Multiple Choice |
| 1 | A card discarded because of an opponent goes on top of the library instead | `Discard` as a replacement event for any card of yours, `Optional`, with `EventSourceControlledBy` | CR 614.1a, 701.9 | - | Nephalia Academy |
| 1 | Each other player gains life as an alternative cost | `EffectCost` with `GainLife` for `AllExcept` you, in `casting_options` | CR 118.9 | - | Reverent Silence |
| 1 | The next spell of each of two kinds has undaunted | `GrantNextSpellAbility` with `HasKeyword` `Undaunted` | CR 702.125, 611.2 | - | Võx, Child of the Collective |
| 1 | Pay any amount of energy, and the amount is used three times | `PayCost` with `repeat: "AnyNumber"` for one energy, and `RepeatedPaymentCount` | CR 107.14, 608.2c | - | Wheel of Potential |
| 1 | A trigger on the state of the loyalty counters, and damage from the target to the source | `StateCondition` with `CountersOn` `loyalty`, and `DealDamage` with `damage_source: "Target"` to `SelfRef` | CR 603.8, 120.3c | - | Garruk Relentless |
| 1 | An Aura is returned from the graveyard attached to the source | `Attach` of what the step before moved | CR 303.4f, 608.2c | - | Hakim, Loreweaver |
| 1 | A number that is counted once, while the set of creatures that it is compared with stays live | `NoteNumber` and `NotedNumber` in an emblem that lasts until end of turn | CR 611.2c, 608.2h | - | Rumbling Ruin |
| 1 | The amount of an event used in two steps, the second about the attacking player | `EventContextAmount` again after a first effect, and `LoseLife` of the attacking player | CR 603.2, 608.2c, 506.2 | - | Souls of the Faultless |
| 1 | Cards are put into exile, all of one event, from any zone | `ChangesZoneAll` with the destination `Exile` and no origin | CR 603.2c, 406.1 | - | Stonebinder's Familiar |
| 1 | Damage by every creature except the target is prevented | `damage_source_filter` with `DistinctFrom` the target | CR 615.1, 608.2c | - | Terrifying Presence |
| 1 | Spells may be cast from any graveyard, under a condition | `GraveyardCastPermission` with the pool `AnyGraveyard`, from chapter III of the back face | CR 601.3, 611.2a | - | Urabrask |
| 1 | The keywords of the cards exiled with a spell's delve, each with its variants | `AddKeywordKindFrom` those cards, see Death-Mask Duplicant and Cairn Wanderer | CR 607.2, 702.66a | Soulflayer | - |
| 1 | Everything of a kind phases out at once, and nothing can phase in | `scope: "All"` on `PhaseOut`, static mode `CantPhaseIn` about all permanents | CR 502.1, 702.26 | The City on the Edge of Forever | - |
| 1 | Must be blocked by exactly one creature | `exactly` on `MustBeBlocked`. If one alone can't block it, any number may, or none (ruling) | CR 509.1c | Nacatl War-Pride | - |
| 1 | One player chooses how everybody votes | effect `ChooseVotesOf` until end of turn. The last one that resolved counts (ruling) | CR 701.38, 608.2d | Illusion of Choice | - |
| 1 | Split second for a spell that mana from an artifact was spent on | `ManaSpentToCast` with the scope `Recipient`: it is asked for each spell | CR 601.2h, 702.61a | Shadow the Hedgehog | - |
| 1 | Only triggered abilities that you control can't make you sacrifice or exile | `ability_kind` and `who` on `CantCauseSacrificeOrExile` | CR 101.2, 113.3c | The Master, Multiplied | - |
| 1 | Can't be the target of what can target only Walls | `by` on `CantBeTargeted` with `CanTargetOnly` | CR 115.1 | Wall of Shadows | - |
| 1 | One spell each turn from the cards exiled with this | `ExileCastPermission` with the frequency `OncePerTurn`. The lands have a permission without a limit | CR 601.3, 607.2a | - | Hedonist's Trove |
| 1 | Aura spells with "enchant creature" | `WithKeyword` with `Enchant` and its filter, in `CastWithFlash` | CR 702.5a, 601.3b | - | Rootwater Shaman |
| 1 | Two different counts of entry counters from one permanent | two `ChangeZone` replacements on one permanent, one for mana value 4 or less and one for the rest | CR 614.1c, 614.12 | - | Thunderous Velocipede |

## Cards that stay out

The lead's decision: they are banned in every format. A conspiracy is never in a deck (CR 315.1). Their records are in [second-45.json](second-45.json) and [second-s.json](second-s.json).

| Why | Names |
| --- | --- |
| Ante | Amulet of Quoz, Bronze Tablet, Contract from Below, Darkpact, Demonic Attorney, Jeweled Bird, Rebirth, Tempest Efreet, Timmerian Fiends |
| A physical flip of the card | Chaos Orb, Falling Star |
| A subgame | Shahrazad |
| A conspiracy | Summoner's Bond |

## Phase's record is right, the engine misses the rule

No record of ours is needed. I read phase's record against the text and the rulings, and part S found the same.

| What is missing | Rule | Names |
| --- | --- | --- |
| A trigger that hears an ability trigger, mode `AbilityTriggered` | CR 603.2, 603.3b | Aboleth Spawn, Firebender Ascension, Strict Proctor |
| Can only be attached to some creatures, mode `AttachmentRestriction` | CR 301.5, 704.5n | Gate Smasher, Konda's Banner, O-Naginata |
| Counters that can't be removed, mode `CountersCantBeRemoved` | CR 122.1d | Fear of Sleep Paralysis |
| Has to attack one of the players that a filter gives, mode `MustAttackDefender` | CR 508.1d | Galactus, Devourer of Worlds |
| An action while a player may take a mulligan | CR 103.5b | Serum Powder |

## Played wrongly, no mark

Cards whose own record in phase's data misses a part, that the engine plays, and that don't carry `confirmed_misparse`. Cards with the mark are on the lists of parts T to W. My records for these cards are in [unmarked-first.json](unmarked-first.json), and part S is their second writer.

| Card | What is missing | Rule |
| --- | --- | --- |
| Taniwha | The upkeep trigger lets you choose one land as a target, and only that land phases out. It has to be all lands you control. Goes wrong in every game | CR 702.26b, 115.1 |
| Assimilation Assessor | "Exile target opponent's graveyard" has no target and takes the graveyards of all opponents. Goes wrong with three or more players, or with an opponent who can't be the target. `target: {"type": "Player", "controller": "Opponent"}` compiles to the right rule | CR 115.1, 608.2b |
| Release to Memory | The same line and the same mistake. More Spirits come out of it | CR 115.1, 608.2b |
| Hunt Down | "Target creature blocks target creature" only has the first target. That creature has to block something, and the second creature is lost | CR 115.1, 509.1c |
| Rimehorn Aurochs | The same line in its activated ability | CR 115.1, 509.1c |

## Notes for the importer

- `CastWithFlash` with `SelfRef` is accepted by the importer, but the permission then only works while the permanent is on the battlefield, so the card can never use it. No accepted record has this form. It would be safer if the importer refused it.
- After `DealDamage` with a `ConditionInstead`, a rider about `PriorDamageRecipients` only runs in the branch of the second amount. The importer accepts that form, so nothing warns. Demonfire has the two branches written out for this reason. Torch the Tower is the only other card with this form, and it is refused at the moment.
- With `all: true`, a line in `keep` only keeps phase's record when the description of that record is the printed line. Records with a description of their own are dropped without a word, and the card can still count as playing: "Chapter 2", "CR 702.24a: ..." for cumulative upkeep, living metal, bushido, and the empty description of devoid. My first records of Megatron, Takeno, Balduvian Fallen and six others lost a part that way. They change one slot now, without `all`. A check that compares the kept lines with the records that stay would find this.
- I read the compiled form of every record of mine that plays already, because an accepted record can still say too little.
