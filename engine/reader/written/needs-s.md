# Part S: what the first drafts still need

The drafts are in [part-s-first.json](part-s-first.json): 73 records for 84 names. "Accepted" and "refused" are what `lab written`
says on 2026-12-30. No other draft of these cards was read before writing.

- Accepted (15): Arlinn, Ballista Watcher, Ballot Broker, Brago's Representative, Deanna Troi, Dragon Grip, Drowner of Truth,
  Elbrus, Flesh, Hidetsugu Consumes All, Magnigoth Treefolk, Mysterious Pathlighter, Noble Quarry, Ore-Rich Stalactite,
  Ultra Magnus.
- 31 of the names are back faces whose card has a first draft under the name of its front face already, in batches 13 to 43.
  This file has a second, independent reading of both faces of each of them.
- No record, because phase's own is complete and right and only the engine misses a rule (9): Aboleth Spawn, Fear of Sleep
  Paralysis, Firebender Ascension, Galactus, Gate Smasher, Konda's Banner, O-Naginata, Serum Powder, Strict Proctor.
- No record, because there is nothing to write (2): Boltwave (the paper card plays today, and the entry with a second face is a
  digital card), Summoner's Bond (a Conspiracy, which we leave out).

## Mechanisms for several cards

- **The word "draft" in a text.** `paper` in `engine/reader/records.blood` takes it for the digital mechanic and refuses every
  record of the card. The digital cards say "from its spellbook", which is a word of its own in that list. Aether Searcher, Animus of
  Predation, Cogwork Grinder, Cogwork Spy, Cogwork Tracker, Custodi Peacekeeper, Garbage Fire, Lore Seeker, Lurking Automaton, Noble
  Banneret, Paliano, Pyretic Hunter, Regicide, Spire Phantasm. With another spelling of that word in the text all these records are read.
- **`DraftNote`: what a player noted while drafting cards with this `card` name.** A game without a draft has none, so a number is 0,
  a set of cards, names or colours is empty, and there is no player and no right guess (rulings of 2014-05-29 and 2016-08-23). It is
  about the controller's own notes. A constant is enough until drafts exist.
  - `note: "HighestNumber"` and `"NumberOfRemovedCards"` as a quantity: Custodi Peacekeeper, Garbage Fire, Lurking Automaton, Pyretic Hunter, Cogwork Grinder.
  - `note: "Name"`, `"Colors"`, `"RemovedCards"` and `"ExiledCards"` as a property (it has such a name, one or more of these colours,
    or is one of these cards): Aether Searcher, Noble Banneret, Regicide, Animus of Predation, Arcane Savant, Caller of the Untamed, Volatile Chimera.
  - `note: "Colors"` as the `color_options` of mana: Paliano, the High City. `note: "Player"` as a player filter: Cogwork Tracker.
    `note: "GuessedCorrectly"` as a condition: Spire Phantasm.
- **An entry with no parts.** All lines of the card are kept or stand in `fields`, and `parts must be a nonempty array` refuses it: Cogwork Spy, Lore Seeker, Qasali Ambusher.
- **`CopyKeywordVariantsFromMatchingCards`** (`keyword`, `filter`): it has that keyword in each form that a card of the group has it, such as
  hexproof from white (ruling of 2020-01-24). The word is the one of the draft of Cairn Wanderer in batch 28: Wretched Bonemass, Soulflayer, Animus of Predation.
- **A trigger that hears an ability trigger**, phase's mode `AbilityTriggered` (CR 603.2, 603.3b): Strict Proctor, Aboleth Spawn, Firebender Ascension. Phase's records are right.
- **`AttachmentRestriction`** (CR 701.3b, 704.5n): the equip ability can target any creature, but the Equipment isn't attached to one that doesn't fit, and comes off one that no longer fits. Gate Smasher, Konda's Banner, O-Naginata. Phase's records are right.
- **`GrantReplacement` in a static ability or on a token, and `LoseReplacement`** (`replacement`): a permanent has, or loses, "prevent all damage that would be dealt to it" (CR 113.10, 613.1f). Caduceus, The Girl in the Fireplace (has), Glittering Lion, Glittering Lynx (loses). Phase gives the last two the ability instead of taking it away.
- **`ExileCastPermission` with `frequency: "OncePerTurn"`**: one spell each turn from the linked cards, and lands without that limit: Hedonist's Trove. Once in each own turn, a land or a spell, with `cost: "WithoutPayingManaCost"`: Hauken's Insight.
- **`AlternativeKeywordCost` for `Echo` and `PowerUp`**: Thick-Skinned Goblin, Advancing the Spirit. `OncePerTurn` means the first ability of the turn: after one that was paid for in full, the next isn't free.
- **A choice as something is attached**, `Attached` as the event of a replacement (phase has it for Sanctuary Blade), and `CopyChosen` as a modification (phase has it for Metamorphic Alteration): Dinosaur Headdress.
- **Craft materials that depend on each other** (CR 702.167): `shared_quality: "CardType"` (Eye of Ojer Taq), `one_each` (Throne of the Grim Captain: four different objects, one for each subtype), and the property `HasActivatedAbility` (The Enigma Jewel).
- **`DamagedThisWay` with `kind: "Players"` as the recipient of an emblem**: Chandra, Roaring Flame. **`PreviousEffectAmount` on the channel `Excess` after `excess`**: Megatron, Destructive Force.

## One card each

