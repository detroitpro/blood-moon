# Writing card records

Run `bench card "CARD"` to see the current printed text, rulings, and phase record.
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

A known phase part or a grammar repair takes priority over a written slot edit.
Use `all: true` when an unread face needs to be rebuilt, such as when phase dropped
an instruction. Add `misplaced: true` to rebuild a face whose existing parts are in
the wrong lists even if phase reports it as complete. The replacement supplies all
four lists. Omit `at` and `from`, account for each printed line,
and use `keep` for line numbers represented by retained fields such as keywords.
Use `fields` to revise those top-level rule fields when needed.

## Checking a draft

Run `lab written CARDS.json FILE` to check anchors and see which cards are complete and
which the importer accepts. If phase has no equivalent, give the missing operation or
condition a descriptive type with structured arguments and add the term below. A complete
record can still need engine support.

Have a second writer work from the same card list and source data independently.
Run `lab written CARDS.json A B` to compare the compiled rules after normalizing the
order of independent filter predicates. A card must be complete and compile on both
sides to agree. Resolve disagreements before copying entries to `written/accepted.json`,
which lab, the count job, and the server use. Keep drafts in separate files.

## Trial vocabulary

These labels did not occur in the version of the phase data used for the trial.
Some also exist in phase's AST. Counts are by card. `CreateReflexiveTrigger`,
`DrawForDamageParticipants`, `ExileFirstMatchForEachPlayer`, and
`ObjectsModifiedByPreviousEffect` each occur twice.

<details>
<summary>Labels appearing on one card each</summary>

`ActivePlayer`, `AddAllNonbasicLandSubtypes`, `AdditionalActivationCost`, `AllowOwnWarpFromGraveyard`, `AssignBlocks`,
`AtNextPhaseIfTrackedCardsInZone`, `AttackedAnyPoisonedPlayer`, `AurasYouControlledAttachedBeforeDeparture`, `BindResolutionValue`, `CantCastAboveObjectCount`,
`CantCastFromZones`, `CantPreventDamageFrom`, `CastAlternativeSpellTypeFromGraveyard`, `ChangeCreatureTypeText`, `ChooseAndMoveTrackedCard`,
`ChooseAndRemoveAllCounters`, `ChooseCreatureType`, `ChooseDieResult`, `ChooseLinkedPlayers`, `ChooseOnePermanentPerPlayer`,
`ChoosePermanentAndReturnToOwnersHand`, `ChooseRandomNumber`, `ChosenDieResult`, `CommanderCastsFromCommandZone`, `ControlChangePerformed`,
`ControllersOfMovedObjects`, `CopyCreatureAttackingEachOtherOpponent`, `CopyLinkedCreatureCharacteristics`, `CopyStackObject`, `CounterCountParity`,
`CountersMoved`, `DamageDealtToOpponentsThisTurn`, `DeclaredAttackersTotalPower`, `DeclaredTargetPlayer`, `DestroyingSpellOrAbilityControlledBy`,
`DigWithAlternateKeep`, `EnteringSpellWasCast`, `ExchangeTextBoxes`, `ExchangeWithGraveyard`, `FreeCastPerNonlandCardType`,
`GreatestOtherPlayerProperty`, `IgnoreHexproofWhenTargeting`, `LandTappedForMana`, `LastUnattachedHost`, `LegalTargets`,
`LifeBelowStartingTotal`, `LifeLostThisTurn`, `LimitChosenX`, `LinkedReanimatedCreature`, `MatchedExiledCard`,
`ModifySpellEntry`, `NextAdaptIgnoresExistingCounters`, `NotChosenThisWay`, `ObjectsControlledByLegalTargets`, `OfferCastFromTrackedSet`,
`OfferCastToPlayer`, `OfferEachPlayerTheirMatchedCard`, `OneOfEachKindAbsentFromDestination`, `OneOfLinkedPlayers`, `OneOfSourceColors`,
`OpponentOfCreatingController`, `OpponentsWhoLostLifeThisTurn`, `OpponentsWithMoreCardsInHand`, `OtherAnyTarget`, `OtherInstantOrSorceryTypeThan`,
`OtherLinkedPlayer`, `PlayFromGraveyardOncePerOwnTurn`, `PlayerDamagedBySource`, `PlayerProperty`, `PlayersWhoChose`,
`PowerOfObjectExiledByEachPlayer`, `PreventAllBut`, `PreventAttacksAgainstHighestRollers`, `ProhibitCasting`, `ProhibitTargeting`,
`ProtectSpellsFromCounters`, `PutCountersSimultaneously`, `PutFromHand`, `ReanimateAndLinkAura`, `RecipientBlocksOrIsBlockedBy`,
`RepeatLibraryLook`, `RepeatOptionalEffect`, `ReplacementAffectedPlayer`, `ReturnOneDestroyedCard`, `RollAgain`,
`RollDieForEachPlayer`, `SacrificeAll`, `SacrificeHighestPowerForEachPlayer`, `SacrificedObjectMatches`, `SecretChoiceWithOutcomes`,
`ShufflePermanentsIntoOwnersLibraries`, `ShuffleTargetedPermanentsIntoOwnersLibraries`, `SimultaneousControlExchange`, `TapNotFromAttackDeclaration`, `TargetOnePermanentPerPlayer`,
`ThisAbilityResolutionCountThisTurn`, `UnchosenDieResult`, `UntilNextTurnOfCreatingController`, `VoteWithTally`, `WarpWithCompositeCost`.

</details>
