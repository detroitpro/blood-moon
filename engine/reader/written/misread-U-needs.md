# What the misread cards of part U still need

Mechanisms for several cards come first. Unless it says otherwise, the record is in [misread-U-first.json](misread-U-first.json) and waits.

## Words for joke and playtest cards (CR 100.7)

Commander doesn't allow most of them. Each needs a fact that isn't in the rules: words in a name, a hat in the picture, a watermark, being a playtest card, the first name in the alphabet, half a mana. Without the words our engine plays them far too strong, so the records keep them out.

- Oddly Uneven
- Park Re-Entry
- Hammerfest Boomtacular
- Stika, Playtestress
- Zzzyxas's Abyss
- City of Ass

## An Aura is put onto the battlefield attached to something named (CR 303.4f, 303.4g)

Now its controller picks anything it can enchant. I write it as `attach_to` on `ChangeZone`. The card stays where it is if it can't enchant that.

- Holy Avenger (the equipped creature)
- Nomad Mythmaker (a creature of that player's choice, not a target)
- Academy Researchers

## Which tokens this permanent made (CR 111.2, 607.2)

Now every token on the battlefield is destroyed. I write it as `CreatedBySource`. A name isn't enough, because other effects can copy such a token.

- Tombstone Stairwell
- Arcane Artisan
- Dual Nature (also its second trigger looks for the name of the creature that left)

## The source of an ability on the stack decides whether it can be a target (CR 113.7, 115.1)

The importer reads only whose it is and which kind. I write it as `source_filter` on `StackAbility`.

- Abstruse Archaic (a colourless source)
- Emerald Dragon, for its Adventure Dissonant Wave (a noncreature source)

## The player who was the target of the other, linked ability (CR 607.2)

Now it is the controller. I write it as the player `LinkedAbilityTarget`. The permanent has to remember that player also after it has left.

- Laquatus's Champion
- Soul Scourge

## Abilities with, or without, the tap symbol in the cost (CR 107.5)

I write it as `cost_contains` on `CantBeActivated` and as `without_cost` on a trigger for activated abilities. The engine knows which costs have the symbol (Magewright's Stone uses it).

- Katabatic Winds
- Artifact Possession (now only its first half works)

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

## A lasting rule leaves one target out (CR 608.2h, 611.2c)

`DistinctFrom` alone compiles, but the rule is asked again after the spell has left the stack, and then nobody is the target any more. I write `lasting` next to it.

- Intimidation Bolt

## An opponent chooses one of the targets (CR 601.2c, 608.2d)

Phase has the word already: `target_chooser` with `Opponent`. The importer refuses it, so Evangelize, Preacher, Arena, Magus of the Arena and Diaochan wait for it too. The controller first picks which opponent.

- Cuombajj Witches

## One trigger for counters that several planeswalkers get together (CR 603.2c)

I write it as `batched_across` with `AllObjects`.

- Bioessence Hydra

## What an opponent did to destroy something this turn (CR 608.2i)

The cost is lower if an opponent's spell or ability destroyed a land. I write it as `PermanentDestroyedThisTurn` with a filter and `by`.

- Cobra Trap

## Choose both or one, and not up to both (CR 700.2)

The conditional number of modes needs a lower limit as well. I write it as `min_choices` on `ConditionalMaxChoices`.

- Prophetic Titan

## Two triggers of one ability share the list of what was already chosen this turn (CR 603.2)

I write it as `shared` on `NoRepeatThisTurn`. The record also has the filter for the number 4, which was missing.

- The Fantastic Four

## A land with an activated ability other than those for mana (CR 605.1a)

I write it as the property `HasNonManaActivatedAbility`.

- Tsabo's Web

## The topmost card of a graveyard that fits (CR 404.2)

The engine has it (Shallow Grave uses it). The importer finds it only in the text of the step. I write it as `target_selection_mode` with `Topmost`.

- Mistmoon Griffin

## The size is the number of counters on each creature itself (CR 613.4b)

I write it as `CountersOn` with `Recipient` as the base power and toughness of a group.

- Spark Rupture

## Has all names of a group of cards (CR 201.2a)

I write it as `AddNamesOfCards`.

- Spy Kit

## A creature doesn't untap in the untap step of one player, who can be someone else than its controller (CR 502.3, 611.2a)

I write the end as `UntilNextStepOf` with `OriginalController`.

- Reveka, Wizard Savant

## Each player chooses from their own hand before anybody sees a card, and then all are moved together (CR 101.4a, 608.2f)

Ours lets each player exile in turn order, so the later ones know more. I write it as `scope_timing` with `SimultaneousInstances`, as part V does for Nicol Bolas, God-Pharaoh.

- Mind Swords

## Mana that can only be spent on abilities of artifacts (CR 106.6)

`ActivateOnly` is for every ability. I write it as `AbilityActivationOf`.

- Soldevi Machinist

## A creature has to block a second target (CR 509.1c)

Now it has to block the first one, so itself. The importer knows only the source and the one of the event. I write the other target as `attacker`.

- Hunt Down

## The token has the chosen colour and the chosen creature type (CR 111.4, 607.2)

The importer refuses to choose two things on entry together with such a token. I write `chosen_color` and `chosen_creature_type`. Riptide Replicator needs the same.

- Volrath's Laboratory

## Can't be beamed up

A keyword action of one set that our engine doesn't have. I write it as `CantBeBeamedUp`. The same record now taps the enchanted permanent without a target.

- Marooned

## Prevent the damage by everything one target is blocking (CR 609.7, 615.1)

`CombatRelation` with the target as the subject is there. The filter of a damage source refuses it.

- Sewers of Estark (now it prevents all combat damage by everyone)

## Damage is prevented only if it isn't more than a number (CR 615.1)

I write it as `amount_filter` on the replacement. The engine sees the amount of each source.

- Callous Giant (now it prevents everything)

## A creature without a name can't block (CR 201.2, 708.2a)

I write it as `HasNoName`. Face-down creatures are nearly all of them.

- Pompous Gadabout

## Several colours chosen in a trigger (CR 105.2)

The importer finds "or colors" only in the text of a whole ability, and a trigger doesn't have it there. The engine has the choice. I write it as `Colors`. Shyft has the same fault.

- Prismwake Merrow

## Hybrid mana in a mana cost (CR 107.4e)

I write it as the property `HasHybridMana`.

- Providence of Night

## Spells may only be cast for their mana cost (CR 118.9, 601.3)

I write it as `paying` with `AlternativeOrNoManaCost` on `CantBeCast`. Now nobody can cast anything.

- Htbr, Racetrack Referee

## Each source deals damage to all players and all creatures

`EachSourceDealsDamage` has no such group of recipients. I write it as `EachPlayerAndTheirCreatures`. Now one damage comes from the spell, however many Revelers there are.

- Rip to Pieces

## A card whose name was noted in the draft (CR 905.2)

Without a draft there is no such name, so the search finds nothing. Now it finds any card. I write it as the property `NameNotedInDraft`.

- Smuggler Captain

## No record: a digital card

It conjures a card, and that exists only in the digital game. The lead refuses it in the engine.

- Sanguine Brushstroke
