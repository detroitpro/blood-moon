# What the misread cards of part U still need

Mechanisms for several cards come first. Unless it says otherwise, the record is in [misread-U-first.json](misread-U-first.json) and waits.

## The source of an ability on the stack decides whether it can be a target (CR 113.7, 115.1)

The importer reads only whose it is and which kind. I write it as `source_filter` on `StackAbility`.

- Abstruse Archaic (a colourless source)
- Emerald Dragon, for its Adventure Dissonant Wave (a noncreature source)

## An Aura is put onto the battlefield attached to something named (CR 303.4f, 303.4g)

Now its controller picks anything it can enchant. I write it as `attach_to` on `ChangeZone`. The card stays where it is if it can't enchant that.

- Holy Avenger (the equipped creature)
- Nomad Mythmaker (a creature of that player's choice, not a target)

## A lasting rule for a group keeps the group that was there (CR 608.2h, 611.2c)

`LendAll` with only a rule word becomes a standing rule, and its filter is asked again later (`resolve.blood`, `is_rule`). At the untap step nothing attacks, and a target is forgotten once the spell has left the stack. No record can say it, so there is none for these two. A plain description of creatures is right as it is.

- Tangle (nothing stays tapped)
- Intimidation Bolt (with `DistinctFrom` it compiles, but the target couldn't attack either)

## A ban on activated abilities by name reaches every zone (CR 113.6, 113.7)

`forbid.blood` skips each source outside the battlefield when there is a filter. That is right for a card type and wrong for "sources". The record is right.

- Phyrexian Revoker (cycling the named card is still allowed)

## Another player manifests dread (CR 701.62a)

`ManifestDread` has no player. The engine has `UnderControlOf`. I write it as `target`.

- Unwanted Remake

## A card returns under the control of an opponent chosen on resolution (CR 110.2a, 608.2d)

The importer knows two other players in `enters_under`. The engine has all of it. I write `ChosenPlayer`.

- Zuko, Conflicted (the record also has the loss of life in each mode)

## An additional trigger only for attacks by some creatures (CR 603.2d)

The cause has no subject, so attacks of opponents count too. `TriggerCause.Event` has room for one. I write it as an event of `ControlledCreature`.

- Wulfgar of Icewind Dale

## A delayed trigger counts how many of the kept cards are still where they were put (CR 603.7c, 608.2h)

I write it as `TrackedSetSize` in the delayed part.

- Dragonhawk, Fate's Tempest

## A delayed return gives the card a colour and a type as it enters (CR 603.7c, 614.12)

The importer does this for an immediate return only. Now the change is put on the card in the graveyard and is lost.

- Grave Betrayal

## The player sees the card that was found and then chooses its zone (CR 608.2d, 701.23)

`Find` and `OneOf` are there. The importer refuses a choice right after a search.

- Dina's Guidance

## A static ability is only on during extra turns (CR 500.7)

The engine has `IsExtraTurn`, and only triggers can use it. I write it as the condition `DuringExtraTurn`.

- Medomai the Ageless

## A creature type in common with every single object that paid the cost (CR 205.3m, 608.2h)

Not with their types together, but with each one.

- Cryptic Gateway

## Which tokens this permanent made (CR 111.2, 607.2)

Now every token on the battlefield is destroyed. I write it as `CreatedBySource`. A name isn't enough, because other effects can copy such a token.

- Tombstone Stairwell

## Of the cards exiled on the way, the last one enters and the others go to the bottom (CR 608.2c)

`LastMatchingExiled` works for casting and not for `ChangeZone`.

- Venture Forth

## A draw is replaced only the first time each turn (CR 614.5, 614.11)

I write it as `frequency` on the replacement, next to the exception for the draw step.

- Reed Richards, Smartest Man

## Lands that could make a type of mana that another land could make (CR 106.7)

The player is wrong as well: it has to be the one whose land it was.

- Mana Web

## A cost is several cards with different names (CR 601.2h, 602.2b)

I write it as `distinct_property` on `Discard`.

- Ormos, Archive Keeper

## Flashback costs are changed, and not the other ways to cast the card (CR 601.2f, 702.34a)

Our record gave the artifact flashback for nothing. I write it as a property for how the spell is cast.

- Catalyst Stone

## A permanent enters as a copy only under a condition (CR 614.12, 707.5)

The importer refuses a condition on an optional copy.

- Protean Raider

## Each counter that is removed triggers on its own (CR 603.2c)

The event is one for all counters of a kind. Two removed at once have to give two triggers here, and one for "one or more". The record is right.

- Dinosaurs on a Spaceship

## The level of a Class is not asked again when its trigger resolves (CR 113.7a, 603.4)

With a second condition the level is asked too, and it is false once the Class is gone. The record is right.

- Bandit's Talent (level 2)
