# Part V: words that my records use and nothing understands yet

Every card here has a corrected record in [misread-V-first.json](misread-V-first.json). The importer refuses it until the word exists. The words follow phase's style. If a mechanism gets another name, change the record.

## Mechanisms for several cards

| Word | What it must mean | Rule | Cards |
| --- | --- | --- | --- |
| `StackAbility` with `source: FILTER` | The ability's source fits the filter, as it is now, or as it last was when it has left. | CR 113.7a, 608.2b | The Peregrine Dynamo, Ayesha Tanaka, Rust. Brown Ouphe, Ouphe Vandals, Dissonant Wave and Green Slime have the same words. Weaver of Harmony's record plays, but reads the source's printed types only |
| `ChangeZone` with `enters_attached_to: OBJECT` | An Aura enters attached to exactly this object. If it can't enchant it, it stays where it is. Now its controller attaches it to anything. | CR 303.4i | Evershrike. Academy Researchers, Holy Avenger, Iridescent Drake and Boonweaver Giant need it too. 19 cards say "onto the battlefield attached to" |
| `ConditionalMaxChoices` with `min_choices: N` | The condition changes the least number of modes too. "Any number" can be none, so `N` is 0. For Depth Defiler it is 2. | CR 107.1c, 700.2 | Inscription of Abundance, Catch-Up Mechanic, Depth Defiler. Inscription of Insight and Inscription of Ruin have no mark and the same fault |
| `OriginalParentTarget` in a later or nested ability | The object that the ability which made this one is about, and not the object of the new event or target. | CR 603.7c | Swooping Pteranodon (the creature that was taken), Seraph (the creature that came back is sacrificed when you lose control of Seraph) |
| `ChangeZone` with `enter_with_counters` after `SearchLibrary` | The found card enters with these counters. | CR 122.6, 614.1c | Neoform, Vision Quest |
| `TopOfLibraryCastPermission` with `extra_cost`, mode `Additional` | The price comes on top of the mana, as in `ExileCastPermission`. | CR 118.8, 601.2f | Falco Spara, Pactweaver; Into the Pit |
| `Or` over several zones as one target | One target, in any of these zones. | CR 115.1 | Endless Detour (stack, battlefield, graveyard), Sorceress's Schemes (graveyard, exile) |
| `SourceWasNthSpellCast` with `n`, `window: "Game"` | This spell was the n-th that its controller cast. Later spells change nothing, and a copy was never cast. The number of spells cast in the game doesn't answer this: it is never 0 while the spell resolves. | CR 601.2i, 707.10 | First Contact, Establishing Shot |
| `UntilNextStepOf` with `player: Target`, step `Untap` | Until the untap step of the target player ends. It holds for every creature, also for one that enters later and for one that untaps in that step without being theirs. | CR 502.3, 611.2c | Blinding Beam. Misstep waits for the same |
| `MatchEachFilter` | At most one card for each filter. | CR 608.2d, 701.23 | Axgard Armory (as `selection_constraint` on `SearchLibrary`), Sludge Titan (as `target_constraints` for a choice among milled cards). Krosan Verge and Eivor, Wolf-Kissed are alike |
| `Exile` and `Discard` costs with a relation between the cards | `Discard` with `SharesQuality Name`: the cards share a name with each other. `Exile` with `single_graveyard: true`: all from one graveyard, anybody's. | CR 118.3, 602.2b | Sphinx of the Chimes, Night Soil |

## Words for one card

