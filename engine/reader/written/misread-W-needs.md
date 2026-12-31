# Part W: what the engine still needs

67 of the 165 corrected cards in `misread-W-first.json` use a word that the importer doesn't know yet, so we refuse them until the mechanism is there. Each line has the word as it stands in the record, what it must mean, the rule, and the cards. "phase's word" means that phase already has it and only our importer lacks it.

## Wanted by several cards

- `constraint: MatchEachFilter {filters}` on `ChooseFromZone`, and `selection_constraint: MatchEachFilter` on `SearchLibrary`: at most one card for each filter, all chosen together and moved in one step. One card may stand for only one of the filters (CR 608.2d). Michelangelo, Improviser (from the hand); Eivor, Wolf-Kissed (from the milled cards); Agency Outfitter (from three zones, and only a searched library is shuffled, CR 701.23b).
- `EventObjects` as a filter and as `candidate_source`: all cards of the event that triggered a "one or more" ability, not only the first (CR 603.2c). Toluz, Clever Conductor; Spirit of Resilience.
- `CreateDelayedTrigger` with the condition `WhenLeavesPlayFiltered {filter}` (phase's word): a delayed trigger that waits for one certain permanent to leave the battlefield. The object is fixed when the trigger is made (CR 603.7, 603.7c). Stangg (both directions); Splintering Wind.
- `without_cost: {"type": "Tap"}` on a trigger for an activated ability: the activation cost has no tap symbol in it (CR 602.1a). It is part of the event and isn't asked again on resolution. Powerleech; Haunting Wind; Artifact Possession in part U.
- `Choose` with `choice_type: {"CreatureType": {"excluded": [..]}}`: any creature type but the listed ones (CR 205.3e). Unnatural Selection; Standardize.
- `attach_to {filter}` on `ChangeZone` and on `CopyTokenOf`: the Aura enters attached to that object, without a choice. If it can't enchant it, a card stays where it is, and a token isn't made (CR 303.4i). Iridescent Drake; The Dogronmaster (also needs a copy of a card that is only named).
- `condition` on a single exception of a copy effect: `CopiedObjectMatchesFilter {filter}` looks at the object that is copied, `SourceWasEmbalmed` at how the token was made (CR 707.9b, 702.128a). Undercover Operative; Vizier of Many Faces.
- More exceptions of a copy effect: `KeepColor` (keeps its own color) and `RetainThisAbility` (the copy has the ability that made it, also in the next copy), CR 707.9a and 707.9d. Vesuvan Doppelganger. `SetStartingLoyalty {value}` (the loyalty number itself changes, CR 306.5b): Ob Nixilis, the Adversary.
- Parts of `TopOfLibraryCastPermission`: `timing_permission: "AsThoughHadFlash"` (CR 601.3b): Elsha of the Infinite. `grants_permanent [..]` gives the spell an ability that the permanent keeps: Galea, Kindler of Hope.
- A target player with a condition, which is asked again on resolution (CR 608.2b): `AttackedThisTurn`: Fire and Brimstone. `PlayerCounterCount` with exactly a number: Hidetsugu's Poison Rite.
- `Choose` or a move decided by an opponent: `target_chooser: Opponent` (you pick which opponent, that player picks the target, CR 601.2c): Nova Pentacle. `optional_player: LeftOfController`: Barroom Brawl.

## Wanted by one card each

- `RemoveKeyword` for `Protection` and `Ward` in all their kinds (CR 702.1c): Shay Cormac.
- `AddKeyword` as a change on entering, next to counters on entering (CR 611.2e): Valkyrie's Call.
- `EachPlayerGainsControl` from the `Neighbor` in the `ChosenLabel` direction, all at the same time (CR 608.2f): Aminatou, the Fateshifter.
- Duration `{"UntilTargetLeavesPlay": {"index": 1}}`: exile until the second target leaves, not the source. If it is already gone, nothing is exiled (CR 610.3a, 611.2b): Calix, Destiny's Hand.
- Target constraint `DistinctNames` (CR 201.2a, 601.2c): Behold the Sinister Six!
- Property `WasCast` of a spell, here its opposite: a copy isn't cast (CR 707.10): Errant, Street Artist.
- Condition `ActivatingAbility {player, ability_tag: Craft}`: the move happened while the cost of that ability was paid (CR 702.167a, 603.10a): Market Gnome.
- `dynamic_min_choices` and `dynamic_max_choices` on a modal spell: exactly X modes, the same one may be taken again (CR 700.2d): Doomsday Confluence.
- `source_filter` on the target `StackAbility`: an ability from a creature source: Echo, Perceptive Prodigy.
- Controller `Monarch` in a filter, asked at the moment blockers are declared (CR 726.1, 509.1b): Azure Fleet Admiral.
- `DamagePreventionDisabled` with `starts: BeginningOfGrantedTurn` and `expiry: EndOfGrantedTurn` (CR 615.12), and an end step trigger of that same turn (CR 603.7): Alchemist's Gambit.
- `DistinctFrom {reference: EventTarget}`: all but the creature that was dealt the damage: Kusari-Gama.
- `LookAtFaceDown {filter}`, and a look at the top card of another player's library (CR 708.5): Spy Network.
- Controller `CandidateController`: the greatest power among the creatures of the same player as the one that is asked about, not of all opponents: Kraven the Hunter.
- `Counter` with `unless_pay` after an optional step: two questions, first yours, then the payment (CR 118.12a): Complicate.
- `enters_blocking {filter}` on `ChangeZone` (CR 509.4): Aetherplasm.
- `SourceController` as the player who draws and sacrifices when an opponent activated the ability (CR 109.5 against 602.2): Soul Ransom.
- `Not` in the source filter of a prevention, asked again for each damage (CR 609.7b): Inspire Awe.
- A `DamageDone` trigger with a spell on the stack as the source: Flame Channeler.
- `CastFromZone` for the turn with a filter on the card, here exactly three colors (CR 105.2): Meeting of the Five.
- An activated ability from `Exile` (CR 113.6b): Mister Immortal.
- Condition `TappedForCost {cost: Teamwork}` on a trigger for becoming tapped (CR 702.194a): Agent Maria Hill.
- A sacrifice of several different kinds inside a choice for each player: Catch (its other half).
- Property `HasNonManaActivatedAbility` of a target: Ravager Wurm.
- Property `CouldHaveAttackedThisTurn`: for a creature that stayed home, was an attack possible when attackers were declared (CR 508.1a): Season of the Witch.
- `HasKeywordKind: Disturb` for a card in a graveyard or hand (CR 702.146a): Shipwreck Sifters.
- `ModifyCost` with `cast_variant: "Dash"`: only the dash cost becomes less (CR 702.109a, 118.9): Warbringer.
- `ForceBlock` with `attacker: ParentTargetSlot`: the second target must block the first one (CR 509.1c): Feral Contest.
- `OpponentDealtDamage {window: ThisGame}` and `DealtDamageThisGameBySource`: who was dealt damage by this same object this game, planeswalkers too (CR 400.7): The Fallen.
- Condition `SourceIsPairedWith {filter}` (CR 702.95a): Tarelily, Lovestruck Archer.
- `Choose` with `visibility: Secret`: the number is hidden from the others until it is used: Ominous Lockbox. An opponent's view must not contain it.
- `CantBlockMatching {filter}`: creatures of a type can't block creatures of yours. The last line of this card can be read in two ways. I read it as: they can't attack at all, and they can't block creatures you control. Crow Scarer. Someone else should read it too.

## Cards that no format allows

They get a record so that we don't play them wrongly. Nobody has to build these.

`ColorsOfWornTop` (The Big Top), `FlavorTextLineCount` (Hardy of Myra's Marvels), `HeadAboveSourceBar` (Bar Entry), `SilverBorderedOrAcorn` and `InAnyVisibleGame` (Ass Whuppin'), `NameWordCount` (Double Header), `WearsHatInArt` (Goblin Haberdasher), `TransformIntoThirdSide` (Incubation Triformer), `PrintedInSet` (Keeper of the Secret Lair), `Emblem` and `GameplayTracker` as targets (Naturalize 2), a shuffle into the library with `transformed` (Plant a Sapling), `NotOriginallyPrintedIn` (Sheoldred's Terror), `PassLibraries` (Wheel of Not Ideal).
