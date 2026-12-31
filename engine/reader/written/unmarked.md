# Cards that play wrongly and have no mark

Part R compared the compiled form of every card with its printed text, with programs that count words, and read every hit. 42 cards are wrong and don't carry `confirmed_misparse`. My records for them are in [unmarked-first.json](unmarked-first.json). Part S is the second writer, so none is in `accepted.json` yet. I read the compiled form of each corrected record that plays. No games and no tests.

In most of them phase's record names an object without `target_choice_timing: "Resolution"`, and the importer makes a target of it.

## A target that isn't in the text

It goes wrong with ward, shroud, hexproof and protection, with abilities that hear a target, and when there is nothing to choose: then the whole ability leaves the stack.

| Card | What the engine does | What the text says | Rule |
| --- | --- | --- | --- |
| Calix, Guided by Fate | The enchantment to copy is a target | It is chosen on resolution | CR 115.10, 608.2d |
| Chandra, Legacy of Fire | The permanents that lose a loyalty counter are targets | They are chosen on resolution | CR 115.10, 608.2d |
| Cinderheart Giant | The random creature is a target | It is chosen at random on resolution | CR 115.10 |
| Deepfathom Echo | The creature to copy is a target, chosen before it explores | It is chosen on resolution, after it explored | CR 115.10, 608.2d |
| Garnet, Princess of Alexandria | The Sagas are targets | They are chosen on resolution | CR 115.10, 608.2d |
| Lazav, Wearer of Faces | The exiled card is a target | It is chosen on resolution | CR 115.10, 608.2d |
| Mardu Siegebreaker | The exiled card is a target, so without one the ability leaves the stack | It speaks of the exiled card | CR 115.10, 607.2a |
| Mari, the Killing Quill | Any player is a target, and a card of that player | The damaged player, and a card chosen on resolution | CR 115.10, 608.2d |
| Nahiri's Resolve | The permanents are targets | They are chosen on resolution | CR 115.10, 608.2d |
| Nulltread Gargantuan | The creature is a target | It is chosen on resolution, and can be this creature | CR 115.10, 608.2d |
| Phenomenon Investigators | The permanent is a target | It is chosen on resolution | CR 115.10, 608.2d |
| Rambling Possum | The creatures that saddled it are targets | They are chosen on resolution | CR 115.10, 608.2d |
| Saheeli, Filigree Master | The artifact to tap is a target, so without one the scry can be lost | It is chosen on resolution, after the scry | CR 115.10, 608.2d |
| Teferi, Hero of Dominaria | The two lands are targets of the delayed trigger | They are chosen on resolution | CR 115.10, 608.2d |
| Temporal Firestorm | The permanents that phase out are targets | They are chosen on resolution | CR 115.10, 608.2d |
| White Plume Adventurer | The creature to untap is a target | It is chosen on resolution | CR 115.10, 608.2d |
| Zaffai, Thunder Conductor | The random opponent is a target of every trigger, also for a small spell | An opponent is chosen at random on resolution, only for mana value 10 or more | CR 115.10 |

## One target instead of all

These go wrong in every game.

| Card | What the engine does | What the text says | Rule |
| --- | --- | --- | --- |
| Alandra, Sky Dreamer | One target Drake gets the bonus | Every Drake you control | CR 115.10, 611.2c |
| Faerie Tauntings | One target player loses life | Each opponent | CR 115.10 |
| Haunted One | One target creature gets the bonus, and keeps undying for good | Every creature you control that shares a type with it, until end of turn | CR 115.10, 611.2c |
| Mannichi, the Fevered Dream | One target creature is switched | Each creature | CR 115.10, 613.4d |
| Predatory Rampage | One target creature has to block | Each creature your opponents control | CR 115.10, 509.1c |
| Reverse the Polarity | The second mode switches one target creature | Each creature | CR 115.10, 613.4d |
| Spike Cannibal | The counters of one target creature move | The ones of all creatures | CR 115.10, 122.5 |
| Taniwha | One target land phases out | All lands you control | CR 115.10, 702.26b |
| You've Been Caught Stealing | The first mode makes one target creature block | Each creature | CR 115.10, 509.1c |

## A target that got lost

