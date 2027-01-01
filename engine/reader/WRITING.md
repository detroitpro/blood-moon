# Writing card records

Run `blood run bench.main -- card "CARD"` to see the current printed text, rulings, and phase record ([the workbench](../../docs/ENGINE.md#the-workbench)).
Find a playable card with a similar interaction and inspect its record the same way.
Check targets, choices, timing, durations, and references between instructions against the rulings.
If the meaning or its representation is unclear, leave the card out and report the open question.

## Record format

Use a JSON object keyed by the exact name of the front face. Each entry is an array of face edits.
Use `face: 0` for the front and `face: 1` for the back. A part gives the destination `list`
(`abilities`, `triggers`, `static_abilities`, or `replacements`), the zero-based printed
`line`, the zero-based slot `at` in phase's list, and the replacement `record`.
Use `from` when phase put the unread part in a different list. For several records
that replace the same slot, repeat the slot and line in the order they should appear.
Use `last` for the inclusive end of a block, such as an ability with modal choices.
The reader supplies `description` from the numbered lines. Omit descriptions,
mode descriptions, prompts copied from the printed text, and all other printed wording.

A known phase part or a grammar repair takes priority over an ordinary written slot edit.
Use `correct: true` on a slot edit when Phase read the line but recorded the wrong rule.
The slot and printed line still have to match. Mark every replacement for that slot the same way.
Keep these drafts in `written/corrected.json` pending independent review.
Use `all: true` when an unread face needs to be rebuilt, such as when phase dropped
an instruction. Add `misplaced: true` to rebuild a face whose existing parts are in
the wrong lists even if phase reports it as complete. The replacement supplies all
four lists. Omit `at` and `from`, account for each printed line,
and use `keep` for line numbers represented by retained fields such as keywords. A keyword whose rule is in phase's triggers or abilities, such as bushido or casualty, is not enough in `keep`: write those parts too. `lab written` calls a card `lost` when parts of phase's record have no part of yours. When the card loses nothing, say why in `gone`.
Use `fields` to revise those top-level rule fields when needed. The other text of a cleave cost is the field `cleave_variant`, with all four lists.

## A second half that the card file leaves out

The file has the cards with aftermath as cards with one face. The entry of such a card brings the second half along:

```json
{"First Half": [{"face": 1,
  "new": {"name": "Second Half", "mana_cost": {"type": "Cost", "generic": 1, "shards": ["Blue"]},
          "card_type": {"supertypes": [], "core_types": ["Sorcery"], "subtypes": []}},
  "fields": {"keywords": ["Aftermath"]},
  "parts": [{"list": "abilities", "record": {}}]}]}
```

`new` holds the name, the mana cost and the types, and nothing else. There is no printed text, so a part has no `line`, and `all`, `keep` and
`correct` have no meaning here. The card becomes a split card (CR 709), and who may play it, its picture and its printings are those of the first
half. When the file has another card's face in this place, the entry says `"misplaced": true`, and otherwise that is refused.
The first half can have an entry of its own in the same list, in the usual form.
Take the name, cost and types from the official card, because no check here can see that they are wrong. A second writer writes them again.

## Checking a draft

Run `lab written CARDS.json FILE` to check anchors and see which cards are complete and
which the importer accepts. Use labels that occur in phase's card data or that the importer reads. Combine
existing effects, conditions, amounts, and references when they express the whole
ability. If the representation is unclear or needs another rule, describe the gap
in [needs.md](written/needs.md). A complete record can still need engine support.

Have a second writer work from the same card list and source data independently.
Run `lab written CARDS.json A B` to compare the compiled rules after normalizing the
order of independent filter predicates. A card must be complete and compile on both
sides to agree. Resolve disagreements before copying entries to `written/accepted.json`,
which lab, the count job, and the server use. Keep drafts in separate files.

## Batches

Keep each group of 150 names in its own candidate file, starting with `written/batch-02.json` for names 121 through 270. The file includes the names that have complete drafts. The notes on the other names are in [needs-first-drafts.md](written/needs-first-drafts.md). Use a companion Markdown file with the same batch number for test cases that a replay cannot cover.

## Reusable rule records

- A trigger at the beginning of the second main phase has the `phase` `SecondMain`. `PostCombatMain` is every main phase but the first (CR 505.1a, 505.1b).
- When all players choose before anything moves (CR 101.4), give the step `player_scope` and `scope_timing: "SimultaneousInstances"`. The step is a `ChangeZone` with `target_choice_timing: "Resolution"`, or a `TargetOnly` for a choice that a later step uses as `TrackedSet` 0. No player learns the choice of another one before their own. A second `TargetOnly` with `same_choice: true` belongs to the choice before it.
- A target that is an `Or` of a permanent and a card with `InZone` `Hand` is one choice between the board and the player's own hand. It can only be exiled.
- After such a choice of hand cards, `Reveal` with `TrackedSet` 0 shows them, and a `ChangeZone` to the battlefield with `TrackedSetFiltered` moves those that fit `filter`; `lowest: "ManaValue"` leaves only the lowest of these. `ShuffleRestOfHand` shuffles all cards that weren't chosen into the libraries of their owners.
- Use `CreateDelayedTrigger.capture_amount` for a quantity fixed when the instruction resolves and `CapturedAmount` to read it in the delayed effect. Use `Main` for the next main phase, or `gate: "AfterCreationTurn"` to restrict a delayed phase to a later turn. A delayed effect can use `ParentTargetController` or `ParentTargetOwner` to refer to the player when the trigger was created.
- For `SetLifeTotal`, give the player filter as `target` and the new total as `amount`. Use `AllPlayers` when each player sets a total.
- When resolving a trigger that names its event object as the damage dealer, use `DealDamage` with `damage_source: "TriggeringSource"`.
- To announce the source for `PreventDamage`, use an `And` filter with a `ParentTargetSlot` for the new target's index and the source filter. For a shield in both directions, use two prevention steps that refer to the same announced target.
- To let the owner of each affected card play it from exile, use `GrantCastingPermission` with `grantee: {"type": "ObjectOwner"}` and the linked set as its target. A permanent permission follows that exile incarnation.
- Use `GraveyardCastPermission` with `affected: {"type":"SelfRef"}` and `cost: {"type":"Composite","costs":[...]}` for a card that can cast itself from its graveyard for a separate mana and nonmana price.
- Use `GraveyardCastPermission.frequency: "OnceEachTurn"` with `MilledThisTurn` for actual mills, or `ZoneChangedThisTurn` with `from: "Library"` and `to: "Graveyard"` for all such moves. Set `pool: "AllGraveyards"` to include other players’ graveyards and `play_mode: "Play"` to include lands. Give separate `Land` and `Cast` rules their own frequency when each has a separate limit.
- Use `CastFromZone.zones: ["Hand","Graveyard"]` with a typed card filter and a `PayLife` cost whose `amount` is a `Ref` to `ChosenSpellManaValue` for an immediate cast from either of those zones.
- Pair `GraveyardCastPermission.only_cost: "Sneak"` with a continuous `AddKeyword` modification giving `{"Sneak": COST}` to the same graveyard filter under the same condition.
- Use `GrantCastingPermission` with `ParentTarget` and `PlayFromGraveyard` in `Cast` mode. For an end-of-turn cast watch, follow it with `WheneverEvent` for `SpellCast` using `ParentTarget`, `Controller` and `EndOfTurn`. Its action can use `GainActivatedAbilities` from `TriggeringSource` until end of turn.
- For a permission usable only during the controller's next turn, use the `UntilEndOfNextTurnOf` duration with `only_during_next_turn: true` on `PlayFromExile`.
- Use `PlayFromExile.single_use: true` when its player can play one card from a group. For `CastFromZone` with a duration, use `LingeringPermission.budget: "SharedSingleCast"`. Each resolution creates its own shared use.
- To skip the untap step of an extra turn supplied by the same ability, follow `ExtraTurn` with `SkipNextStep` with `scope: "extra_turn"` and the same player.
- For a generic spell cost change created during resolution, grant a `ModifyCost` static definition to the controller with `GrantStaticAbility` and `origin: "Resolution"`. Put the duration on the ability. The importer supports end of turn and the start of the controller's next turn.
- To exile a targeted player's hand privately, use `ChangeZoneAll` from `Hand` to `Exile` with a `Player` target and `face_down: true`. `AtNextPhaseForPlayer` accepts `player: {"type": "ParentTarget"}` for that target and `gate: "AfterCreationTurn"` to exclude the current turn. A delayed instruction can refer to the exiled group as `TrackedSet`.
- Use `Team` for the controller and their teammates. It can be a typed object filter's `controller`, the player for a turn total, or the player scope of a repeated instruction. In individual games it selects just the controller.
- Use `SearchLibrary.target_player` with a `Player` filter when the target searches their own library. A following `Shuffle` with that player refers to the same target.
- Use `UnattachAll` with a specific attachment and `Any` for whatever it is attached to. For a group of attachments, give the attachment filter and the host.
- For a card that is put onto the battlefield attached to something, give the `ChangeZone` the field `attach_to`: `SelfRef`, `AttachedTo`, `TriggeringSource`, or a described permanent, which its player chooses then. `CopyTokenOf` and `RevealUntil` have it too, also with `LastCreated`. Phase's own record often leaves this out. `enters_attached_to` is the older word.
- For an ability from a certain source ("an ability from an artifact source"), give the `StackAbility` the field `source_filter`, with a filter for that source. The importer reads the common words itself.
- "Red permanents and spells are colorless sources of damage" is a static ability with the mode `{"type": "ColorlessDamageSources", "colors": ["Red"]}`. "Players can't play lands with a name originally printed in a set" is the mode `CantPlayLand` with `Land` and `OriginallyPrintedIn` in `affected`.
- `SharesQuality` with `CreatureType`, `CostPaidObject` and the relation `SharesWithEach` compares with both creatures that were tapped for the ability. `SeparateIntoPiles` with `TrackedSet` can be made by the `Controller`, with `AnOpponent` as `chooser`.
- "Gets -X/-Y, where Y is X or its toughness minus 1, whichever is smaller" is the modification `WeakenBy` with `value`. In a filter of an Aura, `controller` can be `EnchantedPlayer` for the controller of the enchanted creature, and `DefendingPlayer` for the player it attacks.
- "Pay {R} any number of times" is a `Mana` cost with `"repeat": "AnyNumber"`, and what follows counts it as `RepeatedPaymentCount`. "Pay {R} up to three times" is an `optional` `PayCost` with `repeat_for` 3, and the text after it has the condition `WhenYouDo`. "Up to three times" adds `"most": 3`. "When you do, choose up to that many" has `RepeatedPaymentCount` as the `dynamic_max_choices` of its `modal`.
- Use `PreviousEffectAmount` for the number of cards actually discarded. Use `ObjectManaValue` with `Recipient` for a stat bonus that reads its own target.
- Use `DamageAll` with the creature filter and `player_filter: {"type": "TargetPlayer"}` when one damage event affects both the announced player and creatures connected to them.
- `PreventDamage` accepts an end-of-combat deadline or the beginning of the effect controller's next turn. Put the same deadline on each step of a two-way shield.
- For a permanent with a second ability tied to the cards its first ability exiles, set `ExileTop.link_to_source` on the first ability. Use `CardsExiledBySource` to count the linked cards and `ExiledBySource` to move them.
- Use `ExileTop.face_down` to conceal a card immediately and `HideawayConceal` to let a specified player look at the linked exile group. Add a separate `GrantCastingPermission` when that player may play the cards.
- Use `LandsPlayedThisTurn` for a land play count and `DamageDealtThisTurn` with an unrestricted source for total damage to a specific player. Damage is distinct from life lost, including when infect changes the damage result.
- For additional land plays this turn, use `GenericEffect` with `UntilEndOfTurn` and an `AddStaticMode` modification for `MayPlayAdditionalLand` or `AdditionalLandDrop`. The permission applies after resolution and uses the usual land-play timing and limits.
- Use `SkipNextTurn` for a player's next turn, including an extra turn. `SkipNextStep` with `scope: "next_occurrence"` supports a player's next untap step, draw step or combat phase. It does not identify a specific extra turn or every combat of a turn.
- Use `activator_filter` with `All` or `Opponent` for a battlefield ability that permits another player to activate it. Combine `DuringYourTurn` and a `CurrentPhaseIs` condition to restrict the step of the activating player's turn.
- Use `PropertyAggregate` with `source: {"type": "TrackedSet"}` for a sum or maximum over the cards actually moved by the immediately preceding instruction. It uses each object's characteristics before the move. `ParentTargetSlot.index` still refers to the announced target by its zero-based position after the tracked group changes.
- Use `DuringPlayersTurn` with `Controller`, `Opponent`, or `TriggeringPlayer` to compare the named player with the active player.
- Use `ToggleTapState` with the battlefield filter as `target` when everything in the group switches tapped state together. The group is determined before any changes and a stun counter can replace untapping.
- `SetTapState` and `ToggleTapState` take `player` when the text says that another player taps ("they tap all lands"). Triggers on "whenever you tap" ask for it. A choice with `target_chooser` needs no `player`: who chooses is who taps.

- To choose one permanent from earlier targets as a spell resolves, use `ChooseFromZone` with `zone: "Battlefield"`, `candidate_source: "ParentTargets"`, and `count: 1`. The following instruction uses `ParentTarget` for the selection. Repeat the choice when the instructions allow the same permanent to receive two different counters.
- For a choice from permanents that just entered, use `candidate_source: "Tracked"`. The choice uses the actual arrivals and excludes objects that have since left.
- When a private look offers one card onto the battlefield tapped or, if declined, requires a card into hand, put the random bottom order on the first `Dig`. Follow it with a `Dig` that uses `source: "prior_look"` and negates `OptionalEffectPerformed`. The second step uses the same cards.
- For combat declaration rules, use `ControlCombat` (`attacks`, `blocks`) with `UntilEndOfTurn` or `UntilEndOfCombat`; `ForceAttack` with `target`, `required_defender` (`Typed`, `SelfRef`, or `AnyPlayer`), and `duration` (`UntilEndOfTurn`, `UntilYourTurn`, or `UntilEndOfNextTurnOfTarget`); `AttackLifeTax` (`amount`, `defended`, `duration`); `MustBeBlockedByAtLeast`, `TappedCanBlock`, `BlockAsReach`, `AttackerChoosesBlocks`, `ExtraBlockersDynamic`, `AllOrNoneAttack`, `AtLeastOneAttack`, `CombatMinOthers`, `NeedsCombatPartner`, `JoinsAnyAttack`, `TriggersAllAttack`, `MustAttackHostController`, `BlockManaTax` (`cost`, `filter`, `on_blocker`), `AttackNonManaTax`, and `BlockNonManaTax` (`kind`: `Life`, `Sacrifice`, `ReturnToHand`, `TapOther`; `count`, `filter`, `attacker_filter`, `per_blocker`) as static modes; `MustAssignUnblocked` and `AssignNoCombatDamage` for mandatory combat damage assignment rules; `not_declared_as_attacker: true` on `Taps` triggers; `per_defender: true` on filtered attack triggers; `CombatRelation` with `subject: "AttachedTo"`; `AttackingKind`, `AttackedBattleThisTurn`, and `ControllerControls` as filter properties; `ControlsMost`, `AttackingPlayerAlone`, `AttacksDifferentPlayers`, `OneOtherAttacker`, and `AnyPlayerMatches` (`BeingAttacked`) as conditions; `BeingAttackedPlayers` as a live count; `OtherAttacker` and `BeingAttacked` as references; `AttackingPlayer` and `NotOwner` as player sides; and `BeforeAttackersDeclared`, `DuringDeclareAttackers`, `BeforeBlockersDeclared`, `BeforeEndOfCombat`, or `AfterBlockersDeclared` on casting or activation restrictions.
- For one public battlefield choice from each opponent's permanents, give `ChooseFromZone` a `zone_owner` of `{"Each":"Opponents"}`. Set `chooser` to `Controller` or `ScopedPlayer`. To let each player choose anywhere on the battlefield, use `AllOwners` and `chooser: {"Each":"Players"}`. The next instruction can use `TrackedSet` for all selections. `PutCounterAll.by_chooser` places that player's counters on their own selection.
- In a `PropertyAggregate` over a `TrackedSet`, use `scope: "ScopedPlayer"` to match the objects' controllers immediately before the move. Supply `destination` to count only actual arrivals in that zone.
- Use `SourceEnteredControlThisTurn` for the current incarnation coming under the effect controller's control, including entering under their control. `WasCast.controller: "You"` checks the original caster.
- A named or object `Vote` can use `visibility: {"type":"Secret"}` so ballots become public together before resolving the outcome. The current object outcome exiles the top-voted permanents.
- For two dice without a modifier or result table, `RollDie.choose_one` lets the controller select one result. Use `ChosenDieResult` and `OtherDieResult` in later quantities. `DestroyAll.minimum_power` can read that result after the roll.
- For revealed library cards, use `SeparateIntoPiles` with `pile_source: {"type":"RevealedFromLibraryTop","data":{"count":N}}`, `partition_subject: {"type":"AnOpponent"}`, and `chooser: {"type":"Controller"}`. For a target player's battlefield, use `Battlefield`, set the partition subject and chooser to `Target`, and give the player filter as `target_player`. Pile outcomes refer to `ParentTarget`.
- `ExchangeControlGroups` freezes both players' groups before either gains control. Supply `other_player`, the shared battlefield `filter`, and `UntilEndOfTurn`. `untap_before` and `untap_after` preserve the order of the untap instruction. `TrackedSet` in the next step names the affected set.
- Use `SacrificeDistinct` with a `chooser` and two battlefield `filters` when players must sacrifice something from each category together. A permanent cannot satisfy both categories when another object allows both requirements to be met.
- Give `PayCost` a `repeat: "AnyNumber"` for a fixed mana payment the controller can repeat. A `WhenYouDo` follow-up reads `RepeatedPaymentCount` as the number of successful payments.
- `SourceSpellNumber` tests the ordinal `n` of the source among its controller's spells that turn. `ZoneChangeCountThisTurn` from `Battlefield` to `Exile` can count qualifying permanents as they last existed on the battlefield.
- Use `ChooseAndExileRest` with `zone: "Graveyard"` and `chooser_scope: "EachOpponentSelf"` for opponents who keep cards in their own graveyards and exile the rest together. `ChooseFromZone` with `zone_owner: "TargetedPlayer"` makes a choice from the announced player's graveyard and accepts either that player or the controller as chooser.
- Use `Earthbend` with a controlled land as `target` and a counter `count`. The importer also recognizes phase's equivalent sequence of animation, counters, delayed return, and keyword registration.
- More words for combat, from the drafts of part K: `ReselectAttacked` (`attackers`, `to`: `Any`, `AnotherPlayer`, `Join` or `TargetPlayer`), `ChangeBlocks` (`target`, `how`: `Remove`, `Another`, `SwapBlockers`, `SwapAttackers`), `ExchangePower` (`target`, `with`), `CopiesAttackOtherOpponents` (it also sacrifices the copies at the end of combat), and `attack_destination` on `ChangeZone` (`Player` or `EachPlayer`, with `scope`: `Player` or `PlayerOrPlaneswalker`). Conditions: `ControlsMost`, `OneOtherAttacker`, `AttacksDifferentPlayers`, `NoOtherAttackerAtDefender`, `FirstAttackWithTotalPower` (`minimum`), and `AnyPlayerMatches` over `BeingAttacked`. Statics: `HasteAgainstOpponents`, `SizeElsewhere`, `DamageToPlayer` (`as`: `Infect` or `NoLifeLoss`) and `MaximumHandSize`. An attack trigger with `per_defender: true` triggers once for each attacked player or planeswalker. For the controller of the creatures that dealt combat damage write `ParentTargetController`; `TriggeringPlayer` is who was hit.
- For a basic land type, use `Choose` with `choice_type: "BasicLandType"`. With `persist: true` in an entry replacement, a static ability reads it with `SetChosenBasicLandType` (it is that type) or `AddChosenSubtype` with `kind: "BasicLandType"` (in addition to its other types). Without `persist`, a following `GenericEffect` in the same text reads the choice made on resolution.
- A `Destroyed` trigger hears a spell or ability destroying something. `valid_card` is what is destroyed, and `valid_target` is the player whose spell or ability does it, who is then `TriggeringPlayer`.
- `die_result: {"Natural": 20}` on a `RolledDieOnce` trigger asks for the number on the die, and `{"Natural": "Highest"}` for the most that die can show. The other forms ask for the result after modifiers.
- In a `CantBeCast` rule and in the `dynamic_count` of `ModifyCost`, `ScopedPlayer` is the player who wants to cast the spell.
- `cast_cost_modifier` with `mode: "Raise"` on `PlayFromExile` makes spells cast with that permission cost more.
- `ReplaceWith` for land mana takes `amount: 1` for a single mana and `minimum_amount` when it applies only from that much mana on.
- `Prevention.amount: {"AllBut": N}` prevents all but N of the damage. `{"Freerunning": {"type": "NonMana", "data": COST}}` is a freerunning cost other than mana.
- For a rule that lasts for a while, such as "you may activate loyalty abilities twice this turn", use `CreateEmblem` with a `duration`: `UntilEndOfTurn`, `UntilYourTurn`, or `UntilEndOfNextTurnOf` the `Target`. `recipient` is the player the rule belongs to, and "you" inside it is that player. Changes of characteristics don't belong here, because they only apply to what is there when the effect begins (CR 611.2c).
- `countered_spell_zone: {"type":"Library","position":POSITION}` puts a countered spell into its owner's library. `ControllerChoosesTopOrBottom` lets the player who counters it choose.
- `CopySpellForOtherTargets` makes a copy for each other target the spell or ability could have. `filter` limits them to a group, and `copier: "TriggeringPlayer"` gives the copies to the caster.
- An Aura with `Enchant` and a player attaches to that player. `AttachedTo` as `valid_target` and `EnchantedPlayer` as `controller` are the enchanted player.
- When another player chooses something of theirs on resolution, give the filter `controller: "ScopedPlayer"` and `target_choice_timing: "Resolution"`. With `TriggeringPlayer` as the controller, the controller of the ability would choose.
- `ControlsMost` is also true for a tie. `strictly: true` asks for more than each other player.
- `Difference` is the distance between two numbers: 3 and 5 give 2, and so do 5 and 3. For "how much more", use `PositiveDifference`, which is 0 when there is no more. For "A minus B", which can be negative, use `Add` with `Negate` around B.
- `WasMonarchAtTurnStart`, `UntappedLandsAtTurnStart`, and `LifeTotalAtTurnStart` look back to the beginning of the turn. A `LosesGame` trigger hears that a player lost, and `TriggeringPlayer` is that player.
- `PermanentSacrificedToActivate` after `ActivatedAbilityIsNonMana` in an `And` limits an activation trigger to abilities that a permanent was sacrificed for.
- `multi_target.max` can be `RepeatedPaymentCount` with a `min` of 0: "up to that many targets".
- `CastWithAlternativeCost` takes any price: mana, energy, life, a discard. `timing_permission: "AsThoughHadFlash"` and `frequency: "OncePerTurn"` belong to it. The spell can come from the hand or, for a commander, from the command zone.
- `GameLoss` as the event of a replacement needs `valid_player: "You"` and an `execute` that says what happens instead.
- `Discard.filter` asks for one kind of card. For "discards all cards that ...", use a `ZoneCardCount` with `zone: "Hand"`, `scope: "ScopedPlayer"` and the same filter as the `count`.
- `MaxUntapPerType` limits what untaps in a player's own untap step. Give `affected` when it is only for some players.
- `LosePlayerCounters` with a `counter_kind`, `LoseUnspentMana`, and `ExchangeZones` with `zones: ["Graveyard","Library"]` are effects for a player. `CantBecomeMonarch` is a static mode for one.
- `IsInitiative.player` can be `ScopedPlayer`, for example inside `AnyPlayerMatches` with `BeingAttacked`. `ScopedPlayerIsController` tells that player apart from the controller.
- `CantPayCost.except_mana_abilities` lets mana abilities cost life.
- `NoRepeatThisGame` on an activated ability is "choose one that hasn't been chosen". `min_x_value: 1` with a cost that removes any number of counters is "remove one or more".
- The filter of `RevealUntil` can read `PreviousEffectAmount`, such as the result of a die.
- `PlayFromExile` with `grantee: {"type":"ObjectOwner"}` can last `UntilEndOfNextTurnOf` the `ObjectOwner`: each owner's own next turn.
- `ActivatedThisTurn` as a property is true for a permanent that had any of its abilities activated this turn.
- `MoveCounters` with `mode: "Put"` and no `counter_type` puts as many counters of each kind on the `target` as the `source` has. The source keeps its own.
- For a villainous choice, give `ChooseOneOf` the player who faces it as `chooser`: `EachOpponent`, `TriggeringPlayer`, `DefendingPlayer`, `ParentTargetController`, or a `PlayerAttribute`. Inside the two `branches`, `ScopedPlayer` is the player who chose, and `Controller` is still the controller.
- `OpponentGuess` with a `Proposition` asks a player whether the mana value of the card just chosen from a hand is more than `rhs`. The `guesser` is `DefendingPlayer` or `TriggeringPlayer`. A condition reads the result as `{"type":"EffectOutcome","signal":{"Guessed":{"outcome":"Incorrect"}}}`.
- For "for each player, target ...", write a filter with `controller: "TargetPlayer"` and a `multi_target` with a `min` of 0 or 1 and a `max` of `PlayerCount`. `All` includes yourself, `Opponent` doesn't, and a `PlayerAttribute` limits it to the players for whom it is true as the targets are chosen. In a graveyard, the controller is the owner.
- After a `Sacrifice` of earlier targets, the `player_scope` `PerformedActionThisWay` with `action: "Sacrifice"` is each player who sacrificed something.
- `FlipCoins` with `UntilLoss` and `most` stops at the first loss or after that many flips.
- `CastVariantPaid` knows `Madness`. A madness cost can have an {X}, and the spell keeps it.
- `TokensAgainstOpponents.token.count` can be more than one for each opponent. `haste` ends when the requirement to attack does.
- `GraveyardCastPermission.graveyard_destination_replacement: "Exile"` exiles a spell cast like this instead of putting it into a graveyard.
- `DigByCategory` with `each_required: 1` takes a card for each category that has one, and they go to hand.
- `GrantNextSpellAbility` also takes `EntersWithCounters` with one `P1P1`.
- `DamageReceived` with a player as `valid_source` hears each source that player controls on its own. `ParentTargetController` is then the controller of the source.
- `Choose` with `TwoColors` and `persist`, then `IsChosenColor` for either of them, and `ChosenColorsOf` for how many of them an object has.
- `Power` with `value: "Base"` is the base power.
- `for_each_target: true` on an instruction repeats it and what follows for each target. Inside it, `ParentTarget` is that target. `for_each_player` with `All` or `Opponent` does the same for players: `ScopedPlayer` is that player, and `Controller` is still you.
- `repeat_while` on the first instruction repeats the whole text while the condition is true afterwards: `EventOutcomeWon` for a clash, or `EffectOutcome` with `OptionalEffectPerformed` for "if you do".
- `PlayFromExile.play_window` with a `condition` is a permission that can only be used while that is true. `graveyard_destination_replacement: "Exile"` exiles the spell afterwards.
- More terms of `PlayFromExile`: `card_filter` takes any filter, and it is asked about the spell and not about the card. `one_per_card_type: true` allows one spell of each card type other than land. `on_use` is an instruction for each card played this way, and `ParentTargetOwner` in it is that card's owner. `on_cast` is the same for "when you cast a spell this way": nothing happens after a land. `while_on_top: true` after `RevealTop` of one card keeps that card face up and playable until it isn't on top any more.
- `PlayFromExile.duration` also takes `WhileHostOnBattlefield`, `{"UntilNextStepOf": {"step": "Upkeep", "player": ...}}`, `{"UntilEndOfCombatOnNextTurnOf": {"player": ...}}`, and `ForAsLongAs` with "they remain exiled".
- `GraveyardCastPermission.pool: "OwnGraveyardOrOutside"` also takes that player's cards from outside the game. In a Commander game nothing comes in from there.
- "Exile it. If you do, it gains 'Whenever ...'": write `gains_in_exile: true` on the `ChangeZone`, and the ability as a trigger of the card with `trigger_zones: ["Exile"]` and the condition `SourceExiledByItself`.
- `restrictions` of mana also take `Foretell`, `CumulativeUpkeep`, `ClassLevel`, `FaceDownCreatureSpell`, `MorphCostOrTurnManifestedUp`, `{"AbilityActivationOf": "Artifact"}` and `{"SpellWithKeywordKind": "Foretell"}`. Write "only for this or that" as one `{"Any": [...]}`.
- Costs of cards that belong together: `distinct_property: "Name"` on `Sacrifice` or `Discard`, `SharesQuality` with `Name` in the filter of a `Discard`, and `single_graveyard: true` on `Exile` from a `Graveyard`, which can be anybody's.
- More costs: `Exile` with `zone: "Library"` is the top card. `EffectCost` takes `SetTapState` to `Tap` with the `EnchantedBy` creature, and `GainLife` for each other player (`PlayerMatching`, `AllExcept`, `Controller`).
- `ModifyCost.cast_variant` (or the property `CastWithVariant`) changes what one way to cast costs: "dash costs you pay". `active_zones: ["Stack"]` with `Targets` `SelfRef` is a spell that makes those that target it cost more. `ReduceAbilityCost.frequency: "OncePerTurn"` is the first ability of an artifact each turn. In `cost_reduction` the condition `TargetsAmongYours` with a `count` asks how many targets are yours.
- `PlayFromExile.spell_keyword` gives the spell `Undaunted` or `{"Affinity": filter}`, and `enters_tapped: true` lets what enters with it enter tapped. `CastFromZone` with a duration takes `enters_tapped` too.
- `PlayFromExile.duration` and the duration of a lasting `CastFromZone` also take `WhileControllingHost` and `{"UntilNextTurnOf": ...}`. `invalidation: {"type": "UntilNextGrantFromSameSource"}` is "until you exile another card with this", and `graveyard_replacement: {"type": "Exile"}` the same as `graveyard_destination_replacement: "Exile"`, which a lasting `CastFromZone` takes too. `mana_spend_permission` works on every `CastFromZone`.
- `GraveyardCastPermission.required_cast_keyword` is "using its blitz ability", for `Blitz` and `Bestow`. Those keywords also take a cost with more than mana.
- `ProhibitActivity` with the duration `UntilNextTurnOf` its controller: `CastOnlyFromZones`, `ProhibitPlayFromZone` (spells and lands), `PlayLands` with `HasChosenName`, and `CastSpells` with only `SameNameAsParentTarget`.
- A price in colored mana: `ModifyCost.amount` with colored `shards`, for spells of a player or for the spell itself, also with a `dynamic_count`. With `reach: "ColoredManaOnly"` it comes off colored mana only.
- Costs: `Exile` from the `Graveyard` with `from_top: true` (the top card like that) or with `total_mana_value`, `Exile` from the `Stack` (a spell of yours), `EffectCost` `PutAtLibraryPosition` from the `Hand` to the `Top` or from the `Graveyard` to the `Bottom`, and `RemoveCounter` from other permanents with the count of X. `min_x_value: 1` makes that "one or more". An `additional_cost` can be a `Composite`, also of parts that all have `count: "all"`, next to a `Discard` whose count is `HandSize`.
- `CastWithKeyword` also takes `Evoke`, `Prowl`, `Freerunning`, `WebSlinging` (each with its cost) and `Ripple`. A static with only `AddKeyword` `SplitSecond` for spells you cast is split second for all of them.
- After `CopySpell`, `LastCreated` is the copy: "the copy gains haste". After a cast from an offer it is what was cast, also in `for_each_object`: "each player who owns a spell you cast this way". `TriggeringSource` is still the spell itself.
- `alt_ability_cost: {"type": "Waterbend", "cost": {"type": "SelfManaValue"}}` on `PlayFromExile` is "by waterbending {X} rather than paying its mana cost, where X is its mana value".
- An `additional_cost` can be `EffectCost` `Choose` with `CreatureType` or a `NumberRange` from 0. The permanent still knows the type.
- `play_window` of a permission can ask about `SelfRef`, which is what gave the permission. `to_its_target: true` on a `DamageDone` trigger is "deals damage to that creature", the target of the spell.
- `Choose` `Player` before a `Mana` whose recipient is `ChosenPlayer` is a mana ability for a player of your choice, and `player_scope: All` on a mana ability is mana for every player.
- `redirect_amount: {"Next": amount}` can be an amount such as X.
- `still_dealt: true` on a `PreventDamage` whose result is damage to the source's controller: nothing is prevented, and as much is dealt to that player.
- The restriction `NeverGeneric` is mana that can't be spent on generic costs. A mana ability can cost X ("tap X untapped tokens"), and then its count is the X.
- A `Total` of mana values in `target_constraints` can be `CostXPaid` for a trigger. An `AtNextPhase` with `gate: "ThisTurn"` is "the next combat phase this turn".
- `Companion` takes `EvenManaValues`, `OddManaValues`, `MinManaValue`, `MaxPermanentManaValue`, `PermanentsHaveActivatedAbilities`, `CreatureTypeRestriction`, `Singleton`, `NoRepeatedManaSymbols`, `SharedCardType` and `MinDeckSizeOver`. The starting deck decides once, as the game begins.
- Mana for others: the recipient `ScopedPlayer` is "that player" of a step, and `Player` is a target. `ChoiceAmongCombinations` of all pairs of colors is "two mana of different colors". `SpellProperty` `Commander` is mana for your commander only.
- `BecomesTarget` with a `valid_source` of `StackSpell` and a filter is "becomes the target of an Aura spell". For a trigger on a cast spell, `TriggeringSpellTarget` is the one thing that the spell targets, and `TriggeringSpellCreatures` all the creatures that it targets.
- "Unless they have it deal 3 damage to them" is an `unless_pay` with the cost `EffectCost` `DealDamage`. "Unless target opponent pays" is the payer `Typed` with the controller `Opponent`, and the words have to be in the text.
- `GraveyardCastPermission.enters_with_counters`: `[["P1P1", number]]`. `MadnessCast.cost` can be a `Composite` with life.
- `AlternativeKeywordCost` takes `Echo` and `PowerUp` too. `ReduceActionCost` with the action `Morph` and `mode: "Raise"` makes everybody's morph costs dearer.
- `GrantNextSpellAbility`: `WithoutPayingManaCost` is an offer, and `PayLifeInsteadOfManaCost` is life equal to the mana value. `CastWithKeyword` takes `Emerge` with `mana_cost` and `sacrifice_filter`.
- `ClashedPlayer` is the opponent in the clash of this resolution. `CreateEmblem.recipient` can be `DamagedThisWay` with `kind: "Players"`. `GrantReplacement` with a `ProduceMana` replacement lasts until end of turn.
- `TappedForCost` with `cost: "Teamwork"` is the condition of a trigger for a creature that becomes tapped, and `CastWithVariant` `Teamwork` is a spell cast using it. `SourceWasNthSpellCast` is settled as the spell is cast.
- `GraveyardCastPermission.grants_permanent` lists changes for the permanent that was played like this.
- `ExileCastPermission` with `who: "EachPlayer"`, `frequency: "OncePerTurn"` and `timing: "TheirTurnOnly"` is a permission each player has once in their own turn. `when_used` is what happens when somebody uses it.
- `GrantCastingPermission` with `Foretold` turns a card just exiled face down and makes it foretold. Its `cost` is `SelfManaCostReduced`, or 0 for only the card's own foretell cost. The filter `Foretold` finds such cards.
- `ModifyCost.dynamic_count` can be `TargetCountOfSpell`, with a `filter` for only some targets.
- `Choose` with `Opponent` and `selection: {"type":"Random"}`, or with `OtherPlayer`, names the player who is `ChosenPlayer` with `index` 0 afterwards.
- A replacement of `Moved` with `ChooseOneOf` and only `PutCounter` branches is "enters with your choice of a counter".
- `Dig.constraint` can be `DifferentPowers`. `ColorPairsAmong` counts the pairs of colours among objects that have exactly two. `CannotCastSpells` is mana for anything but spells.
- `BidLife` with `bidders` and an `opening_bid` (a number or `"Any"`) lets the high bidder lose that much life. That player is `ChosenPlayer` with `index` 0 afterwards, and `EventOutcomeWon` is true if it is the controller.
- An optional `ChangeZone` from `Hand` to `Battlefield` with `player_scope: All`, `starting_with: "You"` and `repeat_while: "AnyPlayerDid"` goes round until nobody puts a card down.
- A mandatory `Moved` replacement of `SelfRef` can do something as it enters: `Mill`, `ChangeZone` from a graveyard to exile, `PutCounter` on something else, `Choose` with `chooser: "AnOpponent"`, or a hand reveal for each opponent followed by `Choose` with `RevealedNonlandName`.
- `SeparateIntoPiles` also takes `Graveyard` (you separate, an opponent chooses) and `TrackedSet` (an opponent separates the cards just exiled, you choose). `CastFromZone` in `Play` mode as `chosen_pile_effect` plays the pile for free.
- An `Attached` trigger hears what becomes attached: `valid_card` is the Aura or Equipment, `valid_target` what it is attached to, which is `ParentTarget` in the text. The duration `ForAsLongAs` `RecipientMatchesFilter` `AttachedTo` ends when it moves on.
- `ForAsLongAs` `IsMonarch` of the `TriggeringPlayer` belongs to a `BecomeMonarch` trigger. `UntilNextTurnOf` the `Target` gives a target player words such as `CantLoseLife` until their own next turn.
- `ExileCastPermission.cost: "WithoutPayingManaCost"` plays the cards for free. The filter `ExiledBy` with `controller: "You"` finds cards that a spell or ability of yours exiled. `GraveyardCastPermission.cost_increase` is an amount of generic mana more.
- In a price for casting a spell, `SharesQuality` with the `reference` `CastingSpell` compares with that spell.
- A target player with conditions is an `And` of `PlayerMatching`, with a `ControlsCount`, a `PlayerAttribute` or `OpponentOfTriggeringPlayer` each. The conditions have to be true on resolution too.
- `NoteGreatestManaValue` after a discard notes who discarded a card with the greatest mana value, and `PreviousEffectAmount` is that value. `player_scope: NotedPlayers` is those players, and `ControllerIsNoted` asks for you.
- What follows an `optional` instruction only happens if the player did it. For "You may ... . Then ...", give the next instruction `sub_link: "SequentialSibling"`. An `else_ability` replaces everything that follows, so repeat in it what happens either way.
- `EffectOutcome` with `OptionalEffectPerformed` can be a part of an `And` or `Not`.
- `RevealUntil` with `kept_destination: "LibraryTop"` and `rest_destination: "Graveyard"` moves nothing if the card isn't found, and `OptionalEffectPerformed` says whether it was.
- `Dig.constraint` `TotalManaValue` can compare with an amount. `PutCounterAll` with `TrackedSetFiltered` puts counters on some of the cards just moved.
- `ObjectCreatureTypeCount` and `ToxicValue` measure one creature. `ObjectCountDistinct` knows `ManaCost`. `HasActivatedAbility` with `except_mana` is a property, and so is `OnlyWhile` with a `condition`: nothing fits while it isn't true.
- A `Vote` trigger hears that players finished voting. `Voters` as `player_scope` or in `PlayerCount` is the opponents with a vote for a `choice` of `Yours` or `Another`, and `and_you` adds you. A `Shuffled` trigger hears a player shuffling their library.
- `EntersWithMoreCounters` with `target: SelfRef` in a trigger of the spell itself gives the permanent more counters as it enters.
- `SpendManaAsAnyColor` as a static mode is "you may spend mana as though it were mana of any color". `spell_filter` and `activation_source_filter` limit it. With neither it is for every cost.
- `IgnoreHexproof` with `bypass_beneficiary: "You"` is for one player. Its `affected` can be an `Or` of the opponents and their permanents, in this order.
- `DrawTheGame` ends the game in a draw. `CouldProduceMana` with a `color` or `Colorless` asks what a land could make.
- `Dig` with `keep_count: 0` and a `player_scope` of `All` looks at the top cards of each library, and does nothing else.
- `ToHandAsItResolves` as the `modifier` of `GrantNextSpellAbility` returns the next such spell to hand.
- `SearchZones` with `zones: ["Graveyard","Hand","Library"]` and `zone_selection: "AnySubset"` lets the player choose where to search.
- `ModifyCost.maximum_reduction` is the most that a `dynamic_count` can take off.
- `AddKeyword` with `Lifelink` or `Deathtouch` works for spells on the stack too.
- `VoteCount` can still be read in the instructions after a `Vote`. Give the choices a `NoOp` each when nothing happens for one vote alone.
- `for_each_player` with a `DamageAll` that says `simultaneous: true` deals each player and their permanents as much as the amount is for that player, all at once.
- In a trigger for `Attached`, `EventObject` is the attachment and `EventTarget` what it is attached to now.
- `EventTime` around a condition asks only once. For "Whenever ..., if ..." leave it out: that is asked again on resolution (CR 603.4).
- `NameTopCards` with `players: All` lets each player in turn order name a card, then all top cards are revealed together. A player whose card has the name they chose puts it into their hand, the others go to the bottom.
- `TakeFromNeighbour` with a `filter` follows a `Choose` `Labeled` with `Left` and `Right`: each player takes one from the next player on that side.
- `MoveCounters` with `mode: "Move"` and `selection: "OneOfEachKindNotOnTarget"` moves one counter of each kind the target lacks. `selection: "AnyNumber"` lets the player choose how many of each kind, and `minimum: 1` makes it at least one in all.
- `Dig.constraint` `AtRandom` takes the cards that fit at random. `LandsAfterTapped` puts the chosen lands onto the battlefield after the other chosen cards, tapped.
- `when_used` and `frequency: "OncePerTurn"` also work for `TopOfLibraryCastPermission`. `GraveyardCastPermission.alt_cost` is the price instead of the mana cost.
- `SurveilledThisTurn` as a property finds a card in a graveyard that was put there by surveilling this turn. `RegeneratedThisTurn` with the scope `Source` counts how often a permanent regenerated.
- The constraint `NthDrawThisStep` with `n: 1` on a `Drawn` trigger is the first card drawn in each draw step.
- `PropertyAggregate` can sum over `Targets` ("total mana value of the targets") and over `CostPaidObjects` (what was discarded, sacrificed or exiled as the price).
- `AdditionalCostPaymentCountFor` with `origin: "Sacrifice"` counts how often an additional sacrifice was paid. With `origin: "Squad"` and an `additional_cost` that is `repeatable`, given through `fields`, a squad can cost something else than mana.
- `Ward` takes `CollectEvidence` as its price.
- An `Attach` `selection` `at_resolution` with `count: "one_each"` lets you attach up to one of the group to each permanent of `target`, all at once.
- A trigger for `AbilityActivated` takes an `And` of `ActivatedAbilityIsNonMana` and one of `PermanentSacrificedToActivate`, `ActivatedAbilityIsExhaust`, `LifePaidToActivate`, `HasXInActivationCost` or `ManaSpentToActivateAtLeast` with `minimum: 4`. `LifePaidToActivate` is also the amount. `CopySpell` of `ParentTarget` copies that ability, also in a `WhenNextEvent`.
- `StackAbility` with `single_target: true` as the `valid_source` of `BecomesTarget` is an ability that targets only it.
- `PreventDamage.amount` can be `{"Half":"Down"}` or `{"AllBut":1}` with the lifetime `OneOpportunity`. `PlayerOrPermanentsControlledBy.permanent_type` can be a `Subtype`.
- `CastFromZone`: `bounds.max_total_mv` (a number, or an amount such as X) limits all spells of a window together, `once_per: "Owner"` allows one card of each owner, and `graveyard_destination_replacement: "Exile"` exiles the spell afterwards.
- Damage in one sentence is one event, also with several recipients and amounts (CR 608.2f). A step with `sub_link: "SequentialSibling"`, or a text with ", then", keeps it apart, and `instruction_join: "ListSlot"` says that it belongs together.
- `amount_filter` on a damage replacement is for damage of that amount only, and the `damage_modification` `AtLeastSourcePower` is for less than the power of this permanent. `EnchantedPlayer` can be the player in `damage_target_filter`.
- What a permanent does after its own replacement prevented damage is in `execute`, and `EventContextAmount` is how much that was. `PreventionDamageAmount` with the `basis` `Offered` is how much it would have been. With the condition `WhenYouDo` it is an ability with its own targets.
- After `PreventDamage`, the condition `PostReplacementDamageSourceMatchesFilter` with a `filter` asks for the source of the damage. `CreateDelayedTrigger` with the trigger `DamagePreventedOnce`, a `valid_source` and `prevented_this_way: true` hears it each time, and `TriggeringSource` is then that source.
- `caused_by: {"type": "StackObjectTargetingRecipient"}` in a `PreventDamage` for the `ParentTarget` covers only damage from a spell or ability that targets that creature.
- `AddTargetReplacement` with the target `None` and an `expiry` or a duration is a rule for the turn: what enters is tapped (`SetTapState`), what would go to a graveyard is exiled and then more happens, or damage leaves a lowest life total (`LifeFloor`). With `BecomeCopy` of the `ParentTarget` and `consume_on_apply` the next creatures enter as copies.
- `UnlessPay` in the condition of a `CantAttack` that `GenericEffect` grants with the origin `Resolution` is a tax for a while, also on creatures that come later. An `X` in its cost is that of the spell or ability.
- `DamageDealtThisTurn` with a `Typed` source needs `damage_kind: "CombatOnly"` and asks what that source was as it dealt the damage.
- `SourceBeganTurnUntapped` asks whether the source was untapped as the turn began. `SourceOwner` is a player: who owns the source, also for `LifeTotal`.
- `Explore`, `Destroy`, `Planeswalk`, and `Draw` with `draw_scope: "InstructionCount"` are events that the instructions in `execute` can replace. In them, `Explore` without a subject is the creature that would have explored.
- The target `ControllerAndControlledPermanents` of `PreventDamage`, with a `permanent_type`, is one shield for you and for yours. A `damage_source_filter` with `DistinctFrom` or `CombatRelation` and the `ParentTarget` is about the other creatures, or about those that block it.
- `AddTargetReplacement` with `consume_on_apply: true` and the event `DamageDone` or `Destroy` is about the next time only: `Destroy` instead of damage, or `RemoveAllDamage` instead of being destroyed.
- `DealtDamageToSourceThisTurn` and `DealtDamageBySourceThisGame` are properties. Players that this has ever dealt damage to are the `player_filter` `OpponentDealtDamage` with the `window` `ThisGame`. `BlockedOrWasBlockedByThisTurn` with a `filter` is a property, and `SourceInBlockThisTurn` with `with` is the condition for the source. Both ask what the other creature was when it blocked or was blocked.
- `ManaAbilityProduced` without a `valid_card` is about the creature that has the ability, also when its mana ability taps nothing. `EventContextAmount` is how much mana that ability made.
- `Trains`, `Mentors` and `GiftGiven` are triggers. A granted mentor ability ends with the instruction `Mentored`. The keywords themselves tell it on their own.
- `MatchEachFilter` with `filters` takes at most one card for each description: as `selection_constraint` on `SearchLibrary` and on a `ChangeZone` from the hand, and as `constraint` on `ChooseFromZone`.
- A second `Dig` with `source: "prior_look"` chooses among the cards of the look before it. Only one of the two says where the rest goes. The rest can also go to `Exile`, and with `rest_split_top_count` equal to `count` it goes back on top. `keep_count_expr` is a number from the game.
- `CreatedBySource` finds the tokens that this permanent made, as a property and as a filter, also after it left.
- `CantBeActivated.cost_contains: "Tap"` forbids abilities with the tap symbol only. On a trigger for `AbilityActivated`, `without_cost: "Tap"` hears those without it, mana abilities too.
- `CantBeTargeted.by` is `StackSpell`, a source like `{"type":"Typed","properties":[...]}`, or `{"type":"CanTargetOnly","filter":...}`.
- Copies: `KeepColor`, `RetainThisAbility`, more than one `RetainPrintedTriggerFromSource`, `SetStartingLoyalty` with `CostXPaid` for casualty, a `condition` `WasEmbalmed` on an exception, a `condition` `CopiedObjectMatchesFilter` on `AddCounterOnEnter`, and `with_its_counters` on `BecomeCopy`.
- `ConditionalMaxChoices.min_choices` makes "choose both instead". `NoRepeatThisTurn` with `shared: true` is one list for two triggers of the same ability.
- `ProhibitActivity` with `only_during_next_turn: true` and the duration `{"UntilEndOfNextTurnOf":{"player":{"type":"AffectedPlayer"}}}` forbids spells during the next turn of each player it is about. `PlayLand` is an activity too. A `Cmc` equal to an `ObjectManaValue` in `spell_filter` is measured at once.
- `CreateDelayedTrigger.end_cost` with `end_payer`: that player can pay at any time, and it never triggers. `AtNextPhaseForPlayer` takes `TriggeringPlayer`.
- `CumulativeUpkeepPaid` and `CumulativeUpkeepUnpaid` are triggers. `ManaSpentOnPayment` with `colors` counts the mana that was spent for it.
- `GiveControlAll` gives a group to one player. `EachPlayerGainsControl` with `from: Neighbor` and `direction: "ChosenLabel"` moves it around the table, after a `Choose` of `Left` and `Right` in this order.
- `Landwalk` can also be `Artifact`, `Snow Swamp` and `Snow Forest`. `CanBlockAsThoughWithoutLandwalk` is for one creature.
- `ExileTopAnyNumber` exiles as often as the player wants. `ExileAsItResolves` in a spell trigger exiles the spell with the source once it resolved (the same as `ExileResolvingSpellInsteadOfGraveyard` without `on_exile`; its `on_exile` can be `"BecomePlotted"`, `BecomeSuspended`, `ReturnTo` the hand in the next end step, or `{"KeepCounter":"dream"}`), and a `CastFromZone` of `ExiledBySource` casts from there. `CastCopyOfCard` takes `ExiledBySource`.
- Everybody at once: `RevealAsMany`, `ShuffleThenReveal`, `ShuffleEverything`, `DraftFromExile`, `RewriteHistory`, `RemoveCounterAll` and `PutCounterEverywhere` with a `field` and an `exile` filter.
- In secret: `SecretlyChoose`, `SecretDilemma` with two `choices`, `VoteToDestroy`.
- The trigger mode `CardsExiled` with `which`: `FromYourHandOrByYou`, `FromOpponentsLibraryByYou`, `YourCreatures`, or `OtherCards` for every card but this one, from anywhere. `EventObjects` are the cards and `EventContextAmount` is their number.
- `PlayerActionsThisTurn.action` can be `TurnFaceUp`, `EnterFaceDown`, `ActivateFromGraveyard` or `PlayLandFromExile`. `TurnedFaceUpThisTurn` is a property.
- `CopySpellForOtherTargets.picks` is `OneOfAnotherOpponent`, or `Paid` with a `price` for each copy.
- `GrantAllActivatedAbilitiesOf` takes `kind: "Loyalty"`, `except_kind: "Loyalty"` or `except_mana: true`. Its `source` can be `SelfRef` and `SourceChosenObject`. `SpendManaAsAnyColor` with `only_granted: true` is for a card without abilities of its own.
- `HasActivatedAbility` without `except_mana` is about any activated ability.
- Paying to ignore an effect: the static ability has the condition `Not` of `HasIgnored` with a `player`, and a static ability with the mode `{"MayIgnoreEffect":{"cost":...,"payer":...}}` says who pays what. The player is `EnchantedController` or `ScopedPlayer`.
- The mode `{"PlayBan":{"lands":true,"spells":...}}` with a condition is a ban for each player for whom it is true. `StrictlyGreatestPlayerValue` knows the metric `PermanentCount`.
- `PayCost` with a cost `PerCounter` is paid once for all counters. The other case goes into `else_ability`.
- After `SearchLibrary` with `reveal`, a `ChooseOneOf` of two moves lets the player choose the place. A condition of the search can stand on its move again. `SkipNextStep.scope: "this_turn"` ends with the turn.
- `CreateDelayedTrigger` with `WhenNextEvent`, the mode `Regenerated` and `regenerated_this_way: true` belongs to the `Regenerate` just before it.
- `SharesQuality.quality` can be `OneOfTypes` with `types`, compared with an earlier target. `Name` with `DoesNotShare` works among the targets of one group.
- `ProtectFromSpells` with `spells`: they can't counter your spells or aim at your creatures this turn. `CopySpellForOtherTargets.picks` can be `OneForEachOpponent`.
- `ManaValueOf` a `TrackedSet` works right after a `Draw` with `reveal`.
- An ability of the kind `BeginGame` with the effect `Reveal` of `SelfRef` shows the card from an opening hand. Its `sub_ability` has to be a `CreateDelayedTrigger`. A trigger for `SpellCast` takes the constraint `NthSpellThisGame`.
- As a permanent enters, its controller can make two different choices, in one `replacements` part or in two. `Choose` of the type `Object` with `optional: true` may choose nothing.
- `SetStartingLoyalty` on a copy also takes a fixed number. `CantPlayLand` takes `from_zone: "Graveyard"`.
- A replacement with `enters_under: "Opponent"` and no `execute` gives the permanent to an opponent of your choice. `SourceController` is the player who controls the source, also when somebody else activated the ability.
- `LastZoneChanged` means what the step right before moved: as a target ("put that card into your hand"), and in a filter inside `Not` ("each other card exiled with it"). The step before has to be a move, `Surveil`, `Discard`, `Mill` or a search into the graveyard.
- `ChooseFromZone` with `chooser: "Opponent"` lets an opponent choose, and you say first which one. It takes a card of your graveyard (`zone_owner: "Controller"`, `candidate_source: "Direct"`), or one of several targets in a graveyard (`ParentTargets`). For cards that were exiled as a cost, choose the opponent first (`Choose` with `Opponent`), then `chooser: "ChosenPlayer"` with the filter `ExiledBySource`. `ParentTarget` is the chosen card afterwards, and `OtherLegalParentTargets` with `except_set: 0` the targets that weren't chosen. "Target card of an opponent's choice" is a target with `target_chooser: {"type":"Opponent"}`.
- `SeparateIntoPiles` with `pile_source: {"type":"TrackedSet"}` takes the cards that the step before revealed or exiled. With `partition_subject` `Controller` and `chooser` `AnOpponent` you make the piles. `count: 1` in the `ChangeZone` of the chosen pile takes one card of it, and its other cards go with the other pile. `PreviousEffectAmount` is then the number of cards that went to the graveyard.
- `attack_destination` works on `Dig` with `enters_attacking` as it does on `ChangeZone`. When a text says "attacking that player" and the record doesn't, a trigger about an attack takes the player who is attacked, and anything else is refused.
- `Dig` with `destination: "Library"` keeps the chosen cards on top for the next steps, which speak of them as `ParentTarget` with `origin: "Library"`. "You may put it onto the battlefield. If you don't, put it into your hand" is an optional move and then one with `Not OptionalEffectPerformed`. With `rest_remainder: "stay_in_library"` the others stay where they were. `constraint: LandsAfterTapped` with `destination: "Hand"` puts chosen lands onto the battlefield tapped and the rest into the hand. `enters_attacking` needs `enter_tapped`.
- `RevealUntil` with `matched_disposition: {"type":"ChooseAnyNumber"}` lets you put any number of the cards it stopped at onto the battlefield.
- "Reveals N cards from their hand, you choose one, that player discards it" is `RevealHand` with a `count`, and then `DiscardCard` or a `ChangeZone` into exile with `ParentTarget`.
- `ChangesZoneAll` with `origin_zones` and `destination: "Exile"` hears cards that come into exile from those zones. "Your" is a `valid_card` with `Owned`, and `EventContextAmount` is their number.
- `ChangeZoneAll` from exile with `enters_under: "You"` and `ExiledBySource` puts all cards exiled with the permanent onto the battlefield under your control. No link is needed, and what a replacement effect of the permanent exiled counts too.
- `WasCast` and the condition of an entry know the zone `Library` too, and `ZoneChangeObjectMatchesFilter` takes the filter `Any`.
- `Behold` with `action: "ExileChosen"` as an additional cost exiles the card, and `ExiledBySource` in a later ability is that card.
- `Deed` `PayAnyLife` is "pay any amount of life", and `PreviousEffectAmount` is how much. `LookThenSacrifice`, `ReturnFromExile` and `DismissAll` are for one card each. `ReturnFromExile` with `yours: true` puts the card under the control of the player whose ability it is, for a text that names nobody (CR 110.2a).
- `Deed` with a `name` is an instruction that only one card has. `card_deed` in `import/all_at_once.blood` lists them with their fields. Look there before you write a new word.
- For "for each of them", put `for_each_target: true` or a `for_each_object` on the instruction that is done for each: a filter, or `{"type":"LastCreated"}` for the tokens just made. Inside, `ParentTarget` is the one whose turn it is. After a step that moves something else, say `CurrentTarget` and `CurrentTargetController`.
- `ChangeTargets` with a `new_target` lets the player choose, but only something of that kind. `ReselectTargetsAtRandom` picks by chance, never what `forbidden` describes, and with `include_last_copy` also for the copy just made. With `multi_target` and `target_choice_timing: "Resolution"` the spells are chosen on resolution.
- `attacker` on `ForceBlock` is the attacker that has to be blocked: a `ParentTargetSlot`, or `EachAttacker`.
- `OriginalParentTarget`, inside a later ability, is still the object of the ability that made it, or all of them if it moved several. `LinkedAbilityTarget` is the player who was the target of the other ability of the same card, also after the permanent left.
- A payment with cards is `unless_pay` with `MoveCardPayment`: `from`, `destination`, `position`, `filter`, `chooser`, and a `count`. A `RemoveCounter` with a `target` is a cost too, also in `PayCost`. Its `counter_type` can be `AnyOf` two kinds, and its `target` can have suspended cards. An `Exile` of `all` cards of a graveyard can always be paid.
- `Choose` an `Opponent` with `secret: true` and `persist: true` as something enters, and reveal that player with the cost `RevealChosenPlayer`. After that `SourceChosenPlayer` is that player.
- `NoteNumber` with a `value`, then `CreateEmblem` for this turn with a rule that compares with `NotedNumber`: the number stays, and what fits is asked again.
- Durations: `UntilNextStepOf` with a `player` and the `step` `Untap` or `Upkeep`, `UntilEndOfNextStepOf` for the whole upkeep, and `UntilTargetLeavesPlay` with the `index` of the target.
- `Attacking` with the `defender` `SameAsSource` attacks what this creature attacks. `ProtectorMatches` with a `controller` is about the protector of a battle. `CouldProduceMana` with `types_of` compares with what another land could make.
- `LookAtFaceDown` has one `target` or a `filter` for all of them. `ReorderGraveyard` lets the player choose the order, or with `order: "Random"` chance. `BottommostInGraveyard` is a property. `Fateseal` has a `count`.
- For "reveal until, then put the revealed cards on the bottom", use `RevealUntil` with the `matched_disposition` `RevealOnly` and end with `ChangeZoneAll` of `LastRevealed` to the bottom. In between, `Demonstrative` is the card that was found.
- `WhenNextEvent` can have an `or_trigger` besides its `trigger`: one delayed trigger for whichever comes first.
- `starting_with: "You"` with `player_scope` `All` and `TargetOnly` is a public choice by each player in turn. `distinct: true` lets nobody choose what was chosen before, and `NotScopedPlayer` is a permanent that the chooser doesn't control.
- `EachDamagedPlayer` in a batched trigger for damage is every player who was hit at that moment.
- `SeparateIntoPiles` with the `partition_subject` `EachPlayer` or `EachOpponent` lets every player make piles of their own permanents. The `chooser` is `Controller`, `OpponentOfTheirChoice`, or `OwningPlayer` with the `selection` `Random` and a `pile_count` of 3.
- `Goad` lasts as long as you control the source with the `duration` `WhileControllingHost`.

- `target_chooser` on an ability is the player who picks its targets: `Opponent`, `TriggeringPlayer`, or `EventObjectController` for the controller of the object of the event. `ControlledByAnotherPlayerThan` with a `reference` to `TriggeringSource` is the property for "another player controls".
- `TargetedBy` with a `StackAbility` filter and its `source_filter` finds what an ability of such a source targets. `PairedWith` with the `object` `ParentTargetSlot` is the creature paired with a target, and `BandedWith` with the `subject` `Source` is the rest of its band.
- `TargetCountOfSpell` in a trigger for casting is the number of targets that spell was given (CR 115.9a). `Investigate` takes a `player`, and `ManifestDread` a `target`, for somebody else who does it.
- `Choose` with `choice_type: "Opponent"` and later `enters_under: "ChosenPlayer"` puts a card onto the battlefield under that opponent's control. `Choose` with `Colors` is for one or more colors.
- `TopmostInGraveyard` alone is the topmost card that fits. With `among: ["Card"]` it is the top card, and only if it fits.
- `ChangeZonesTogether` with two `moves` to the top of a library (`SelfRef`, then `ParentTarget`), followed by `ShuffleOwnersOfMovedCards`, shuffles both in at once.
- `choice_count` on `RevealHand` is how many cards may be chosen from the hand. `enter_with_counters` also works on the `ChangeZone` after a search of the library.
- `TopOfLibraryCastPermission` takes an `extra_cost` with the mode `Additional`, `timing_permission: "AsThoughHadFlash"` and `grants_permanent`. `timing_permission` also goes with a `CastWithoutManaCost` in `casting_options`. `ExileCastPermission` with `play_mode: "Look"` and `look: true` only lets its controller look at the cards exiled with it.
- A player who chooses among more than two things is a `ChooseOneOf` with a `chooser`. Only a text that says so is a villainous choice.
- `BeginTurn` as the event of a replacement with an `execute` is "if you would begin your turn, you may skip that turn instead. If you do, ...". `ChoosePermanent` with a `filter`, as a permanent enters, is a choice that `IsSourceChosenObject` finds later, also after its source was sacrificed for it.
- `Choose` with `CardName` takes the `chooser` `TargetPlayer`. An ability that something else gives has no words that say which names are allowed, so its record needs `any_name: true`.
- After cards were shown, `TargetMatchesFilter` is about the shown card when the target is a player, and `DiscardCard` with `ParentTarget` discards that card. `PayLife` in `unless_pay` can be a number from the game, such as the mana value of that card.
- `phase_in` with a filter on `PhaseOut` with the scope `All` phases both sets at the same moment.
- `ChooseFromZone` with the `zone` `Hand` and `{"Each":"Opponents"}` as `zone_owner` and `chooser`: each of them chooses from their own hand. `count` on `TopmostInGraveyard` with `among: ["Card"]` is "one of the top two cards".
- `GainControlAll` takes the `recipient` `ChosenPlayer` after a choice of an opponent.

### Words that came with the open cards

- `RemoveCounter` with `counter_type: "Any"` takes counters of any kind off one target. Its player chooses which.
- `ChooseObjectsIntoTrackedSet` with the `chooser` `AnOpponent`: you say which opponent, and that player chooses on resolution.
- `ChooseFromZone` with `zone: "Battlefield"`, a `chooser`, `up_to` and `starting_with` lets players choose in turn order.
- `Choose` `OddOrEven` with `persist: true` goes with `ManaValueParity` of `SourceChosen`. `CardName` with `allowed: "Any"` is any name, for a face whose words can't be read.
- `{"Protection": {"FromPlayer": "Chosen"}}` is protection from the player that the source remembers.
- `PtComparison` of `TotalPowerToughness` can compare with a number that has to be worked out.
- The constraint `OncePerGame` on a trigger lasts as long as the object exists.
- `FirstTimeObjectCountersAddedThisTurn` as the condition of `CounterAdded` without a `counter_filter` counts all kinds together.
- `CostPaidObject` as the target of a `CreateDelayedTrigger` of an activated ability is what was given up for it.
- `ObjectManaValue` of `Demonstrative` after one card that a target player discarded, or after one found card that was exiled, measures that card.
- `ManaSpentToCast` with the scope `AbilityTarget` is about the spell that is the target, also in a condition on the instruction that names it.
- `entry_onset: "WithEntry"` with `Permanent` changes what enters, also after `ChangeZoneAll`. It takes `SetCardTypes` and `GrantAbility` too.
- `ObjectPower` with the `object` `Enchanted` measures the enchanted creature from a trigger of the Aura.
- `DivideRoundDown` with a `value` and a `divisor` that is a number of the game divides evenly. Without a divisor there is nothing.
- `WinsClash` is a clash that you win. A trigger can work in the command zone when its condition has `SourceInZone` of `Command`.
- `ZoneCardCount` with the scope `Owner` counts cards that you own, in exile too. `CardsExiledBySource` takes `card_types`.
- `face_down_profile` on `ChangeZoneAll`, and `profile` with the cause `Cyberman` on `Manifest`, let a group enter face down looking like that. Nothing is manifested then.
- `CastCopyOfCard` with the cost `SelfManaCost`: each copy is paid for. A `Typed` target is every exiled card like that, and `CostPaidObject` is what was exiled to pay for the ability.
- `CardsCycled` counts for `ThisTurn`, or with a `name` for `ThisGame`. The name is written as on the card.
- The cost `ExileWithAggregate` with `ManaSymbolCount` exiles any number of cards from your graveyard with so many symbols of a color.
- `ChangeZone` to the battlefield with `remembered: true`: the source keeps that permanent in mind, and `IsSourceChosenObject` finds it. That ends when the source leaves.
- `CreateDelayedTrigger` for an event takes a `capture_amount`, and `CapturedAmount` in its effect is that number.
- `BecomeCopy` for an `Untargeted` group: `DistinctFrom` `ParentTarget` leaves out the creature that was chosen on resolution.
- `unless_pay` works on a step that itself depends on "if you do", and with `SelfManaCostReduced` for the creature that is sacrificed.
- `SearchLibrary` with the constraint `TotalManaValue` takes any number of cards up to that total.
- `UnlockedDoors` with the `quality` `Name` counts different names. `Attacking` with the `defender` `Owner` attacks its own owner or something of theirs. `FoughtThisTurn`, `Prime` as the `quality` of `QuantityQuality`, and `CrewedThisTurn` with `CrewedBySource` are there too.
- `CastViaKicker` as the condition of `SplitSecond` on the card itself, `DamageNotRemovedDuringCleanup` for the card itself, and `once_per_turn` on `Crew`.
- A shuffle that belongs to a move into the library has no `sub_link`. With `SequentialSibling` the move is refused.
- `Deed` has 13 new names in `last_deed` of `import/all_at_once.blood`: `RuinAtRandom`, `TradeForKin`, `SpareOneColour`, `TemptWithCounters`, `TradeOfGraves`, `ExileFromRandomGrave`, `FindNamesakesOf`, `TakeFromHand`, `HandToll`, `MillAlike`, `BottomOrDraw`, `SortTheTop` and `ExileToPlay`.

More words for the last open cards:

- `CastFromZone` with a `player` (`TriggeringPlayer`): that player casts the card. Without `optional` they have to, if they can.
- `attach_to: ParentTarget` in a delayed trigger is the permanent that the ability returned before. When a delayed trigger makes another one, `TriggeringSource` in the second is what the first ability was about, and `ParentTarget` in the first is the other creature.
- A `replacements` record with the event `Transformed` is what happens as a card transforms into this face. It takes the deed `BecomeExiled`. The event `Attached` takes two choices, a card name and a creature type, for `SetChosenName` and `AddChosenSubtype`.
- `sealed: true` next to `face_down_in_exile` on the card that a search found: nobody may look at that pile. The deed `TopOfPile` in a draw replacement takes its top card.
- `AddKeyword` with `Vanishing` and `if_absent: true` on an entering copy: only if the original has no vanishing.
- `AddKeyword` with `Modular` for others is only the trigger. The counters are a second record, a `Moved` replacement for the same permanents.
- `AddKeyword` with `Bloodthirst` for the spell of a cast trigger.
- `CantAttackOrBlock` in a `GrantStaticAbility`, with an `UnlessPay` that counts permanents: each use adds its own toll.
- `ChangeControllerToDesignation` `Monarch`, `CopyChosen` with `ChoosePermanent` on entering, `CopyTokenBlockingAttacker`, `AlternativeKeywordCost` for `Crew`, `GainControl` as a cumulative upkeep, and `UntilEndOfGrantedTurn` for a ban on power-up abilities are read as phase has them.
- A mana ability can have an X in its cost when it makes that much mana.
- An ability with the kind `Mulligan` exiles the hand and draws as many cards instead of a mulligan. `BeginGame` also works on an instant and a sorcery.
- `ExileCastPermission` with the `pool` `ThisTurn` is about cards exiled this turn. `cost_reduction` with the `mode` `Raise` makes an ability cost more.
- `PutCounter` with a `repeat_for` of `PreventionDamageAmount` with the `basis` `Offered`, after a shield for all damage: the counters come also when the damage can't be prevented.
- `SpentShield` with `of` is how much of a shield of that size is used up, for the spell that made it. It works in a later trigger of that spell too.
- `SharedCardTypes` with the source `ExiledBySource` counts the types that the spell being paid for shares with the exiled cards.
- `SearchLibrary` with the `source_zones` `Hand` and `Library` leaves the graveyard out.
- `AddType` for `And` of `StackSpell` and one kind of spell that you control gives those spells a type. The same for permanents is a record of its own.
- These `Deed` names are for one card each, in `import/lone_deeds.blood`: `ShuffleOwn`, `SlowFastest`, `TakeDread`, `PassAura` with a `filter`, `GambleOnSource` with a `filter`, `HeistAndCast` with a `filter`, and `LendInExile` with a `target` and a `definition` whose `activation_zone` is `Exile`.

The last cards, part B:

- `DoubleTriggers` with the cause `Any` in a `GenericEffect` about the `ParentTarget`, with the duration `ForAsLongAs` `SourceIsTapped` or until end of turn: triggered abilities of that permanent trigger an additional time. It is a rule beside the permanent and no ability of it.
- `PhaseIn` with `OriginalParentTarget` in a later ability is what this ability phased out.
- `AddTargetReplacement` with the event `DamageDone`, `damage_source_filter` `SelfRef`, a `damage_modification` such as `Double` and the `expiry` `EndOfTurn` changes all damage that the target deals this turn.
- `Landwalk` takes `Snow ChosenType` in an effect of an ability that chose a `LandType` before. Every land type is offered, and each effect keeps its own.
- The event `Attached` takes a single `Choose` of a `Color` with `persist`, which is asked again each time. `Protection` from `ChosenColor` is from the last one.
- `Choose` takes `CardType` without `options`: any card type. `Protection` and `PlayerProtection` take `ChosenCardType`.
- `bound_actor: "You"` with `CantBeSacrificed` is "you can't sacrifice those creatures this turn".
- `FlipCoins` takes the `flipper` `AllPlayers`. With the call `FaceOnly`, the `player_scope` `CoinCameUp` with a `face` of `Heads` or `Tails` on the next instruction is each player whose coin came up like that. All of them have flipped by then.
- `Deed` with the name `NoteAnyType` notes a creature type that isn't noted for the permanent yet. `IsChosenCreatureType` in the next instruction is that type.
- `ZoneChangeAggregateThisTurn` `from` the `Battlefield` `to` the `Graveyard`, with the `function` `Sum` and the `property` `Power`, is the total power of what died this turn. Its `filter` can't name a player.
- `ReduceAbilityCost` with the `frequency` `OncePerTurn` takes `targets` that are creatures you control: the first ability you activate with such a target.
- `activator_filter` `GrantingObjectCaster`, in an ability that a spell or ability gives for a while: only whoever gave it can activate it. `redirect_to` `SourceCreature` is this permanent for as long as it is a creature.
- `PlayerMatching` with `AllExcept` the `TriggeringSourceController` is a target player other than the controller of what the trigger is about. `CreatedTokenMatches` with `created_by` `Opponent` asks who made the token copy.
- `UnattachAll` with a `TrackedSet` in a later ability takes off the Equipment that was chosen before.
- `SharesColorWithTriggeringMana` is a property in a `TapsForMana` trigger: a colour in common with the mana that the land made.

## Words for ordinary cards

Part Q's words for the cards that were on nobody's list.

- "When you do, ... that many" (`EventContextAmount` in a `WhenYouDo` step) is what the step before counted: cards discarded, permanents tapped, or the number rolled. With a `filter` on what was moved, only those count. The number of the event outside is never meant there.
- A second player: `Choose` with `choice_type: {"Player":{"distinctness":"DistinctFromPriorChoices"}}`. `{"ChosenPlayer":{"index":N}}` can only name the player who was chosen last, counted from 0.
- `Mana` with the `recipient` `PlayerYouChoose` goes to a player who is chosen as the mana is made, in one instruction, so that it stays a mana ability (CR 605.1a). After `Choose`, the recipient can be the `ChosenPlayer`. The recipient `Player` is a target.
- `modal.chooser: "Opponent"` on a spell: an opponent chooses the mode as the spell is cast. In the modes `ScopedPlayer` is that opponent (CR 700.2e).
- A spell that chooses a card without a target (`target_choice_timing: "Resolution"`) can speak of it afterwards: `ParentTargetOwner` and `SameNameAsParentTarget`.
- `RevealHand` for the `player_scope` `Opponent`, and then `ChangeZone` of the `ParentTarget` to `Exile` with the duration `UntilHostLeavesPlay`: one card from each of those hands, all exiled together.
- `Choose` with a `CardName` that has `options` and `distinctness: "DistinctFromSourceHistory"`, then `CreateCardCopyByName` and an optional `CastFromZone` of `LastCreated`: a copy of a card that is only named. The importer brings those cards along.
- `Sacrifice` of a permanent of the `ParentTargetController` with `for_each_object` and `unless_pay`: everybody pays first, and then all sacrifice together.
- `ExiledFromHandThisResolution` counts the cards that the search before exiled from a hand.
- `PlayerCount` with a `TrackedSetPossessor` counts the players who controlled or owned something that the step before moved. `caused_by` names that step, such as `Bounced`, `Destroyed` or `Exiled`, and `filter` says what counts.
- `ChooseFromZone` with `zone_owner: "AllOwners"`, a `chooser` that is `{"Each":"Players"}` and `starting_with: "You"`: each player chooses one of theirs, and you are the first (CR 101.4).
- `SearchLibrary` with a `split`: `primary_count` cards go to `primary_destination` and the others to `rest_destination`, each `Hand`, `Graveyard` or `Battlefield`.
- `Dig` with `enter_with_counters` puts counters on what enters. With the library of another player, cards can go to the graveyard with `rest_remainder: "stay_in_library"`.
- `TopOfLibraryMatches` with a `filter` asks about the top card of your library. It is asked again whenever another card is there.
- `SkipNextStep` for `CombatPhase` with `all_of_next_turn: true` skips each combat phase of the player's next turn, and not only one.
- The target constraint for a total takes the property `Power` as well as `ManaValue`. `DoesNotShare` with `CreatureType` keeps targets with a common creature type apart.
- `KeywordAbilityActivated` hears `Exhaust`, `Boast`, `Outlast` and `PowerUp`. `NinjutsuActivated` and `BecomesPlotted` are triggers too. `ReduceAbilityCost` takes the keywords `exhaust` and `loyalty`.
- `BasicLandTypeCount` takes the `controller` of the lands: `You`, `ScopedPlayer` or a target player.
- `Owned` with the controller `AnyPlayer` is for a text that says "graveyards". Phase leaves the owner out when it doesn't know.
- `DistinctCardTypes` of `Objects` counts kindred too. `ObjectCountDistinct` with `PermanentType` doesn't (CR 110.4).
- `WhenYouDo` with a `modal` and `mode_abilities`: "when you do, choose one". The effect beside them is only the price again.
- `Fight` in a `WhenYouDo` step with the `subject` `ParentTarget` is the card or the target of the first part.
- `SeparateIntoPiles` with `pile_faces: "FaceDownFirst"`: the `separator` can also be `ElectedOpponent` or `{"type":"TargetOpponent","data":{"target":{"type":"Opponent"}}}`. Then only that player looks at the cards, and the `pile_chooser` is the `Controller`.
- `ConvokedSource` as a property finds the creatures that convoked the spell, or the spell that this permanent was. `ConvokedCreatureCount` counts them, also those that are gone.
- `AbilityTriggered` with a `cause` (`EntersBattlefield` or `CreatureAttacking`) and a `source` (`Any` or `CausingObject`) is a trigger about an ability that triggers. `ParentTarget` is that ability (CR 603.3b).
- `ReproduceEventCounters` puts the counters again that were just put on something: `per_kind_count` is `SameNumber` or `{"PerKind":1}`.
- `Choose` with `choice_type: "CreatureType"` and `chooser: "EachPlayer"`: each player chooses in turn order. `IsChosenCreatureType` with `chosen_by: "AnyPlayer"` finds all of those types.
- After a `Draw` with `reveal`, `RevealedHasCardType` asks about that card, and `DiscardCard` of `ParentTarget` discards it.
- `Mill` with `position: {"type":"Bottom"}` takes the bottom card. That isn't milling (CR 701.17a).
- `Neighbor` with the `direction` `Right` is the player to your right.
- `EventContextPlayerCount` with a `filter` of opponents counts how many of them were dealt damage by the event.
- `ChooseFromZone` with `candidate_source: "EventObjects"` chooses among the cards of a batched trigger. `ParentTarget` in a `ChangeZone` right after such a trigger is all of them.
- `GrantAllActivatedAbilitiesOf` with the `source` `{"type":"TopOfLibrary","filter":...}` takes them from the top card of your library while it fits.
- `PutCounter` with `distribute` and an `UpTo` count: you choose how many in all, and then divide them.
- `RemoveSupertype` takes `Snow` too. `WithKeyword` takes `Cascade` for spells. `CastWithKeyword` takes `Storm`, and a filter with `Not` `InZone` `Hand` is for spells from anywhere else.
- `KeepOnTop` with a `count`: search your library and graveyard for that many cards, exile the rest, and put the chosen cards on top of your library in any order.
- `TargetOfTriggeringSpell` as a property finds the targets of the spell that the trigger heard. The condition `TriggeringSpellTargetsFilter` asks if one of them fits a `filter`.
- `CreatedTokenMatches` with a `filter` is a condition about the token that was just created.
- `ModifyCost` with the `mode` `Minimum` and an `amount` is the least that a spell costs. It has no `affected`, because it is for all spells (CR 601.2f).
- `limit_leader_offset: 1` on a trigger with a limit: one text with two events, such as "whenever you cast or copy", shares one limit. Phase writes it as two triggers one after the other.
- `SeparateIntoPiles` of the top cards of your library takes a `count` that is counted in the game, and not only a plain number.
- `HasKeywordKind` takes `Fading`. `OnlyIfQuantity` is a condition for entering tapped too. An exhaust ability can be a mana ability.
- `ChangeZoneAll` to `Command` for a `ScopedPlayer`, with the properties `IsCommander` and `InZone` `Battlefield`: that player returns their commanders.
- `BecomeMonarch` with the target `TriggeringPlayer` makes the player of the event the monarch.
- "If you didn't" after a step with its own condition is no `Not` `EffectOutcome`: a step that is skipped leaves the outcome of the step before. Write the step with an `else_ability`.
- An `else_ability` is read before the targets of its own step. When both sides speak of a target, declare all targets first with `TargetOnly`, and name them with `ParentTargetSlot` and an `index`.
- `Protection` with a `Filter` works for anything that a filter can say: `Not` a `Cmc` that equals the `ChosenNumber`, `SharesQuality` with `CardType` and the `reference` `ExiledBySource`, or a property next to `OnlyWhile` with `ChosenLabelIs`.
- `Choose` with a `NumberRange` and `selection` `Random`, as a permanent enters: nobody chooses the number.
- `DealtDamageToCreatureThisTurn` with `another: true` leaves out damage that it dealt to itself.
- `BlockingAlone` is a property like `AttackingAlone`. `SharesQuality` with `LandType` only works for basic land cards.
- `ArrangeLibraryTop` with a `count` and a `holder`: you put any number of the top cards of a target player's library on the bottom and the rest back on top.
- An activated ability with the `activation_zone` `Exile` or `Command` can only put its own card onto the battlefield from there.
- `ExileCastPermission` takes `enters_with_counter`, and `TopOfLibraryCastPermission` takes `enters_modifications` with a `cast_filter` and the `duration` `UntilEndOfTurn`.
- `Explored` takes `revealed: "Land"` or `"Nonland"`. A `Scry` trigger with `scry_bottom_count: ["GE", 1]` hears cards that went to the bottom, and `TriggeringScryBottomCount` is how many.
- `ChooseCounterKind` with the `domain` `Printed`, `excluding_kinds_on_target: true` and the `chooser` `Random` draws a kind that isn't there yet. `RemoveCounter` with a kind and an `UpTo` count lets you choose how many.
- `ChooseOneOf` of entry counters in pairs is "your choice of two different counters": write every pair as a branch.
- The modes of a spell can aim with X, such as "target creature with mana value X or less". The modes of an ability can't yet.
- `OpponentAttacked` as a `player_scope`: with `Source` and `ThisTurn` each player that this creature attacked this turn. In an `AnyOf` with `Controller`, with `EventAttackers` and `ThisCombat`, you and the players that the creatures of this trigger attack.
- `CantPhaseIn` in a `GenericEffect` right after `PhaseOut` or `PhaseOutAll`, with the duration `WhileControllingHost`, `WhileHostTapped`, or until the end of your next turn.
- `AddTargetReplacement` about damage without a target takes an `expiry` `EndOfTurn`. About a move it takes a `ParentTargetSlot` too.
- `ChooseFromZone` with `selection: "Random"` and the `candidate_source` `ParentTargets` also draws from target cards in a graveyard, with a `count`. After the move of those, `OtherLegalParentTargets` are the others.
- "If it's a permanent card, you may put it onto the battlefield. Otherwise, you may ...": whoever refuses the first offer gets the second one too. Write that offer twice, as the `else_ability` and as a `sub_ability` with `Not` `EffectOutcome`.
- "The same name as another permanent you control" is `SharesQuality` with a `reference` that has `Another`: another than the permanent that is asked about.
- `BecomeCopy` on entry can have a `sub_ability`. With `WhenYouDo` it is a trigger about what was copied, and `TriggeringSource` is that. Without a condition it is what the permanent gains until end of turn, which isn't a part of the copy.
- `target_constraints` with `NoGreaterThanFirst` and the `property` `ManaValue`: no later target is worth more than the first one.
- `PlayerMatching` with `AllExcept` the `TriggeringPlayer` as a target is "another target player".
- A `replacement` on entry with the `active_zones` `Graveyard` works for counters: "as long as this card is in your graveyard, each Human you control enters with a counter".
- `CollectEvidence` with an `amount` of `Variable` X: the player says how much it is, and X is that number in a `WhenYouDo` step. Evidence 0 counts too.
- `cast_cost_modifier` on a lasting `CastFromZone` makes the permitted spells cheaper by generic mana. `CastFromHandFree` can be lent for a turn with `GrantStaticAbility`.
- `AddTargetReplacement` without a target and with an `expiry` of `EndOfTurn` can double tokens, or change damage by a counted number (`Plus` a `Ref`), also with `combat_scope: "NoncombatOnly"`. With the `event` `Untap` its target can't become untapped for the `duration`.
- `PreventDamage` before a `CreateDelayedTrigger` for the end step can put as many counters on its target as were prevented, and an `ExileTop` can exile as many cards.
- `ForceAttack` with the scope `All` and the duration `UntilEndOfNextTurnOf` a target is for each creature that this player controls then. With `UntilEndOfNextTurnOf` you it begins at once.
- `TapCreatures` as a cost takes a `filter` with `SharesQuality` `CreatureType`: creatures with a type in common.
- `BecomesTarget` takes a `valid_source` of `StackAbility` with `kind: "Activated"`. The trigger mode `Foretell` hears that you foretell a card.
- `JumpStart` can be given to cards in your graveyard by a static ability. `SharedCardTypes` with `ExiledBySource` is a `dynamic_count` for the cost of spells.
- `OpponentOfTriggeringPlayerNotAttacked` counts the opponents of an attacking player, other than you, whom nothing attacks.
- `ReturnAsAura` after a `ChangeZone` of the card itself from its graveyard gives the card a second text, the Aura. Its `grants` can be `RemoveAllAbilities`, `GrantAbility` and `GrantStaticAbility`.
- `CountersPersistAcrossZones` keeps the counters of a card as it changes zones, except in a hand or a library.
- A static ability with the `active_zones` `Graveyard` can give one ability with `GrantAbility`: "as long as this card is in your graveyard, lands you control have ...".
- A mana ability can start with a `PutCounter` on its source, and its mana then counts that counter.
- `RevealHand` with `SelfRef` in an `EffectCost` is "reveal your hand" as a cost.
- `CounterAdded` with the words "on a permanent or player" in its description is one trigger for permanents and one for players. `ChangesZoneAll` to the `Library` with the filter `Card` hears cards that go into a library from another zone.
- `ModifyAnnouncedX` with `Times` 2 doubles the X of the spell that was cast. `HasXInActivationCost` as the `valid_card` of an activation trigger asks for {X} in the cost of the ability.
- An `ExileCastPermission` with the `pool` `ThisTurn` is for cards exiled with the permanent this turn. `AddAllLandTypes` gives every land type, and `CantBeAttacked` in an `AddStaticMode` protects the planeswalker itself.
- `Attach` with a described `attachment` and the target `LastCreated`, with `target_choice_timing: "Resolution"`, attaches something you choose to the token just made.

## Words for Unfinity

Phase has some of these words and the importer added the rest. Phase often leaves out a part of a text here, such as "with a name sticker on it", and calls the record complete. Compare every line with the printed text, and write such a slot again with `correct: true`. The importer refuses a record whose text speaks of a stickered object when no filter in it says so.

### Stickers and tickets

- `PutSticker` puts a sticker on something: `count` (a number, or `{"type":"UpTo","max":N}`), `kind` (`Name`, `Art`, `Ability` or `PowerToughness`; without it any sticker), and `target`. A `Typed` target is not aimed at: the player chooses one of these permanents as the text gets there. `SelfRef` and `ParentTarget` are that object. The tickets are paid, unless there is `ticket_cost_payment: "without_paying"` with a `max_ticket_cost`.
- `GivePlayerCounter` with `counter_kind: "Ticket"` is "you get {TK}".
- `NameStickerLetterCount` is a number about name stickers. `stickers` is `{"type":"ThatSticker"}` for the one that the instruction before put on something, and only takes `letters: {"type":"UniqueVowels"}`. Or it is `{"type":"OnObject","scope":SCOPE}` for all name stickers on an object, such as `Source` or `Recipient`. Then `letters` is `Stickers` (how many stickers), `Letter` with a `letter` (how often it occurs), `AtLeast` or `AtMost` with `letters` (how many stickers have that many letters), or `BeginWithChosenLetter` (how many begin with the letter that a `Choose` with `choice_type: "Letter"` named before in the same text).
- `StickerSizeTotal` with `stat: "Power"` or `"Toughness"` adds up what the power and toughness stickers on permanents you control say.
- The filter property `Stickered` with an optional `kind` is "with a (name) sticker on it".
- A `PutsSticker` trigger hears its player putting a sticker on something. `valid_card` is what gets it, and `sticker_kind` the kind. In its text the condition `StickerKindIs` with a `kind` asks about that sticker.
- `GrantAllStickerAbilitiesOf` with a `source` filter is a modification of a static ability: the affected object has all abilities of the ability stickers on those objects.
- `GraveyardCastPermission.extra_cost` with `mode: "Additional"` and a `cost` other than mana is "by paying 2 life in addition to paying its other costs".
- `CastWithKeyword` with `{"StickerKicker": COST}` gives spells an additional cost, and for it their player may put a sticker on the permanent that the spell becomes.
- `GenericManaInManaCost` is the generic mana in the mana cost of the spell that the trigger heard. `ObjectTypelineComponentCount` with a `scope` counts supertypes, card types and subtypes. The filter property `CreatureTypeCount` with a `comparator` and a `count` asks for the number of creature types.
- A sticker sheet is an entry for its whole face with `all: true`. The first two lines are its ability stickers. A sticker that is only keywords has no part: put its line into `keep` and the keywords into `fields.keywords`, in the order of the lines. Two of the same keyword are two entries. A keyword that phase also writes as an ability on other cards, such as outlast, mentor or undying, needs that ability as a part besides the keyword. Every other ability is a part with its line. The two lines with sizes go into `keep`. The record says nothing about ticket costs, because the printed lines have them.

### Attractions

- `OpenAttractions` with a plain number as `count`, `RollToVisitAttractions`, and `ClaimPrize` are effects. "If you do" after `ClaimPrize` is the condition `EffectOutcome` with `OptionalEffectPerformed`.
- Triggers: `VisitAttraction` with `valid_card: {"type":"SelfRef"}` is a visit ability of an Attraction, and without `valid_card` it is "whenever you visit an Attraction". `OpensAttraction`, `ClaimsPrize`, and `RollToVisit` are about you. `die_result` on `RollToVisit` is the result of that roll.
- `AttractionsVisitedThisTurn` is the number of Attractions you visited this turn.
- `PhaseOutUntilVisitRoll` with a `target` phases it out until you roll a 3 or less while rolling to visit your Attractions. The filter property `NotPhasedOutWithSource` is "that hasn't been phased out with this".
- The duration `UntilEndOfTurnOrAnyRollOfOne` ends at the end of the turn or as any player rolls a 1.

### Dice

- A `RolledDieOnce` trigger hears each die, also when several are rolled together. `RolledDie` hears all dice of one roll once. `NthDieThisTurn` with an `n` is a constraint of a `RolledDieOnce` trigger. `DiceRolledThisTurn` is how many dice you rolled this turn, or with a `result` how many of them came up with it.
- `StoreRolledDice` stores the results of the `RollDie` before it on the source. `RerollStoredDice` lets the player roll any number of them again. `StoredResultsAlike` is the most stored results that are the same.
- After a `RevealTop` of one card, an ability with the condition `WhenYouDo` goes on the stack by itself, and `TriggeringSource` in it is the revealed card. In an `And` with `WhenYouDo`, `Demonstrative` is that card and `TriggerAmount` the result of the die.
- `ExtraIgnoredDie` with a player as `target`: the next time they roll dice this turn, they roll one more, and you choose one to ignore.
- The static mode `ChangesRolls` has a `type`: `RerollOncePerTurn` with a `cost`, `NudgeForCounter` (remove a +1/+1 counter for 1 up or down), `NudgeForLifeOncePerTurn` (pay 1 life for 1 up or down), or `ExchangeWithBaseSize` (exchange one result of six-sided dice with the base power or base toughness of the source). `affected` is `SelfRef`.
- `RollForBaseSize` with `sides`, in the `execute` of a `Moved` replacement: roll twice as it enters, for its base power and its base toughness.

### Other rules

- The keyword `SpaceSculptor`. `ChooseSector` names a sector, and the filter property `InChosenSector` is "in the sector of your choice". `SectorsBlockApart` is "can be blocked this turn only by creatures in the same sector".
- `Parade`: choose your creatures one at a time, and each gets +1/+1 for each one chosen before it.
- `ExchangeTextBoxes` follows a `TargetOnly` with two targets, and lasts as long as the source is on the battlefield.
- `face_down_profile` can have `triggers` and `replacements`: the abilities that the effect gives to the face-down card. `CastNotedCard` in such a trigger makes a copy of the card under the source, and you may cast it, `without_paying_mana_cost`.
- A `Moved` replacement with `origin_zone: "Battlefield"`, `valid_card` `SelfRef`, and no `destination_zone` is "if this would leave the battlefield, exile it instead".
- `OpponentThenYouChoose` with a `filter`: you choose an opponent, they choose one of these that they control, and then you choose one of yours. `TrackedSet` in the next step is both, and `Fight` with `ParentTarget` twice lets them fight each other.
- `ChooseFromZone` with `total_mana_value` instead of a `count` is "any number of cards with total mana value X or less". It takes `zone: "Graveyard"`, `zone_owner: "Controller"`, `chooser: "Controller"` and `candidate_source: "Direct"`.
- `CastCopyWheneverVisited` follows a move into exile and a choice of an Attraction: for as long as that one stays, whenever you visit it, copy the exiled card, and you may cast the copy.
- `RemoveAllSubtypes` with the `set` `Artifact`, in an effect that ends, takes away the artifact types it is printed with.
- `GrantExtraLoyaltyActivations` with an `amount` and `SelfRef` lets the source use its loyalty abilities that many more times this turn.

## Facts, entries and drafts

- Of this turn: `CounterRemovedThisTurn` with a `player`, `DiedWithCounterThisTurn`, `EnteredThisTurnUnderPlayer` with a `minimum`, `PermanentsDestroyedThisTurn` and `SpellsCounteredThisTurn` (each with `by`), `CreaturesThatDealtDamageToYouThisTurn`, `DealtDamageToCreatureThisTurn` with a `source` and `combat`, `CrewedThisTurnBy`, `CouldHaveAttackedThisTurn`, `TappedForSourceCostThisTurn`. `DamageDealtThisTurn` takes a filter as its `source`, which is asked about the source as it was then.
- Of an earlier turn: `AttackedDuringControllersLastTurn`, `EnteredSinceControllersLastTurnEnded`, `DealtDamageSinceYourLastTurn` with the `damage_kind` `CombatOnly`, `SourceInBlockSince` with `ControllersLastUpkeep`, and `HandSizeAtTurnStart`.
- As a spell was cast: the number `ControlledAsCast` with a `filter`.
- As a permanent enters, `execute` can be a `Discard`, `Sacrifice`, `Bounce`, `Mill`, `TurnFaceDown` with the scope `All`, `Process`, or a `FlipCoin` with two `EnterAs`. What is entering is never among the things that it chooses. A `condition` on the replacement is for the whole action, and one on `PutCounter` for those counters.
- `Devour` with a `multiplier` of `DevouredCreatureCount` is devour X. With a `filter`, `DevouredCreatureCount` counts only some of them.
- `DraftNote` with a `note` (`Name`, `Player`, `Colors`, `CreatureType`, `HighestNumber`, `ExiledCards` and so on) and the `card` is what was noted in a draft. A game here has no draft, so it is 0 or nothing.
- `min_choices` on `ConditionalMaxChoices` is the least number of modes when the condition is true. "Choose any number instead" is 0.

Part R's words for the open list:

- `multi_target.max` can be `EventContextAmount` in a trigger, with a `min` of 0: "up to that many target creatures".
- `repeat_while` can stand on a later instruction. Everything from there on repeats, and the targets before it are chosen once. For "any number of times" end with a `NoOp` that is `optional`, and use `EffectOutcome`. What is counted as "this way" starts again each time.
- `ObjectsShareQuality` with the `subject` `TrackedSet` and the `quality` `Color` asks, right after a `Mill`, whether two of these cards have a color in common.
- `distribute` works in a mode, and for the targets after another target. The amount can be an `IfThenElse`.
- `Sacrifice` of `AttachedTo` is "enchanted permanent's controller sacrifices it".
- `Choose` with `{"CreatureType": {"options": [...]}}` takes the eight types from Elemental to Treefolk, in that order.
- The mana restriction `{"ChosenTypeOrAbility": {"creature": true}}` is for a creature spell of the chosen type and for abilities of creature sources of that type. With `false` it is any spell and any source of that type.
- `PowerParity` is `ManaValueParity` for power.
- Names for `Deed`: `PayLifeEntering` in a `Moved` replacement pays any amount of life, and `LifeLostEntering` is that amount. `DestroyAttached` has the object `to` and a `filter` for what is attached to it. `MoreOrLessOfEachKind` with `to`, and `CounterForEachKind` and `OneMoreOnEach` with a `filter`, ask about each kind of counter.
- `Dig` with a `chooser`: the player whose library it is looks at their own cards and chooses. After a public `Dig` that leaves the rest in the library, a `Dig` with `source: "prior_look"` can have another player as `chooser`, and `library_position` `Bottom` puts the chosen card there.
- `Dig` with `source: "prior_look"`, `keep_count: 0` and a `rest_destination` moves every card of the last look or reveal that is still in the library: "then put the rest into your hand".
- `for_each_object: {"type":"TrackedSet"}` right after a reveal or a look is "for each of those cards". `after_loop: true` on a later instruction ends a loop: that instruction is followed once, after all of them.
- `RevealUntil` with both destinations `Library`, and later a `ChangeZoneAll` of `LastRevealed` into the `Graveyard`: the cards are counted first and then put away.
- `unless_pay` with `PayLife` and the payer `AllPlayers`, or `AnyOpponentPays` with `PayLife`: the players are asked in turn order until one of them pays.
- An `optional` `PayCost` with a `Composite` of `Mana` and a `Sacrifice` of `SelfRef` is one price: "you may pay {3} and sacrifice it".
- A row of a `RollDie` table can use `source: "prior_look"` for cards that a `SearchLibrary` with `reveal` found, or that were looked at, before the roll. As a permanent enters, a `RollDie` without a table and then `PutCounter` with `EventContextAmount` puts that many counters on it.
- `Deed` names for exiled and revealed cards: `BottomOthers` puts the cards that an `ExileFromTopUntil` with `keep_all` exiled on the way on the bottom in a random order. The cards that were looked for stay in exile when nobody takes them. `TokensForPairs` with a `filter`, a `count` and a `token` shows up to that many cards from your hand and makes a token for each that has the mana value of another one.
- `CopySpellForOtherTargets` with `"picks": "One"` copies for one of the other targets, and the trigger condition `SpellCouldTarget` with a `filter` says that there is one. An `AbilityActivated` trigger with `ability_targets` `{"type": "Targets", "filter": {"type": "SelfRef"}}` hears an ability that targets only this, and `"limit_leader_offset": 1` gives it the limit of the trigger before it. `"chooser": "YouAndOpponent"` on the card name that something chooses as it enters asks both.
- `Choose` an `Opponent` with `highest_number: true`, after secret numbers, is "an opponent with the highest number". `optional_player` with `ChosenPlayer` on a `CastFromZone` lets that player cast it.
- `CastFromZone` with the target `LastRevealed` is the card that was revealed before, also when an instruction in between moved something else.
- After `Bolster` the chosen creature is `TrackedSet` 0. After a `Discard` of one card, that card is `TrackedSet` 0.

## Groups, "this way" and numbers

Words of phase that the importer reads now. A record of ours can use them too:

- `AllExcept` with an `exclude` and no `relation` is every other player, also a teammate: `Controller`, `TriggeringPlayer`, `TargetPlayer`, `ParentObjectTargetController` or `ParentObjectTargetOwner`. With the `relation` `Opponent` only opponents are left.
- `MatchEachFilter` as the `selection_constraint` of `SearchLibrary` finds one card for each description. The cards go to the hand, the battlefield, the graveyard or exile. After a search and a `Shuffle`, `PutAtLibraryPosition` takes `NthFromTop`, and a `count` of 0 is "those cards on top in any order".
- `arranger` on `PutAtLibraryPosition`: you say the order of cards that belong to somebody else.
- `FilteredTrackedSetSize` and `TrackedSetSize` find their step by `caused_by`, or by the words "revealed", "discarded", "exiled", "goaded" or "sacrificed this way" when the text has only one of them. `scope: "ScopedPlayer"` counts for each player alone. After a draw, a loss of life or a payment of life or energy they are that number.
- `EventContextAmount` is still "that many" after steps that name no number, or that said "that many" themselves.
- `CurrentScopeSucceeded` in a `Not`, after a discard or a sacrifice of each opponent, is "each opponent who can't". Whether they or you get what follows is read from the text.
- `announced_x` counts {X} while the spell is cast or the ability is activated. Every step repeats the same amount.
- `SearchOutsideGame` with `Any` and no `reveal` brings a card that nobody else sees. `destination: "LibraryTop"` puts it on top of the library.
- `StackAbility` with the `kind` `Loyalty` is a loyalty ability. `GrantCastingPermission` with `PlayFromGraveyard` and `SelfRef` is for a trigger that works in the graveyard.
- An ability of the `kind` `BeginGame` with the effect `Reveal` shows the card from the opening hand and sets up a later event.
- `BecomeCopy` as it enters takes a card in a graveyard or in exile, with `InZone` in the `target`. `IsPresent` can ask about a card in a graveyard, and `ReduceAbilityCost` can be for cards there.

## Words that the engine still lacks

The records already use these words, and the importer refuses them until somebody builds the rule. [needs.md](written/needs.md) lists the cards for each. There is one word for one thing: look here and there before you make a new one, and change this list when a builder chooses another word.

Targets and the stack:

- `source_filter` on `StackAbility` describes the source of the ability that is the target.
- `by` on `CantBeTargeted` says by what. `CanTargetOnly` with a `filter` is a spell or ability that can have no other target. `IgnoreShroudFor` lets one player target it anyway.
- `announced_x` on an ability is the amount that {X} has. Nobody chooses it. `min_x_value: 1` is for an {X} that can't be 0.
- A comparison between the targets is a `SharesQuality` among the properties of the target, with the `relation` `DoesNotShare` for different names.

Costs and mana:

- `cost_contains` on `CantBeActivated` is for abilities with that symbol in their cost: `{"type":"Tap"}`. `without_cost` on an `AbilityActivated` trigger is the opposite.
- `distinct_property: "Name"` on a cost asks for different names, and `single_graveyard: true` takes all cards from one graveyard. The `relation` `SharesWithEach` compares with each of the paid objects.
- `SetTapState` with `EnchantedBy` as a cost taps the enchanted creature.
- `end_cost` and `end_payer` on `CreateDelayedTrigger`: that player may pay at any time they have priority, and the delayed trigger is gone (CR 116.2c). `ignore` on a static ability has a `cost` too, and the effect doesn't apply to that player for the turn (CR 116.2d).
- `cost_adjustment` with a `mode`, an `amount` and a `condition` makes one ability or one copy cheaper. `ReduceKeywordCost` with a `keyword` changes what that keyword costs. `ReduceActionCost` with an `action` such as `TurnFaceUp` and the `mode` `Reduce` or `Raise` is for special actions.
- `ManaCostOf` an `object` is its mana cost, as a price or as the mana that is made. `ManaSymbolCount` with the `symbol` `Hybrid` counts those symbols in a mana cost, and `ManaSymbolsInActivationCost` those in the cost of an ability.
- `ManaSpentToCast` with the `metric` `FromSource` counts mana from sources that fit. `AlternativeCostManaFrom` with a `filter` says what may make the mana for the other price.
- What mana may be spent on: `AbilityActivationOf` a card type, `SpellFilterOrClassLevel`. `when_spent` on `Mana` is the trigger for the spell it is spent on.
- `SpendManaAsAnyColor.input_type` limits it to mana of one color, and `only_granted: true` to abilities that this permanent got from something else.
- `GrantReplacement` with a `replacement` and a `duration` is a replacement for a while: for mana with `ProduceMana` as its event, where `only` limits it to `Colored` mana, or for a draw. As a modification it is an ability of what is affected. `RemoveReplacement` with the same record takes one away. `CreateDrawReplacement` is for the next draw only.
- `CollectEvidence` with the `amount` `ManaValueOfTargets` is a cost as high as the total mana value of the targets, and each step that aims has the `target_constraints` `WorthTheEvidence`.
- `GrantPlayerAction` with the `timing` `ManaAbility` lets a player pay 1 life for {C} for a while. `activation_mana_payment_restriction: "ConvokeAnyMana"` lets creatures be tapped for the mana of an ability, as long as that is all generic.
- `FirstSpellHasAssist` as a modification gives assist to the first spell of each turn. `AssistUsed` asks whether another player paid for the spell that a trigger is about.
- `mana_spend_concession` on `GainActivatedAbilitiesOfTarget`, with `input_type: "Blue"` and `permission: "AnyColor"`, is for the abilities it gives.

Facts that have to be remembered:

- Of this turn: `AttackedThisTurnBy`.
- Of the game: `NthSpellThisGame` with `n`, and `SourceWasNthSpellCast` with a `window`.
- As it was blocked: `ControllerWhenLastBlocked`.
- Who made or put something: `CreatedBySource` for a token, `CounterPutBySource` for a counter, `UsedToCraft` for the materials, and `Creator` as the scope of a number for the permanent that made this token.
- `NoteNumber` for something that isn't a rule of this turn, and `NotedCreatureTypeCount` for creature types.

Moving cards:

- `attach_to` on `ChangeZone`, `CopyTokenOf` and `RevealUntil`: it enters attached to exactly that object.
- `MatchEachFilter` takes at most one card for each of its filters. It works for `SearchLibrary`, but not yet as the `selection_constraint` of `SearchZones` and `ChangeZone`, or as the `constraint` of `ChooseFromZone` and `Dig`. `target_constraints` is only for targets.
- `enter_with_counters` also works on the `ChangeZone` after a search. `enters_tapped` and `enters_with_counters` on a permission are for the permanent that is cast with it.
- `RemainingTracked` is what the last choice left of a group.
- `ChangeZonesTogether` with `moves` moves cards from several places at once.
- `keep_count_expr` on `Dig` is a number from the game. `choice_count` on `RevealHand` is how many cards are chosen.
- `chosen_stays: true` on `RevealHand` leaves the chosen card in the hand. `ChosenObject` is that card for the steps after it: its toughness, or `DiscardCard`.
- `ParentTargets` as the filter of a `BecomeCopy` `recipient` is every target of the text, also when another creature was chosen after them.
- `TopmostInGraveyard` and `BottommostInGraveyard` are properties.
- Whose spell or ability makes the event happen is the `constraint` `EventSourceControlledBy` with a `controller`: `Opponent`, `You`, or `TriggeringPlayer` when it causes something for its own controller. It works for discards, for permanents put into a graveyard, for what is put into exile, and for a shuffle.
- `ChangesZone` and `ChangesZoneAll` with the `destination` `Exile` hear what is exiled from the `origin`, or from anywhere. Without an `origin`, or from a hand or a library, that is only cards. `EventObjects` in a batched one are all of them.
- `GrantStaticAbility` and `GrantReplacement` in `modifications` give a permanent an ability as if it were printed on it. "Equipped creature" (`EquippedBy`) and "enchanted creature" in there are what that permanent is on. With `"origin": "Resolution"` in the definition it is no ability but a rule for a while, which goes on when its source is gone; costs and attacks at a neighbour can be written like that.
- `CantUntap` for a filter with the `controller` `TargetPlayer` or `TargetOpponent`, and the duration `UntilNextStepOf` the `Untap` step of the `Target`, holds everything that this player controls in that step.
- `UntilNextStepOf` also takes the `Upkeep` of the `Controller`, and the `EndCombat` of the `Controller` for the next combat of the one who controls it.
- `MoveCounters`: without a `counter_type` a `count` lets the player choose the kinds. The `selection` `StackTargetAnyNumber` is "any number" from one permanent to another, and `ResolutionDistributionAnyNumber` is from the source onto others, or from others onto the source.
- That somebody can't attack you is `ProhibitActivity` with the activity `Attack` and `defended` as `Player`, `PlayerOrPlaneswalker`, `PlayerOrPermanents`, or `{"Planeswalker": {"subtype": "Jace"}}`. The printed words decide how long it lasts.
- `AttachmentRestriction` says what an Equipment can be attached to. A Fortification reads like an Equipment, and `AttachedTo` is the land.
- A `Token` can have `replacements` in its text. `FirstDrawThisTurn` is a condition for a replaced draw.
- `SearchLibrary` with the `target_player` `ParentTarget` searches the library of the last target player, and it's you who searches.
- "Its controller sacrifices it" is a `Sacrifice` whose `target` is an `And` of `ParentTarget` and a `Permanent` with the `controller` `ParentTargetController`.
- `CastFromZone` with a `duration` and an `And` of cards in exile and `ExiledBySource` is a leave to play them for a while. The printed words say whether it is one card or all. `Owned` by `You`, one card type, and `{"Non": ...}` narrow it down. Right after an `ExileTop` it is only about those cards.
- `CastThisTurn` with the `caster` `You` is a property: a permanent that you cast this turn.
- `ChooseAndSacrificeRest` also takes the five basic land types as `categories`.
- `ProhibitActivity` with the activity `ActivateAbilities` bans a player from activating, with the `exemption` `ManaAbilities` only what makes no mana.
- `PickFromNeighbors`: each player chooses among the permanents of the player next to them. It has a `filter` or also `categories` for one of each card type, a `direction` (`Left`, `Right`, or `ChosenLabel`), a `chooser` (`EachPlayer`, or `Controller` when you choose for all), and `gain: true` when everybody gets what was chosen for them. `TrackedSet` after it is what was chosen.
- `starting_with: "NextOpponentAfterController"` on a `ChooseFromZone` with the `chooser` `{"Each": {"scope": "Opponents", "repetition": "Distinct"}}`: the opponents choose cards in your graveyard, each another one.
- `RemoveReplacement` takes away "prevent all damage that would be dealt to this creature".
- `UntilSecondUntap` is a duration: for the next two untap steps of whoever controls it then. `UntilEvent` also takes `SpellCast` with a `Creature` as `valid_card`: until any player casts a creature spell.
- `ForAsLongAs` with the condition `IsTapped` of the `Target` lasts while the permanent that it is about stays tapped.
- Counters on entry for each thing of the opponent chosen on entry: the `controller` `SourceChosenPlayer`. Several `PutCounter` in a row are several kinds of counters.
- A delayed trigger can have a target of its own, and then `ParentTarget` in it is that target. In a batched `Attacks` it is all the attackers.
- `ChooseFromZone` on the battlefield with `up_to: true` and a `zone_owner` `{"Each": "Players"}` is up to one for each player.
- A `SearchLibrary` with `repeat_for` a `FilteredTrackedSetSize` and `target_player` `ParentTargetController` is a search for each land that was destroyed or sacrificed, and each player says once whether they do it.
- `{"type": "OtherThanTriggerObject"}` next to `ExiledBySource` in a `CastFromZone` means the other cards that were exiled with this, without the one from just now. `ChangeZoneAll` from `Exile` with the `target` `ExiledBySource` puts all of them on the bottom in a random order.
- `EachSourceDealsDamage` takes the `recipient` `Shared` with `Opponent`: each opponent.
- `GrantCastingPermission` for a `TrackedSetFiltered` gives leave for only those of the exiled cards.
- After a `for_each_target`, in the step with `after_loop: true`: an `ObjectCount` with the `filter` `ParentTarget` is how many of the targets are still on the battlefield.
- `"enters_under": "OneUnderYou"` in a search by each opponent: each of them gives you one of the cards they found.
- In an outcome with `VotedFor`, a `TargetOnly` or a `GainControl` of something with the `controller` `ScopedPlayer` is a choice and no target. The text decides whether it is a vote.
- `{"type": "Deed", "name": "DealOut"}`: a different opponent for each permanent that was just put onto the battlefield, who gets it.
- `MustBeBlocked` with `exactly`: by so many creatures, and not by more. `MustAttackDefender` with the opponents whose `LifeTotal` is at least the `Max` of all of them is an attack on one with the most life.
- `ForceBlock` with the `scope` `All` is a whole group that blocks what the trigger is about. `AttackTogether` is a static mode: if one of the group attacks, all of it attacks if able.
- `PowerTripled` is a `kind` of `CrewContribution`, beside `ToughnessInsteadOfPower` and `PowerDelta`.
- `SkipStep` with `optional: true` and `gain_life` is a step that its player may give up for that much life.
- `LastDrawnThisTurn` is a property of a card in hand. `DistinctSubtypes` counts the creature types among `Objects`, also for counters that something enters with.
- `GrantReplacement` of a `Draw` with a player as `target` is a replacement about that player for as long as the `duration` says.
- `DoubleTriggers` with `emblems: true` is also about emblems that you own.
- `{"UntilEndOfNextTurnOf": {"player": {"type": "ObjectController"}}}` is for the next turn of whoever controls the permanent then.
- `RememberPlayer` makes a target player the one that `SourceChosenPlayer` means on this permanent.
- `{"type": "EventTime", "condition": {"type": "CastingWithEmerge"}}`: as you are casting a spell with emerge.
- `CantAttack` or `CantBlock` with the condition `UnlessPay`, given with the `origin` `Resolution`, is a tax for a while. It keeps the X that was paid.
- `WithKeywordKind` and `WithoutKeywordKind` know `CumulativeUpkeep`.
- `SubstituteTextWord` after a `Choose` of `Labeled` changes: the list has each color word with the four others, then each basic land type with the four others.
- `triggering_player: "Actor"` on a trigger for a move is the player who caused it. `ZoneChangeCausedBySacrifice` asks whether it was a sacrifice.
- `BecomeCopy` as an entry replacement takes a card from a graveyard when its `target` has `InZone`. With `two_from_graveyards: true` two cards are exiled, and it enters as one of them with counters for the power of the other.
- `ExileUpToX` as an entry replacement exiles up to X cards that fit its `filter`, for `counters` +1/+1 counters each.

Changes and durations:

- `AddKeywordKindFrom` with `kinds` and a `source` gives each ability of these kinds that the source has, in all its forms. `RemoveKeywordKind` with a `kind` takes all forms away.
- `RemoveSubtype` takes one subtype away. `SubstituteTextWord` changes words of a text, and its `domains` say which ones: colors, land types or creature types. `AddNamesOfCards` with a `filter` gives names.
- `GrantAllActivatedAbilitiesOf` with a `source` can take only one `kind`, all but one with `except_kind`, or none for mana with `except_mana`. `GrantAllTriggeredAbilitiesOf` is the same for triggers.
- An exception to a copy can have a `condition`: `CopiedObjectMatchesFilter` or `WasEmbalmed`. `KeepColor` and `SetStartingLoyalty` are exceptions too.
- `chosen_color` and `chosen_creature_type` on `Token` give the token what was chosen before.
- `only_during_next_turn` on `ProhibitActivity` starts the ban with that turn.
- `and_triggered: true` on `GrantAllActivatedAbilitiesOf` gives the triggered abilities too.
- For one card each there is a `Deed`: `JoinBlock`, `PeaceTalks`, `PlayFromTheirHand`, `CounterAndStrip`, `DrawWithHelper`, `TwinWithGear`, and `ChangeWords`, where `to` is the new creature type and `never` one that can't be chosen.
- More of them: `AttachOneOfThem` with a `filter` attaches one of the permanents that a `TriggerKeeping` before it kept. `HuntSomebodyElse` attacks an opponent at random whom this creature didn't attack in the last combat, or taps it. `ShowBeforeDraw` with `life` is what happens instead of a draw: the card is shown, and any other player may pay. `AssimilateOne` with a `filter`, `modifications` and `counters` takes one creature from what the opponents reveal. `ExileByColours` with a `filter` reveals as many cards as you have colors and exiles one for each. `CastOthersFree` with a `count`, right after a choice from exiled cards, casts from among the others.

Combat and damage:

- `CanAttackAsThoughHaste`, `MayDivideCombatDamage` with `recipients`, `MayAssignUnblockedDamageToCreature`, `LethalDamageOnlyFromSingleSource`, `CanBlockAsThoughWithoutLandwalk`, `AttackOnlyIfDefenderControls`, `AttackTogether`. `exactly` on `MustBeBlocked` is a number of blockers.
- `Attacking` with the `defender` `SameAsSource` attacks what this creature attacks. `ProtectorMatches` with a `controller` is about the protector of a battle.
- `amount_filter` on a damage replacement is for damage of that amount only. `DamagePreventedOnce` with `prevented_this_way` hears each time that this shield prevents something.
- `LifeReduced` as the event of a replacement, with `to_at_most: 0`, is for a life total that would become 0 or less. `TransformedThisWay` asks whether it then transformed.
- As modifications: `DivideCombatDamage` (divided as its controller chooses among the defending player and their creatures), `AssignUnblockedDamageToCreature`, `OneSourceKills` (only damage from one source in one turn destroys it), and `StaysForOwnTriggers` (triggered abilities can't make their controller sacrifice or exile it).
- `AttackYou` and `ActivateAbilities` are activities of `ProhibitActivity`. `redirection: true` with the `recipient` `Creature` on a ban of prevention also stops damage from being dealt to something else.

Triggers and conditions:

- `batched_across: "AllObjects"` with `batched` triggers once for counters on several permanents.
- `CumulativeUpkeepPaid` and `CumulativeUpkeepUnpaid`, with `ManaSpentOnPayment` and its `colors`. `EnergyGained`, `LoseControl`, `TargetsChosen`, and `RandomEvent` are triggers too.
- `Regenerated` with `regenerated_this_way: true` in a delayed trigger hears only the shield of this ability.
- `RevealedCardMatches` with a `filter` asks about the card just revealed. `ChosenColorIs`, `PlayerIsPoisoned` and `DuringExtraTurn` ask what they say. `DuringActivationOf` a `keyword`, inside `EventTime`, asks whether it happened while such a cost was paid.
- `CastWithVariant` finds spells cast in one way, such as `Flashback` or `Teamwork`. `TappedForCost` asks whether this creature was tapped to pay it.
- `NoRepeatThisTurn` with `shared: true` keeps one list for several triggers of a card.
- Static modes that forbid something: `CantHaveCounters`, `CantPhaseIn`, `CantPhaseOut`, `CantBePlayed`, and `CantCauseSacrificeOrExile` with a `cause` and an `ability_kind`.
- `OriginallyPrintedIn` with `sets` finds names that were first printed there. `HasNoName` and `DoubleFaced` are properties. For an activated ability other than one for mana, use `HasActivatedAbility` with `except_mana`.
- `GameBegins` as an event and `IsYourCommander` as a condition are for a choice before the game. The static mode `ChosenBeforeGame` with `CommanderColor` or `CircledColors` is a color or two that are chosen before the game and then count as printed. Mana of the circled ones is `produced` `CircledColors`. `basic_lands` and `cards` belong to `Rulebreaker`.
- `Deed` with the name `TakeFromPile`: a card of the face-down pile that this exiled goes to the hand.
- `Deed` with one of these names is a rule that one card has: `ReturnFlipped` (the source comes back flipped), `ShuffleAwayBlocked` (it and what it blocks go into the libraries), `DiscardOrBury` and `GuardFromTarget` (each after a player as the only target), `HoldCardOrCreature` (after a player and a creature as targets), `DrainDefender` (in an attack trigger), `DestroyAndDisarm` with `filter` (after a creature as the only target).
- `CantBecomeUntapped` in `AddStaticMode` is more than `CantUntap`, which is only about the untap step.
- `SourceWasBlockedThisTurn` as a condition also works for a creature that has died.
- `DamageAll` with `player_filter` `ControlsMatching` and a `filter` hits each player who controls something like that.
- `LandForLand` as the mode of a static ability: an opponent with as many lands sacrifices one for each that comes.
- `XFromOpponent` with `filter` in `casting_restrictions` of the `fields`: X is how many such cards are in an opponent's graveyard.
- `AddKeyword` takes `Bushido` with a number in an effect that lasts, and `Cascade` in a static ability with a `condition` about the spell itself.
- `RandomEvent` with a player as `valid_target` hears whatever that player leaves to chance: random discards, random targets and modes, coins and dice. What goes together is one event. `CaseSolved` hears who solves a Case.
- `RevealDraws` with `who` is a static mode: these players reveal each card they draw. Then `Drawn` for the `SourceChosenPlayer` can have a `valid_card`.
- `AddCounter` as the event of a replacement can have an `execute` when it is about a player. `ProhibitActivity` with the activity `GetCounters` of the type `Poison` is for the rest of the turn.
- `MayDiscardAsInstant` and `MayCastWhileSearching` are static modes of a card about itself, in the hand and in the library.
- `RemoveFromCombat` with the `scope` `All` takes a whole group out of combat, and the next steps can speak of it as `TrackedSet`. `UntilEndOfNextCombat` ends with the combat phase after this one.
- `BlocksByChance` is an effect for the turn: piles that chance deals out take the place of the blocks. `Deed` with the name `DivideByRiver` or `TakeFromAnother` is a rule that one card has.
- `NthCastThisTurn` with `n` finds the spell that was cast as this one of the turn, counted over all players.
- `CantBeCountered` with `Or` of a `StackSpell` and a `StackAbility` as `affected` is about everything on the stack.
- `ChooseFromZone` takes `ChosenPlayer` as `zone_owner` and `chooser`: a player who was chosen before picks from their own graveyard.
- `SharesQuality` also compares `ManaValue`. With an artifact filter as the `reference`, it is "each mana value among artifacts".
- `Dig` with `keep_count_expr` in place of `keep_count` takes an amount of cards, such as {X}.
- `LeavesBattlefield` with a `destination_constraint` `OneOf` hears only moves to these zones. `Command` is one of them.
- `dynamic_min_choices` and `dynamic_max_choices` on `modal`, both `CostXPaid`, with `allow_repeat_modes: true`, are "choose X". `chooser: Opponent` on `modal` lets an opponent choose the mode.
- `HasAnotherActivatedAbility` is a property. `SharesQuality` `Color` with the `reference` `LastSpellCastThisTurn` compares with the last spell of the turn.
- `AttackedYouThisTurn`, in the condition of a `PlayBan`, is true for each player who attacked you or a planeswalker you control this turn.
- `CastCountOfSpecificCommander` with the `source` `Recipient`, as the `dynamic_count` of a `ModifyCost`, counts the casts of the commander that is cast now.
- `type_choice: "CreatureType"` on a `Behold` cost with a `count` of two or more: all of them share one creature type, which the spell remembers (`IsChosenCreatureType`).
- `AsThoughHadFlash` with a `QuantityCheck` of `CostXPaid` that is at most a number: flash only for that X or less.
- `CollectEvidence` with the amount `ManaValueOfTargets` goes with `WorthTheEvidence` among the `target_constraints` of each target.
- {X} can be in a cost of morph or disguise. In a `TurnFaceUp` trigger of the same card, `Variable` X is the number that was paid.
- `HexproofFrom` a `CardType` takes "activated and triggered abilities" too.
- In a lasting effect about a creature, `AddStaticMode` `Goaded`, the `attack_defended` `PlayerOrPermanents`, and a `BlockRestriction` of `Not` creatures with the controller `You` are about the player who made the effect.
- `WheneverEvent` with an `expiry` `ForAsLongAs` `SourceIsTapped` is a delayed trigger that ends as the source untaps or leaves. Use `OriginalParentTarget` for the target in what it does.
- `NotOwnedByController` is the property of a spell or permanent whose player doesn't own it.
- The deed `RaidTheTop`, in a trigger for a creature that damages a player: its controller exiles the top card of that player's library face down, and may play it with mana of any type.
- `unless_pay` next to `for_each_object`, `for_each_target` or a `repeat_for` with `SimultaneousInstances` asks for each of them, and everything that isn't paid for happens at once (CR 608.2c). The payer can be `AllPlayers` for "unless any player pays".
- `Choose` with `choice_type: "TwoPlayers"` as something enters: `SourceChosenPlayer` is the first of them and `SourceSecondChosenPlayer` the second. `FirstBasicLandType` and then `BasicLandType` are two different basic land types. `IsChosenLandType` finds the first of them, or a chosen `LandType`. `PlaneswalkerType` goes with `IsChosenPlaneswalkerType`.
- The cost `ExileAndPayManaCost` exiles a card from your graveyard and pays what that card costs. The cost `ManaDynamic` with a `printed` {X} can depend on the only target when that is a spell. An additional cost can be any number of +1/+1 counters, and then `ModifyCost` counts `CountersRemovedAsCost`.
- `PayCost` takes a `Composite` of mana, life and a sacrifice, two of them at once.
- `WheneverEvent` with `kept: "IsOne"` hears only events about the targets of the text, and with `HurtByOne` only events about something that one of these targets damaged this turn. After `SetTapState` with `All` in a delayed text, `TrackedSet` is what was just tapped.
- `Ward` can be `OneOf` with two prices in `data`.
- A mana ability can start with something else than its mana: a choice, a reveal, a question. Write it as an activated ability, and `import/mana_text.blood` finds out that it doesn't use the stack.
- The static mode `{"LastsAfterLeaving": ...}` holds a `CreateEmblem` with the rules that go on for the turn in which the permanent leaves. An emblem that is given as something enters, with the `pool` `Persistent`, is about the cards which that permanent exiles.
- The static mode `SparesLastLoyalty` leaves the planeswalkers in `affected` one loyalty counter. The trigger mode `TargetsChosen` hears every choice of targets, once for each spell or ability.
- `CopyTokenOf` with a `source_filter` for cards in a graveyard makes a token for each of them. `MaximumX` takes a number that is counted, like the lands you control. The duration `WhileHostTappedAndNoWeaker` of `GainControl` ends when the source untaps or is weaker.
- `GroupingsThisTurn` is how many spells and abilities made somebody guess or make piles. `NotedCreatureTypeCount` belongs to the instruction `NoteType`. A target `PlayerMatching` with `controller: "Opponent"` and `DealtDamageBySourceThisGame` is an opponent whom the source has damaged before.
- `ChangeZoneAll` with `InAnyZone` and `HasChosenName` takes all cards with a chosen name from the graveyard, hand and library of a `TargetPlayer`. The shuffle after it names that player with `ParentTargetSlot` and the `index` 0.
- A `ProduceMana` replacement takes `only: "White"` too, and `"mana_type":"ChosenColor"` is the colour that was chosen for the source. As an `AddTargetReplacement` with the duration `Permanent` it is about the target for good, and its `valid_card` is `SourceChosenObject`. `Choose` takes the `chooser` `TriggeringPlayer`.
- `RemoveCounter` with 4294967294 (all) and the `target` `GrantingObject` empties the permanent that gave the ability.
- `ExileMaterials` takes the `count` `{"type":"OneOfEach","count":4}` with a battlefield and a graveyard filter for each description, and `{"type":"SharingCardType","count":2}`. `{"CardType":{"options":"SharedByMaterials"}}` is the choice of a type that two of them share.
- `JoinForces` with `apart: true` is "each player may pay any amount of mana", the player whose turn it is first. What each one paid is `PlayerChosenNumber` of the `ScopedPlayer`.
- Mana from a mana cost: `{"type":"ManaCostOf","object":{"type":"AttachedTo"}}` is all of it, and `{"type":"ColoredSymbolsOf","object":{"type":"CostPaidObject"}}` is one mana for each coloured symbol of the card that was milled as the cost.
- The cost `{"type":"Mana","cost":{"type":"ManaCostOf","object":{"type":"AttachedTo"}}}` of an ability is what the enchanted creature costs, and the `activator_filter` `EnchantedCreatureController` lets only its controller pay it.
- `CastFromZone` with `"source_pool":{"type":"Sideboard"}` casts from among the cards that the player owns outside the game.
- `ExileFromTopUntil` with `rest`: `ShuffleIntoLibrary` or `BottomRandom` is what becomes of the other cards that were exiled on the way.
- The cost `Exile` with `"count":4294967293` (any number, at least one) and `"total_mana_value":{"type":"Ref","qty":{"type":"Variable","name":"X"}}` exiles permanents, and X is their total mana value.
- `WaitWithCounters` with a `counter_type` and a `cost_reduction` comes after a card was exiled with such counters: one is removed in each of your upkeeps, and when the last one goes you may cast the card for that much less.
- The property `ManaSpentFrom` with a `source_filter` is a spell for which mana from such a source was spent. A graveyard target worth "X plus 1" is a `Cmc` that is `EQ` to an `Offset` of X by 1.
- `FreeCastFromZones` with the zone `Graveyard`, `"zone_owner":{"Each":"Opponents"}` and `"once_per":"Owner"` is one spell from each opponent's graveyard, and `"graveyard_replacement":{"type":"Exile"}` exiles it afterwards.
- `SpendManaAsAnyColor` with `input_type` and `output_type` is one color as one other. The `mana_spend_permission` `ColorlessAsAnyColor` of a permission is for that card.
- `Behold` as a cost with the `action` `ChooseOrWarped`: "choose a creature you control or a warped creature card you own in exile".
- `SpendManaAsAnyColor` with the `input_type` `White` and `"other_mana":"Colorless"`: all other mana counts only as colorless. The `affected` `OwnNonlandCardsElsewhere` with `SetColor` white is "spells you control and nonland cards you own that aren't on the battlefield".
- `SpendManaAsAnyColor` with `"one_spell": true` in the statics of a `CreateEmblem` with a duration is "for one spell this turn, you may spend mana as though it were mana of any type". The player says for which spell.

Words for a few cards each:

- `RemoveCounter` with the scope `Among` and an `UpTo` count takes counters from several permanents together, and `max` -1 is any number. With `counter_type: "Any"` its one target can be an `Or` of permanents and `Opponent`.
- After `ChooseCounterKind`, `TakeChosenCounter` removes one counter of that kind from where it was chosen. `PutChosenCounter` also puts one on a suspended card.
- `RemoveSupertype` takes `Snow` too. `BlockedOrWasBlockedThisTurn` is a property.
- `from_zone: "Hand"` with `CantPlayLand` closes the hand for lands only. For spells write `CantCastFrom` next to it.
- `min_x_value: 1` on a spell without targets that depend on X: X can't be 0.
- On an Aura, `ParentTargetOwner` without a target is the owner of the enchanted permanent, and `damage_source: "AttachedTo"` is that permanent.
- `PutAtLibraryPosition` with `Top` takes a `count` after `RevealHand`. After `ChooseFromZone` in the graveyard it needs an `arranger`, and the player chooses the order.
- `KeywordAbilityActivated` takes `Exhaust`, and with `trigger_zones: ["Graveyard"]` a card there hears it. `Amass` takes `ParentTargetController` as `player`.
- `PhaseOut` with the duration `UntilHostLeavesPlay`, and `tapped: true` when it phases in tapped.
- `RememberCard` keeps its `target` for the other abilities of the permanent, which name it `ChosenCard` or `SourceChosenObject`. It keeps one. With the `retention` `Accumulate` it keeps every permanent, and the `Deed` `ReturnTaken` exiles all of them and returns them to their owners, also when the permanent that took them is gone.
- `Harness` and `SourceIsHarnessed`. `Behold` with the action `ExileChosen` exiles what is beheld. `PayLifeAsColoredMana` with a `color`. `enter_tapped: "Tapped"` on `GraveyardCastPermission`.
- `AddTargetReplacement` of `None` with a `ChangeZone` replacement keeps creatures out that weren't cast, or that come from exile, until end of turn.

Part V's words of the last evening:

- `AddKeyword` for cards in a hand or a graveyard works for cycling, ninjutsu, encore, miracle and dredge. The price can be `SelfManaCost`, or the mana value as generic mana.
- `Outside` in a `PlayFromZone` permission is for cards from outside the game.
- `ReduceActionCost` with the action `Buyback` makes buyback cost less generic mana.
- `CountersForUntapping` with a `counter_type`: a permanent that would untap in the untap step gets such a counter instead.
- `SharedCover` with an `amount` and a `filter`: that much of the combat damage each of these creatures deals is prevented, shared between everything it hits.
- `NoteColors` as a part of a cost keeps the colors of the mana spent on the ability, and `SharesColorWithManaSpent` compares with them.
- `HandOfTwo` with a `filter` searches for exactly two cards with different names. An opponent picks the one that goes to the hand.
- `PayLifeEntering` takes a `most`: a number that the payment can't go over.
- `SameNameAsSpellCastThisTurn` is a property of a card that has the name of a spell you cast this turn. `Modal` is a property of a spell with modes, and `EventContextSourceModesChosen` counts the modes that were chosen for it.
- A `TapCreatures` cost with `SharesQuality` `CreatureType` is paid with creatures that all have one type in common.
- `RemoveCounter` with `AmongObjects` and `loyalty` counters can be a part of a flashback cost: the count for "X" is 4294967295, and 4294967293 when X can't be 0.
- `locked_until_owners_turn: true` on the `ChangeZone` to the `Hand` that takes the place of a death: everybody sees the card there, and its owner can't play it until their next turn.
- `from_permanent: true` on a `StackAbility` of the `kind` `Activated`: "from an artifact" without the word source means a permanent, so an ability of a card in a hand doesn't count (CR 109.2).
- `ExileWithAttached` with `note_counters`, and later `ReturnWithAttached` with `enter_tapped` and `noted_counters`: what was exiled with its Auras comes back tapped, with the counters it had. In a delayed trigger its target is `OriginalParentTarget`.
- `play_origin_qualifier: "ExiledWithSource"` on a `PlayCard` or `SpellCast` trigger: only a card that this object exiled.
- Cards in your graveyard gain something for a while in a lasting effect: `AddKeyword` of `Flashback`, `Escape` or `Harmonize`, or `GrantStaticAbility` with a `GraveyardCastPermission` whose `affected` is `SelfRef`, to cast or play them.
- `Morph` takes an `X`. The trigger as it is turned up names it as `Variable`.
- `Deed` of `FaceDownPile`: with a `filter` and a `player`, those cards of a graveyard, and otherwise the card itself. `top` adds cards from your library. They're shuffled and manifested, or with `back` put on top of the library.
- `Deed` of `RiseFromEvidence` with a `count`: exile this card and collect evidence, and it returns tapped. `Deed` of `EachSortsTop` with a `count` and a `filter`, and `Deed` of `DealAgain`, are one card each.
- `Deed` of `SearingLight`, `CloakOwn` (creatures with disguise become one shuffled pile and are cloaked) and `CastTheOther` (of two linked exiled cards, in a `SpellCast` trigger) are one card each. `ExileOrLose` with a `count` stands in a `DamageDone` replacement, and `OpenDraw` with a `life` in a `Draw` replacement: the card is shown, and a creature is discarded unless the player pays.
- The cost `UnattachFrom` with a `filter` and a `count` takes an Equipment off the source. `NoteManaSpent` keeps which mana was spent on this ability, and mana of `NotedType` is of that type. The player action `Forage` in a `PlayerPerformedAction` trigger hears both ways to forage. An `exalted` counter gives its ability once for each of them.
- A `DamageDone` replacement that is `Optional` can have the `choice_authority` `SourceController`. `CastFromZone` of `ExiledBySource` with a `duration` and a `cast_cost_modifier` is about all cards exiled with the permanent.
- `RemoveAllAbilities` with `except` `ManaAbilities` leaves the mana abilities. The `Deed` `ReturnToAnother` has the trigger `otherwise`: an Aura looks for another creature when its own one dies, and without one it returns as an enchantment that has only this trigger, about the player whose creature died (`SourceChosenPlayer`).
- `NoteManaSpent` with `all` keeps the amount too, and which card the ability exiled. Mana of `NotedMana` is that mana, and the restriction `LastExiledCard` lets it pay only for that card.
- `PlayerActionsThisTurn` takes `FaceDilemma`. `Riot` can be the keyword of `AddKeywordUntilEndOfTurn` for spent mana, with the duration `Permanent`.
- Costs: `Sacrifice` with the `requirement` `all`, or `aggregate` with a `TotalPower`. `EffectCost` with a `RollDie`, and the result is X. `RemoveCounter` with the selection `AmongObjects` in the `extra_cost` of `ExileCastPermission` with the mode `Additional`.
- `GrantCastingPermission` of `PlayFromExile` takes the `grantee` `TriggeringSourceController`. `ExiledThisWay` is a pile source, and a pile can go to the `Battlefield` with `enters_under: "You"`.
- `AtNextPhaseForPlayer` takes the `player` `ChosenPlayer` right after `Choose` of an `Opponent`. In that instruction `PlayerAttackedPlayer` with `ChosenPlayer` as `attacker` asks about the turn that is going on.
- In a later instruction of a blocking trigger, `EventTargetController` is the controller of the other creature.
- `per_player_condition`: `YouCastSpellThisTurn` with `CantAttack` for creatures of an `Opponent`, `YouAttackedThisTurn` with `CantBeCast` for `Opponents`.
- `Choose` with `secret: true`, `persist: true` and three `options` of `CreatureType`. `RevealChosenType` is the cost that reveals it.
- Properties `PrepareSpell` and `WasPlayed`, the keyword kind `Modular`, and `DistinctFrom` the `GrantingObject` in a trigger that an Equipment gives.
- `CastCopyOfCard` with the cost `SelfManaCost`: the copy costs what the card costs. `ManifestDread` takes `repeat_for`, and `TrackedSet` afterwards is all of those creatures.
- `AsEachPlayer` with `does`: each player in turn follows that ability as though they controlled it, and `Controller` in it is that player.
- `GrantAllActivatedAbilitiesOf` and `GrantAllTriggeredAbilitiesOf` in one rule, with the same `source`: all activated and triggered abilities of those cards.
- `ProhibitActivity` of `Attack` for `SourceController`, with `defended: "Player"` and the `protected_scope` `ParentTargetedPlayer`: you can't attack that player. Their planeswalkers can be attacked.
- With the condition `WhenYouDo`, `Fight` and `Destroy` about `ParentTarget` are an ability of their own about the target from before, which it doesn't target.
- `Deed` `ExileNamesakes` after a `TargetOnly` of a player: their graveyard but basic lands is exiled, and any cards with those names from their library too.
- `Deed` `BecomeOneThatLeft` with `from: "EventObjects"`, `kinds` and `until: "EndOfTurn"`: this creature may become a copy of one of the cards that the trigger is about.
- `ShieldForPay` with `cost` and `amount` after an effect with one target: "until end of turn, you may pay {1} any time you could cast an instant. If you do, prevent the next 1 damage to it".
- `Sacrifice` with `player: EventTargetController` in a delayed trigger: the controller of that creature sacrifices it, and not the controller of the ability.
- `CantBeBlockedBy` with a `filter` of creatures whose `controller` is `{"ChosenPlayer":{"index":0}}` is "can't be blocked by creatures that player controls", after a `Choose` of a player.
- `BecomeCopy` with the duration `WhileTargetTapped` ends when the creature that was copied untaps or leaves.
- `GainControl` with the duration `WhileTargetEnchanted` is "for as long as that creature is enchanted".
- `CounterAdded` with `"or_player": true`, `batched`, the `valid_card` `Permanent` and the `valid_target` `Controller` is "whenever you put one or more counters on a permanent or player".
- `AdditionalLandDrop` with a `count` of X is for a spell or ability that says "you may play X additional lands this turn".
- `CastFromZone` with `"caster":{"type":"OwnersOfCardsExiledBySource"}` is "the exiled card's owner may cast that card".
- `CastFromZone` with the `target` `Typed` `Card`, `Owned` by `ParentTarget` and in the zone `Hand`, and the `optional_player` `ParentTarget`, is "target opponent may cast a spell from their hand". The spell is then `LastCreated`.
- `AttackedThisTurn` with `"defender":"You"` in a filter is "that attacked you this turn".
- `AddKeyword` with `{"Protection":"EachColorOfTriggeringSpell"}` is "protection from each of that spell's colors".
- `ExchangeControl` with a `target_b` whose `Cmc` is `LE` the `ObjectManaValue` of `Target` compares it with `target_a`. The same with `PtComparison` and `Power` is for the power.
- `GraveyardCastPermission` takes `mana_spend_permission`, like a permission for exile.
- `ChangeZoneAll` of Auras from your graveyard with a `host_restriction`: only these can be enchanted this way.
- `Mana` with `AnyCombinationOfObjectColors`, a `count` and the `scope` `Demonstrative` is mana of the colors of the card that was just revealed.
- `life_amount: ["EQ", 1]` on a `LifeLost` trigger: exactly so much, in one event. With the constraint `EventSourceControlledBy` it is only what a spell or ability takes, and no damage.
- `same_ability: true` on a trigger: it is the second event of the ability right before it, with the same `execute`. `AbilityUseCountThisTurn` counts both together.
- `Deed` with the name `TakeFromPile` belongs in a `CreateDrawReplacement`.

Words of part W's evening:

- The trigger `Foretell`. `zone_change_occurrence` `FirstEachTurn` also works for land cards that you own and that go to the graveyard.
- `counted_targets` with a filter, on a trigger for `SpellCast`: `TargetCountOfSpell` is then the number of its different targets like that.
- A `valid_source` of `StackSpell` with `DamageReceived` is damage from a spell, and `TriggeringSpellController` is its controller.
- `Owner` as the player of `RevealUntil` is the owner of the source. `AddAllLandTypes` gives every land type.
- `AddRestriction` of `DamagePreventionDisabled` with the `scope` `ParentTarget`: damage to that target can't be prevented or go elsewhere.
- After `PreventDamage`, a `CreateDelayedTrigger` for the next end step puts counters on the target for what was prevented.
- `CountersPersistAcrossZones` without a hand and a library. `GrantingObjectCaster` is the player whose spell gave the ability.
- `GrantAbility` works in a static ability with the `active_zones` `Graveyard`.
- Deeds in `rules/last_deeds.blood`: `OnlyOneBlocks`, `RideAway` and `TheyRevealToCast` with a `filter`, and in `rules/card_deeds.blood` `DrawAttacks` and `ExiledForIt`.
- `ProhibitActivity` of `AttackYou` takes `only_the_player: true`, which leaves out planeswalkers, and `attackers`, a filter of the only creatures it is about. It can last `UntilYourTurn`.
- `AddTargetReplacement` of `None` with the event `GameLoss` and `single_use: true` is for the next time that player would lose. A `Mandatory` replacement for the entry of others can have `once: true`.
- Static modes about the permanent itself: `ManaAbilitiesCostMore` with a `PayLife` of 1, and `DrawsBeforeConnive`. `IdlePlayersCantBeAttacked` is about every player who neither cast a spell nor put a nontoken permanent onto the battlefield in their last turn.
- `KeepUnspentMana` with `colors` is an effect for the turn. `SkipNextStep` with the duration `UntilEndOfTurn` skips only a step of this turn.
- `LifeGained` can have a `valid_source`, the spell that made that player gain life. `DamageDone` can have an `Or` as its source.
- A `Moved` replacement can put cards on the `Bottom` of a library with `reveal: true`. With the condition `Not` `WasCycled` it leaves out a card that is discarded for cycling.
- `DungeonsCompleted` is a number. `SnowOfSpellColorSpent` is a condition in a trigger for a spell that is cast. `RemoveKeyword` of `Soulbond` among the `additional_modifications` of a `CopyTokenOf` is a copy that loses soulbond.
- `HoldWithPaid` after a target, and later `ReturnHeld` with `TrackedSet`: that card and the one given up as a cost come back together.
- `SpareTheHighest` with `sides`: each player rolls such a die, and the source cannot attack the opponents with the highest result or their planeswalkers this combat.
- `HealDamage` with a `target` takes all damage off it, also in the place of a destruction. The static mode `EntersOnlyIfPaidFor` is for a permanent that is exiled unless mana was spent to cast it.
- `declined` on a step with `WhenYouDo` is what happens when nothing was done. It belongs to the instruction before, and not to the new ability.
- `EachPledges` with two `options` is what each player chooses as a permanent enters, and the property `ControllerPledged` with `which` 0 or 1 asks for it.
- Deeds: `DrainTarget` with an `amount`, `HitOpponentsHarder` with `times`, `ReturnAsYouUntap`, `CollectAnyEvidence`, and `BorrowCommander`, after which `GoHome` with a `target` sends that commander back.
- `Landwalk` takes `ChosenType`, after a choice of a land type. `Saddle` and `Unearth` can be given: `Unearth` and `Embalm` until end of turn, to the cards in a graveyard now or to one target there. `JumpStart` can be given as flashback is.
- A cost `Sacrifice` with `half: "Up"` is half of those, rounded up. `CantBeAttacked` is a static mode for a planeswalker.
- `AttachToPlayerAsTurned` is a static mode of an Aura with enchant player: as a permanent turns into it, its controller chooses a player for it.
- `ManaSpentToCast` with the scope `ResolvingActivation` takes `DistinctColors`: how many colors were spent on this activated ability.
- `TriggerEventManaType` takes a `count`. `PropertyAggregate` with `ManaSymbolCount` also takes cards in a graveyard, with the function `Sum`. A mana restriction can be `FaceDownSpell`.
- `Deed` with the name `DestroyForLife` (`filter`), `FindNamesakes` with `creatures: true`, and `WearFromGrave`, whose Auras the next steps name `TrackedSet`.
- `TriggeringSpellMatchesFilter` is also a condition in a delayed trigger for the next spell. With `DifferentTargetPlayers`, `optional` on a trigger means all of the modes or none.
- Given `Madness` has the cost `SelfManaCost` and is for cards with the properties `Owned` and `OffBattlefield`.
- A replacement with the `event` `Counter` is about a spell that a spell or ability of its player would counter: `ChangeZone` to exile, and then an `optional` `CastFromZone` in the mode `Play`.
- A `Draw` replacement takes `draw_cause`: `CyclingOfAnotherNonland`. `TriggeringSource` in its text is the cycled card.
- `ChangeZoneAll` of a `TrackedSet` to the bottom of a library in a `random_order`, after `ExileFromTopUntil` and an offer to cast the card: all the exiled cards that weren't cast, and not only the last one.
- `mana_spend_permission` `SnowAsAnyColor` is for a static permission that isn't free. `TriggerOnSpend` with `abilities_too` copies an ability as well.
- The trigger mode `PutOnStack` hears what comes onto the stack with its targets. `AbilityActivated` takes the condition `ManaFromSourceSpent` with a `source_filter`, also for mana abilities.
- `SearchLibrary` for one card and then `CastFromZone` of `ParentTarget` `DuringResolution` casts it out of the library. Write the `Shuffle` after it.
- `CastCopyOfCard` takes the `copier` `TriggeringPlayer`, and as its target an `And` of `ExiledBySource` and the kinds of cards that are copied.
- `Ward` with `Discard` takes a `filter` for the card.
- `PlayFromGraveyard` takes `graveyard_destination_replacement` and a `cast_cost_modifier` with `unless`: the spells that don't cost more. That can be asked of their targets.
- `NoSpellCastWithMana` with a `source_filter`, next to the property `ManaSpentFrom`, is for the first spell each turn that such mana was spent on.
- `ExileTop` with `exiler_may_play`: whoever exiled the cards looks at them and plays them. `actor` is another player who exiles your cards.
- `Deed` with the name `CastEnchantedCopy` (`filter`) is for an Aura on a card in a graveyard: a copy of that card is cast, the card is exiled, and the Aura moves to another card like this.
- The static mode `WearsTopOfGraveyard` of `SelfRef`: the full text of the creature card on top of its controller's graveyard, and its own first activated ability besides.
- The condition `AnyActivatedAbility` of `AbilityActivated` says that the text really means mana abilities too. Without it, and without `ActivatedAbilityIsNonMana`, a copy of the ability is refused.
- The static mode `SetsColorWords`: all instances of color words in the text of spells and permanents are the color that was chosen as it entered. The card needs the replacement with `Choose` of `Color` and `persist`.
- `ForceAttack` with `required_defender` `OtherTarget` comes after two target players. Its `target` is every creature that the `TargetedPlayers` control, and each of them attacks the other player. It needs the `scope` `All`.
- `TapOthersLands` with the `restrictions` `["SpellOnly"]` lasts until end of turn: lands that you don't control can be tapped for your spells.
- `LikeLastExiled` with the `source` `ExiledBySource` is a modification of the permanent itself: the size and the creature types of the last creature card exiled with it. `keeps` lists the types that it has besides. It needs the condition that there is such a card, `CardsExiledBySource` with `card_types`.
- Deeds: `TapForOpponents` with `execute`, in which `EventObject` is the creature that was tapped and `TriggeringPlayer` the opponent it was tapped for. `ExileGivenUp` exiles what was sacrificed for the activated ability. The source has to be among it.
- "Any number of" creatures to sacrifice for an activated ability is the `count` 4294967295. With the source among the costs the filter needs `Another`.
- `ParentTargetOwner` in a trigger for an attack is the owner of the creature that attacks.
- `GivePlayerCounter` and `PlayerCounter` take the kind `Contract`. Another kind that only one card names is one line in `import/effects.blood` and one in `import/counters.blood`.
- `CreateDelayedTrigger` with `WhenNextEvent` and the mode `LosesGame`: when the player that the trigger is about loses the game. Its `condition` is asked at that moment, and `TriggeringPlayer` is that player. The deed `CopyEstate` in it makes a token copy of each artifact and creature that they controlled.
