# What the misread cards of part T still need

Mechanisms for several cards come first. Each card has a record in [misread-T-first.json](misread-T-first.json). It waits there until the importer knows the word, and is refused until then.

## A spell is exiled as it resolves, instead of going to the graveyard (CR 608.2n, 614.1a)

Phase has the effect `ExileResolvingSpellInsteadOfGraveyard` with `on_exile`, and we refuse it. Our reading of phase's older form exiles the card only if it is in the graveyard while the trigger resolves. The spell is still on the stack then, so nothing happens. New word for `on_exile`: `BecomeSuspended` with `counter_type` and `count`. The card is exiled with so many counters and gains suspend if it has none.

- Gandalf of the Secret Fire
- Goliath Daydreamer, Feather, the Redeemed and Lilah, Undefeated Slickshot, which we refuse today, need the same effect

## Another player manifests dread (CR 701.62a)

`ManifestDread` with a `target`, as `Manifest` has it: that player looks at their own library and gets the creature.

- Fear of Impostors
- Unwanted Remake, Unidentified Hovership (not in the list)

## The permanents that this permanent's ability created (CR 607.2, 111.2)

The property `CreatedBySource`: a token that an ability of this permanent created, also after the token changed its controller. `DistinctFrom` with `LastCreated` takes out the newest one. Until then our engine exiles every token there is.

- Faerie Artisans
- Arcane Artisan, Dual Nature, Saproling Burst, Tetravus, Tombstone Stairwell (not in the list)

## A choice of one permanent, and all the others (CR 608.2d)

`NotChosenObject` after a choice that isn't random. Today it is only accepted after `ChooseRandomObject`.

- Selfless Glyphweaver, for its back Deadly Vanity

## A search for up to one card of each kind (CR 701.23)

`selection_constraint` with `MatchEachFilter` on `SearchLibrary`, which phase uses already. The found cards have to fit different filters.

- Invert, for its other half Invent
- Aang's Journey, Conflux and Corpse Harvester have the same constraint
- Alpine Houndmaster, with two names in place of the kinds
- Michelangelo, Improviser (no mark) and Yuna's Decision of part U need the same constraint on `ChangeZone`, for cards from the hand

## The source of an ability on the stack decides whether it can be a target (CR 113.7, 115.1)

`StackAbility` with a `source_filter`. Today any activated or triggered ability can be the target.

- Scientist Supreme of A.I.M., Tawnos, Urza's Apprentice, Brown Ouphe (an artifact source)
- Abstruse Archaic and Emerald Dragon of part U

## A choice of a creature type without some of them (CR 205.3m)

`Choose` with `{"CreatureType": {"excluded": [...]}}`, as phase writes it for colors.

- Imagecrafter, Mistform Mutant (every type but Wall)

## Which creature has to be blocked (CR 509.1c)

`ForceBlock` with an `attacker` that isn't the source: `EachAttacker` for all attackers, `ParentTargetSlot` for a target of the same ability. Today the creature only has to block something.

- Blaze of Glory (each attacker)
- Rimehorn Aurochs (the second target)

## A spell deals damage (CR 112.1, 603.2)

`valid_source` with `StackSpell`, together with a controller or a color. Today a permanent counts as well, or a red card in a graveyard.

- Flame Channeler, on both faces
- Justice (or a red creature)

## Something enters or is created attached to a named object (CR 303.4f, 701.3a)

`attach_to` on `RevealUntil` and on `CopyTokenOf`.

- Rohirrim Chargers (the creature that was exerted)
- Stangg, Echo Warrior (the token made just before). It also needs `Created` as the cause of a tracked set, for all tokens of both instructions together.

## A number X in a choice of cards (CR 107.3, 608.2d)

- Kayla's Reconstruction: `keep_count_expr` on `Dig`, which phase uses already.
- Abandon Hope: a number as the `count` of `DiscardCard`.

## A card returns under the control of an opponent chosen on resolution (CR 110.2a, 608.2d)

`enters_under` with `ChosenPlayer`.

- Sol'Kanar the Tainted
- Zuko, Conflicted of part U

## A token of a chosen color and type (CR 111.3, 614.12)

`chosen_color` and `chosen_subtype` on `Token`, and two choices as one permanent enters. Today the token has neither.

- Riptide Replicator
- Volrath's Laboratory has the same mistake (not in the list)

## What is printed on the card, and not a characteristic (CR 109.3)

Silver-bordered and playtest cards, except the first one. The card data would have to carry it.

- `OriginallyPrintedIn` with a list of sets: Apocalypse Chime (by name), Crux of Mirrodin
- `ArtShows`: Rat in the Hat, Assembled Ensemble
- `HasBorder`: Border Guardian
- `HasRarity`: Lila, Hospitality Hostess
- `HasReminderText`: Duh
- `IsChosenArtist` with the choice `Artist`: Graphic Violence
- `MostLinesOfText`: Lexivore
- `NameWordCount`: The Karfell Rocker. Phase counts words already, as `ObjectNameWordCount`.
- `NotFromStartingDeck`: Willbound Quill

## One word each

