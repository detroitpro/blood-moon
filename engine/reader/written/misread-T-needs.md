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

## The second half of a card is missing in the data

Indulge has an aftermath half named Excess (CR 702.127). Phase's file has neither the half nor a link to it, so a record can't add it. The first half is right. The card shouldn't count as playable.