| Card | Word | What it must mean | Rule |
| --- | --- | --- | --- |
| Arcane Lighthouse | `AddStaticMode` `CantHaveKeyword` until end of turn | The keyword can't be had, also when it is given later this turn. | CR 611.2c, 613.1f |
| Azor, the Lawbringer | `ProhibitActivity` with `only_during_next_turn`, duration player `AffectedPlayer` | The ban begins and ends with each opponent's own next turn. | CR 611.2a |
| Boltbender | `ChangeTargets` with a choice of any number on resolution | New targets for any number of other spells and abilities. They aren't targets themselves. | CR 115.7d, 608.2d |
| Crush Underfoot | `damage_source: "ChosenObject"` | The creature chosen on resolution deals the damage. | CR 608.2d, 120.7 |
| Devastating Mastery | `target_chooser: ChosenPlayer`, controller `ChosenPlayer` | The opponent just chosen picks up to two of their permanents. | CR 608.2d |
| Diseased Vermin | `PlayerMatching` with `controller`, player `DealtDamageBySourceThisGame` | An opponent whom this object has dealt damage at any time. Ours only looks at this turn. | CR 115.1, 400.7 |
| Fossil Find | effect `ReorderGraveyard` | The player puts their graveyard in any order. | CR 404.2 |
| Fugitive of the Judoon | `PayCost` with two different exiles together | Both or none, on resolution. | CR 118.3, 608.2d |
| Goblin Artisans | property `TargetedBy: FILTER` | A spell or ability that fits the filter has this as a target now. | CR 115.9b |
| Goblin Ski Patrol | `Sacrifice` with `player: SourceController` | Who controls the object then sacrifices it, not who used the ability. The ruling says so. | CR 701.21a |
| Herald of Vengeance | property `SameNameAsDamageSource` with `recipient`, `window: "LastTurn"` | Its name is that of a permanent that dealt this player damage in the previous turn. | CR 201.2 |
| Idris, Soul of the TARDIS | `GrantAllActivatedAbilitiesOf` and `GrantAllTriggeredAbilitiesOf` next to other modifications | One static ability gives the abilities of the exiled card and the size. | CR 613.1f |
| Impulsive Destruction | `player_filter: Not(PerformedActionThisWay)` | The players who didn't do it, after all have decided. | CR 608.2c |
| Kitesail Skirmisher | `Attacking` with `defender: "SameAsSource"` | It attacks the same player or permanent as the source. | CR 508.1b |
| Margle, Cousin of Yargle | modification `CantGainAbilities` | No effect gives it an ability, whatever its timestamp. | CR 613.1f |
| Meatsqueak, Hoard Lord | `DivideRounded` with divisor 7 | One for every seven. | CR 107.1a |
| Mind Warp | `DiscardCard` with a `count` that isn't a fixed number | X cards. Abandon Hope is alike. | CR 107.3a |
| Moment of Truth | a second `Dig` with `source: "prior_look"`, always | The cards of one look go to three places. Telling Time is alike. | CR 608.2c |
| Murasa Sproutling | `HasKeywordKind` `Kicker` | The card has kicker. | CR 702.33 |
| Nicol Bolas, God-Pharaoh | `scope_timing: "SimultaneousInstances"` on a choice from hands | Each chooses without seeing the others' cards, then all are moved at once. 13 legal cards speak of each player's hand like this. | CR 101.4 |
| Portcullis | `WhenLeavesPlayFiltered` with an effect on `ParentTarget`; `OtherThanTriggerObject` in the condition | The later ability remembers the exiled creature. The condition counts the others and is checked twice. | CR 603.4, 603.7c |
| Premature Burial | property `EnteredSinceControllersLastTurnEnded` | It entered after the last turn of the spell's controller, or at any time if they had none. | CR 500.1 |
| Quest Compleated Beast | property `ProtectedBy: PLAYER`; static `CantRemovePoisonCounters` | The battle's protector is that player; those players' poison counters stay. | CR 310.9 |
| Rage Extractor | `ManaSymbolCount` with `symbol: "Phyrexian"` | At least so many Phyrexian symbols of any colour in the mana cost. | CR 107.4f |
| Rising Chicane | `OnlyIfStatic` with `WasStartingPlayer` on entering tapped | It enters tapped only for the starting player. Digital cards have the same words. | CR 614.1c |
| Seasons Past | `ChooseObjectsIntoTrackedSet` in a graveyard, `distinct_property: "ManaValue"` | Any number of cards, all with different mana values. | CR 608.2d |
| Serra Bestiary | `CantBeActivated` with `cost_contains: Tap` | Only abilities with the tap symbol in the cost, mana abilities too. | CR 602.5, ruling of 2004-10-04 |
| Shifting Shadow | `GrantingObject` attached by a granted upkeep ability | The Aura that gave the ability is attached to the new creature. | CR 201.5, 701.3 |
| Street Savvy | static `CanBlockAsThoughWithoutLandwalk` | Only the enchanted creature ignores landwalk as it blocks. The importer reads `IgnoreLandwalkForBlocking` for everybody and never looks at `affected`, so that word would be wrong here. | CR 509.1b |
| Summoning Trap | `SpellsCounteredThisTurn` with `countered_by` | How many spells of a kind were countered this turn, by whom. | CR 701.6a |
| Teferi's Realm | `ChooseOneOf` for another player with four branches; `PhaseOut` with scope `All` | That player names one of four kinds, and all nontoken permanents of it phase out. | CR 608.2d, 702.26 |
| World War Hulk | `WithoutPayingManaCost` with `optional: true` | The next such spell may be free, or be paid for, with X as wanted. | CR 118.9, 601.2b |

Catch-Up Mechanic has a second small gap: a look inside a mode of a trigger doesn't get the wording of the card, so the importer asks whether one card or all are shown.

## Cards that ask for something outside the game

These are fun and playtest cards. A word is in each record so that the card is refused. Nobody has to build them.

| Card | Word | Asks for |
| --- | --- | --- |
| Ignacio of Myra's Marvels | `ArtShows` | what the picture shows |
| Plot Armor | `HasFlavorText` | flavor text on the card |
| Old Guard | `HasReminderText` | reminder text on the card |
| The Brewing Chef | `CreatesToken` | a card whose text makes a token |
| Ladies' Knight | `WearsClothing` | what a player wears |
| Phila, Unsealed | `EventWonBy` | who won an event in 2023 |
| Unclaimed Cat | `PlayerIsOnTeam` | which team a player is on |

## Two cards that can't get a record

The reader refuses every card whose text speaks of a draft or of conspiracies, so these two keep phase's record and play wrongly. They need a refusal by name.

- **Paliano Vanguard**: gives +1/+1 to all your other creatures. It has to be only those of a type noted in the draft, and in a game without a draft that is none.
- **Clear, Fair Magic**: its list of targets also has emblems, the monarch and other things that aren't permanents.