| Card | Word | Meaning | Rule |
| --- | --- | --- | --- |
| Aurora Shifter | `RetainPrintedTriggerFromSource` twice | The copy keeps two abilities of its own. A loan has room for one. | CR 707.9a |
| Bounty of Skemfar | a `Dig` with `source: "prior_look"` and no condition | From one look, one card goes to the battlefield and another one to the hand. | CR 608.2c |
| Captain Jean-Luc Picard | `enter_with_counters` on a card that a search found | It enters with the counters. | CR 122.6a, 614.1c |
| Curse of Bloodletting | `EnchantedPlayer` as the player of `damage_target_filter` | Only damage to that player. Today it doubles damage to every player. | CR 303.4, 614.1a |
| Fervent Mastery | `HandSize` of the `ChosenPlayer` | The chosen opponent discards any number of their cards, not the caster. | CR 608.2d |
| Instill Energy | the static mode `CanAttackAsThoughHaste` | It can attack, but it doesn't have haste and can't use abilities with {T}. | CR 302.6, 508.1a |
| Lluwen, Imperfect Naturalist | `PutAtLibraryPosition` with a `TrackedSetFiltered` of milled cards | One of the milled cards goes on top. Today it takes a permanent as a target. | CR 701.17c |
| Rift Elemental | `RemoveCounter` as a cost with a `target` in two zones | A permanent its player controls, or a suspended card they own. | CR 118.3, 702.62b |
| Rise of the Witch-king | `DistinctFrom` with `TrackedSet` | Not the card that was sacrificed for the same spell. The condition alone is accepted. | CR 608.2c, ruling of 2023-06-16 |
| Voracious Bibliophile | `TargetCountOfSpell` as an amount outside a cost | How many targets the spell of this trigger has. Today no card is drawn at all. | CR 115.1 |
| Wall of Shards | a `CumulativeUpkeep` that is an `EffectCost` with `GainLife` for an opponent | For each counter an opponent of its player's choice gains 1 life. Today its player loses the life. | CR 702.24a |
| Abuelo's Awakening | `enter_with_counters` with X, together with a size and flying as it enters | The counters are missing today. The importer puts a color or a type on together with counters, but no size and no keyword. | CR 122.6a, 611.2e |
| Break the Ice | the property `CouldProduceMana` with `types` | A land that could make colorless mana. Mana Web of part U needs it with `types_of`. | CR 106.7 |
| Brine Hag | the property `DealtDamageToSourceThisTurn` | Each creature that dealt damage to the Hag this turn. | CR 608.2h |
| Corrosion | `CountersOn` with the scope `Recipient` inside a filter | Each artifact against the counters on itself. | CR 608.2h |
| Feint | `damage_source_filter` with a `CombatRelation` | The creatures that block the target. | CR 509.1g, 615.1 |
| Haunted Plate Mail | `RemoveSubtype` | It stops being an Equipment and keeps its other types. | CR 205.1b |
| Higher Level Zone Monster | `AddColorsOfChoice` on a copy | Any colors, chosen as it enters. | CR 707.9 |
| Icatian Skirmishers | the property `BandedWith` | The creatures in its band. | CR 702.22c |
| Imperial Mask | `player_scope` with `Teammate` | Each teammate gets the token, not a target. | CR 810.1 |
| Invasion of Regatha, for its back | `damage_target_filter` with several recipients | A creature, a battle or an opponent. Today only creatures. | CR 614.1a |
| New Magic Game Plus | the effect `RestartGame` | The game starts again, and some permanents stay. Decided for later. | CR 728.1 |
| Outpace Oblivion | `PlayerAttribute` with `Speed` as a group of players | Each player whose speed is less than four. | CR 702.179e |
| Phyrexian Furnace | the property `AtZoneEnd` | The bottom card of a graveyard, which keeps its order. The target is the player. | CR 404.2 |
| Pollen Lullaby | the controller `ClashedPlayer` | The opponent of this clash. Today the caster's own creatures stay tapped. | CR 701.30b |
| Potential Horizon | `WasStartingPlayer` as the condition of an entry | Tapped only for the player who went first. Rising Chicane (no mark) needs it too, and Desert Cenote has the same record. | CR 103.1, 614.12 |
| Profaner of the Dead | `Toughness` of the exploited creature inside a filter | Only creatures with a smaller toughness return. | CR 608.2h, 702.110b |
| Psychic Theft | a later `Bounce` of the `TrackedSet` after a card was taken from a hand | The card returns, and not the player who was the target. `ParentTarget` is accepted here and means the player. | CR 603.7c |
| Rampaging Raptor | `ProtectorMatches` with `TriggeringPlayer` | A battle that this player protects. | CR 310.9 |
| Reincarnation | `ParentTargetOwner` inside a delayed trigger | The graveyard of the player who owned the creature. | CR 603.7c |
| Security Rhox | the static mode `AlternativeCostManaFrom` | Only mana of Treasures for this way to cast it. | CR 118.9, 106.6 |
| Sky Swallower | `GiveControlAll` with a `recipient` | The targeted opponent gets the permanents. | CR 110.2 |
| Spin into Myth | the effect `Fateseal` | Look at the top of an opponent's library and order it. | CR 701.29a |
| Toddler's Rage | the keyword `Tantrum` | A blocker deals its excess damage to the attacking player. | playtest card |
| Vectis Gloves | `Landwalk` with `Artifact` | It can't be blocked while the defending player controls an artifact land. | CR 702.14c |
| Virtual Assistant | `CastWithVariant` with `Teamwork` | The spell was cast with teamwork. | CR 603.2 |
| Vodalian War Machine | the property `TappedForSourceCostThisTurn` | Merfolk that paid for its own abilities this turn. | CR 608.2h |

## The second half of a card is missing in the data

Indulge has an aftermath half named Excess (CR 702.127). Phase's file has neither the half nor a link to it. The first half is right. The record gives the card the keyword `Aftermath` with the name of the half, so it is refused until the data has it.

## No record possible

Kindly Cognician. Its cost reduction asks for words in the rules text of a spell (CR 601.2f), and today every spell costs less. `lab written` refuses any record for it, because it counts the card as out of scope. The importer still plays it. It should be refused there too.