| Card | What the engine does | What the text says | Rule |
| --- | --- | --- | --- |
| Assimilation Assessor | No target, and the graveyards of all opponents | One target opponent | CR 115.1 |
| Cloudspire Skycycle | Exactly one target | One or two | CR 115.1, 601.2d |
| Cybernetica Datasmith | Only one target, and nobody gets the Robot | A second target player gets it | CR 115.1 |
| Elspeth's Nightmare | The same in chapter III | One target opponent | CR 115.1 |
| Huntmaster of the Fells | The back face needs a target creature, of any player | Up to one, of that opponent or of the controller of that planeswalker | CR 115.1 |
| Iron Fist, Hero for Hire | Exactly one target gets all the damage | Up to five | CR 115.1, 601.2d |
| Release to Memory | The same, and more Spirits | One target opponent | CR 115.1 |
| Yavimaya Dryad | The Forest enters under your control, without a target | Under the control of a target player | CR 115.1, 110.2a |

## The wrong player or a lost part

| Card | What the engine does | What the text says | Rule |
| --- | --- | --- | --- |
| Garruk, Apex Predator | The last ability does nothing: its trigger is lent to a player | The target opponent gets an emblem | CR 114.2 |
| Kes, Evolving Telepath | It is sacrificed at the first end step | Only with nine or more time counters | CR 608.2c |
| Komainu Battle Armor | You choose the player as a target | The damaged player | CR 603.2 |
| Nature's Will | You choose the player as a target | The damaged player | CR 603.2 |
| Ob Nixilis Reignited | The same | The target opponent gets an emblem | CR 114.2 |
| Patrician's Scorn | Free after two other white spells | After one | CR 118.9, 601.2b |
| Sycorax Commander | A target player's hand is counted | The hand of the opponent who chooses | CR 701.55a |
| Twist Allegiance | No creature gains haste: the haste is lent to the target player | The creatures that changed control | CR 608.2c |

## One group for the importer

The enchanted or equipped permanent is a target in these 14 cards, although their text says "enchanted creature" or "equipped creature". The record has a filter with `EnchantedBy` or `EquippedBy` and no `target_choice_timing`. If the importer reads such a filter as the host, all of them are right, and no record is needed: Bind the Monster, Disappear, Fall from Favor, Helm of the Host, Hold for Questioning, Mechanized Production, Mesmerizing Dose, Observed Stasis, Quiet Disrepair, Sleep with the Fishes, So Shiny, T-45 Power Armor, Tamiyo's Compleation, Weakstone's Subjugation.

## Causes outside the records

- `engine/reader/control.blood` writes `ParentTarget` for the creatures that gain haste. That is the player here. `TrackedSet` is right. Twist Allegiance is read by it.
- An emblem for a target player as `GenericEffect` with `GrantTrigger` compiles to a loan for objects, and a player is none. The importer should refuse it. `CreateEmblem` with `recipient` works.
- `PhaseOut` with a filter and without a timing is always read as a target, except for "permanents you control".
- `HandSize` of the `ScopedPlayer` inside an option of a villainous choice compiles to `ThatPlayer`, and `face_choice` only sets `Their`. So the record of Sycorax Commander is right, and it still counts the wrong hand. It has to wait for the importer.
- `optional` on the `execute` together with `player_scope` asks each of those players. For "you may have each opponent" the `optional` belongs to the trigger only.

## What the searches covered

One entry for each card that is legal and plays, without the ones that carry the mark.

| Search | Hits that I read | Wrong |
| --- | --- | --- |
| "target" in the text, and no target in the form | 5 | 3 |
| No "target" in the text or the reminder text, and a target in the form | 25 | 21 |
| The number of targets, both ways, also for cards with a keyword that targets | about 150 | 10, and the group above |
| "up to", "any number of", number words next to "target" | 40 | 3 |
| "another target", both ways | 30 | 0 |
| "you may", both ways | 37 | 0 |
| "another", "other", "nontoken" | 61 | 1 (Patrician's Scorn) |
| Numbers that are nowhere in the form | 187 | 1 (Kes) |
| "each" and "all" | about 220 | 1 (Twist Allegiance) |
| A target that doesn't exist, or an effect on the wrong kind of target | 83 | 2 (the two emblems) |
| "if" in the text, and no condition in the form | 119 | 0 |

A card stands in the row of the search that found it first.

**Not covered.** The form doesn't print prices, what mana is added, the share of divided damage and conditions of permissions, so mistakes there stay hidden. A card with two mistakes that cancel each other out in a count isn't found either.