- Apex Observatory: `CardType.shared_among`: only a type that at least two of the materials have can be chosen.
- Caller of the Untamed: `choice_timing: "Activation"`: the card is chosen with X (ruling of 2016-08-23). It isn't a target.
- Curse of Leeches: `Transformed` as the event of a replacement: it is attached as it transforms, without a target (ruling of 2021-09-24).
- Deanna Troi, Mysterious Pathlighter and Thunderous Velocipede use a replacement instead of phase's static mode. The last one needs two entry replacements on one permanent, which the importer refuses.
- Development: `AnyOpponentPays` with the cost "you draw a card". `OriginalController` is the player who draws, and each round asks again.
- Enduring Angel: the event `LifeReducedToZero`, and the condition `SourceTransformedThisWay`.
- Fall: discarding the nonland cards among those revealed at random (`TrackedSetFiltered` after `RevealHand` with `random`).
- Fear of Sleep Paralysis: `CountersCantBeRemoved`. Phase's record is right (rulings of 2024-09-20: it also doesn't untap).
- Flamethrower Sonata: a `filter` in the event of `CreateReflexiveTrigger`.
- Galactus: `MustAttackDefender`. Phase's record is right. Cogwork Tracker needs the same mode with a noted player.
- Illusion of Choice: `ChooseVotes`: the controller chooses how each player votes this turn. The last one that resolved counts (ruling of 2016-08-23).
- Invasion of Arcavios: `SearchZones` in the library, the graveyard and `OutsideGame`. Research: `SearchOutsideGame` for up to four cards that go into the library.
- Invasion of Pyrulea: the property `DoubleFaced`, and `RevealedCardMatches` with any filter. Invasion of Tarkir: the number of cards shown for a trigger that comes when you do, also if it is 0 (rulings of 2023-04-14).
- Jetsam: `for_each_player` as the second paragraph of a spell whose first one had a `player_scope`, and `graveyard_destination_replacement` on `CastFromZone`.
- Locus of Enlightenment: `cap` on `GrantAllActivatedAbilitiesOf`: once each turn for each of these abilities.
- Marchesa, Resolute Monarch: `DealtDamageSinceYourLastTurn` with `damage_kind`.
- Misty Salon: the quantity `UnlockedDoorCount`. Smoky Lounge: mana for Rooms and doors only.
- Nacatl War-Pride: `MustBeBlockedByExactly`. If that is impossible, any number may block it, or none (ruling of 2007-05-01).
- Qasali Ambusher: `timing_permission: "AsThoughHadFlash"` next to `CastWithoutManaCost` in the casting options.
- Quantum Reduction: `Teamwork` as the origin of `AdditionalCostPaid` in a casting option. The cost is paid after the spell is announced, so the permission has to bind the payment (CR 601.3c).
- Rootwater Shaman: the property `EnchantsExactly`: an Aura spell with "enchant creature".
- Sasaya: `RevealHand` as a cost. Sasaya's Essence: a `count` for `TriggerEventManaType`, and each of these mana can have another type that the land made (ruling of 2005-06-01).
- Serum Powder: an action in the mulligan. Phase's record is right (CR 103.5b).
- Shadow the Hedgehog: the property `ManaSpentToCastFrom`: at least that much mana from such a source was spent on the spell.
- The City on the Edge of Forever: `PhaseOut` with `scope: "All"`, and the static mode `CantPhaseIn`. The Girl in the Fireplace also needs a token with vanishing.
- The Great Work: a permission from an effect for all graveyards.
- The Master, Multiplied: `CantCauseSacrificeOrExile` with `by: "TriggeredAbility"`. Phase leaves out that only triggered abilities can't do it: a spell or an activated ability can still make you sacrifice the tokens (CR 101.2).
- Toralf: the property `OtherThanTriggerObject` on a target that can be anything.
- Wall of Shadows: `CantBeTargetedByWhatTargetsOnly`. A spell with one mode for other targets can still target it (ruling of 2004-10-04).

## Lines about a draft

They do nothing in a game: line 0 of each of these cards, and also line 1 of Animus of Predation, Cogwork Grinder and Noble Banneret. The first
line of Arcane Savant, Caller of the Untamed and Volatile Chimera happens before the game and needs cards that were drafted.

## Where phase's record is wrong although it is complete

- Arlinn, the Moon's Fury: she is a planeswalker as well in phase's record. She only is a creature until end of turn (CR 205.1a).
- Hedonist's Trove: phase exiles the graveyards of all opponents, and its limit of one spell is for all spells of that player.
- The Grim Captain: phase lets you put any creature card in exile onto the battlefield.
- Torrent Sculptor: phase puts the counters on the exiled card.
- The Master, Multiplied: phase's rule isn't limited to triggered abilities.
- Wretched Bonemass: phase counts only cards that you own. A creature that you controlled can belong to somebody else.
- Mindbreak Trap and Ertai's Scorn: phase adds up the spells of all opponents. One opponent has to have cast three (two) of them, which only
  makes a difference with more than two players. Corrected in `found-s.json`, which waits for a second reader.
- Smirking Spelljacker: "if a card is exiled with it" is always false with phase's count (row 108 of the list of engine faults). Also in `found-s.json`.

## For the importer

- A paragraph that starts with `TargetOnly` takes over the condition of the paragraph before it. `TargetOnly` makes no step, so the next
  step looks back at the wrong one (`goes_on` in `chain`). With Flesh // Blood fused and a condition on the counters, Blood would deal no damage
  when Flesh's card is gone. The draft of Flesh has no condition for that reason.

## A random card from all of Magic, and "Partner:King and Queen"

- The King of Grixis and The Queen of Wolves have records in `accepted.json` with words that nobody has built yet. Commander doesn't
  allow either card.
- `{"Partner": {"type": "KingAndQueen"}}` is their own partner group. Phase writes the general partner for it, as it does for
  "Survivors" and "Father & son".
- `RandomCard` with a `filter`, as a `target`, is a card chosen at random from all cards that fit. `CreateCardCopy` makes a copy of its
  `target` that `CastFromZone` of `LastCreated` can cast.
