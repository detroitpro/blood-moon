# Cards that play wrongly and have no mark

Part R compared the compiled form of every card with its printed text, with programs that count words, and read every hit. 47 cards are wrong and don't carry `confirmed_misparse`. My records for them are in [unmarked-first.json](unmarked-first.json). Part S is the second writer, so none is in `accepted.json` yet. I read the compiled form of each corrected record that plays. No games and no tests.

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

## The wrong player, the wrong object or a lost part

| Card | What the engine does | What the text says | Rule |
| --- | --- | --- | --- |
| Blizzard Brawl | The spell itself gets +1/+0 and indestructible, so no creature does | Your creature | CR 608.2c |
| Breaching Dragonstorm | The enchantment goes to your hand, and the exiled card stays in exile | The exiled card goes to your hand | CR 608.2c |
| Flayer of the Hatebound | It also hears creatures that enter from other graveyards | Only from your graveyard | CR 603.2 |
| Garruk, Apex Predator | The last ability does nothing: its trigger is lent to a player | The target opponent gets an emblem | CR 114.2 |
| Kes, Evolving Telepath | It is sacrificed at the first end step | Only with nine or more time counters | CR 608.2c |
| Komainu Battle Armor | You choose the player as a target | The damaged player | CR 603.2 |
| Nature's Will | You choose the player as a target | The damaged player | CR 603.2 |
| Ob Nixilis Reignited | The same | The target opponent gets an emblem | CR 114.2 |
| Patrician's Scorn | Free after two other white spells | After one | CR 118.9, 601.2b |
| Sycorax Commander | A target player's hand is counted | The hand of the opponent who chooses | CR 701.55a |
| Twist Allegiance | No creature gains haste: the haste is lent to the target player | The creatures that changed control | CR 608.2c |

## Two accepted records that lose a kept line

The entry keeps a line that phase's record has nothing for, and the check doesn't see it. For Federation Resupply the second writer had the right record (`second-29.json`), and the first one was accepted. My entries replace the ones in `accepted.json` once part S agrees.

| Card | What the engine does | What the text says | Rule |
| --- | --- | --- | --- |
| Federation Resupply | It has no "beam me up": phase doesn't have the keyword, so there is nothing to keep | The keyword of this set, from the graveyard | CR 118.9 |
| Fend Off | It has no cycling: phase's record of the cycling ability has no words, so the kept line loses it | Cycling {2} | CR 702.29 |

## One group for the importer

The enchanted or equipped permanent is a target in these 14 cards, although their text says "enchanted creature" or "equipped creature". The record has a filter with `EnchantedBy` or `EquippedBy` and no `target_choice_timing`. If the importer reads such a filter as the host, all of them are right, and no record is needed: Bind the Monster, Disappear, Fall from Favor, Helm of the Host, Hold for Questioning, Mechanized Production, Mesmerizing Dose, Observed Stasis, Quiet Disrepair, Sleep with the Fishes, So Shiny, T-45 Power Armor, Tamiyo's Compleation, Weakstone's Subjugation.

## Causes outside the records

- `engine/reader/control.blood` writes `ParentTarget` for the creatures that gain haste. That is the player here. `TrackedSet` is right. Twist Allegiance is read by it.
- An emblem for a target player as `GenericEffect` with `GrantTrigger` compiles to a loan for objects, and a player is none. The importer should refuse it. `CreateEmblem` with `recipient` works.
- `PhaseOut` with a filter and without a timing is always read as a target, except for "permanents you control".
- `HandSize` of the `ScopedPlayer` inside an option of a villainous choice compiles to `ThatPlayer`, and `face_choice` only sets `Their`. So the record of Sycorax Commander is right, and it still counts the wrong hand. It has to wait for the importer.
- **An emblem drops every permission to play.** `CreateEmblem` in `engine/import/mechanics.blood` reads the statics into `more.play_rules` and never writes `rare.play_rules`. The emblem is empty, and the effect that lasts for a turn too. Part U has fixed it in lead/merge4. Four cards: the last ability of Jaya Ballard, Wrenn and Six, and Wrenn and Realmbreaker, and the trigger of Yidris, Maelstrom Wielder. Their records are right. `import.blood` has the missing line for a normal card. `more.marks`, `more.grave_statics` and the like are dropped in the same way, there and in `tokens.blood`: the importer should refuse what it doesn't pass on.
- `protect_attacking_band` in `engine/import/combat_rules.blood` leaves out "as long as this creature is attacking". Camel is safe from Deserts all the time. The replacement has `only` for it.
- `ParentTarget` in `ChangeZone` after an instruction without a target, that found or exiled a card, compiles to the source itself. The importer should refuse it. `TrackedSet` with `origin` is right (Breaching Dragonstorm).
- In a `GenericEffect` with `affected: SelfRef` and a `target` the importer follows `affected` (Blizzard Brawl, the only one).
- The check of kept lines (`lost_records`) counts a part that replaces an unread record as a stand-in for another lost record. So it doesn't name the cycling of Fend Off. A kept line "Beam me up" has no keyword in phase's record at all, and nothing says so.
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

With the fuller print of the lab (prices, added mana, permissions, ways to cast, divided damage, everything outside the battlefield):

| Search | Hits that I read | Wrong |
| --- | --- | --- |
| Every mana cost of a text against the costs of the form, both ways, with {X} and {0} | about 220 | 2 (Fend Off, Federation Resupply) |
| What a cost asks for besides mana: kind, number and filter | 40, and a list of 354 phrases with their filters | 0 |
| "costs less" and "costs more", "for each" | 54 | 0 |
| Added mana: colors, amount, one color or any combination, what it may be spent on, what it gives | about 190 | 0 |
| Divided damage and counters: amount, evenly, number of targets | about 130 | 0 |
| Permissions: zone, "once", your turn, free, lands, flash, any mana, how long | about 200 | 4 (the empty emblems below) |
| 25 verbs, steps against words, both ways | about 700 | 0 |
| "if", "as long as", "unless", "while" counted against conditions, both ways | about 550 | 1 (Camel, below) |
| Steps that change the source itself, against sentences about it | 75 | 2 (Breaching Dragonstorm, Blizzard Brawl) |
| Triggers: step, whose turn, event, whose objects, who is attacked, from which zone | about 350 | 1 (Flayer of the Hatebound) |
| Properties in filters, creature and land types, colors, "isn't legendary" | about 430 | 0 |
| How long an effect lasts | 67 | 0 |
| Printed simple keywords, both ways | 2 | 0 |
| The order of two instructions in one line, 3683 pairs in 2960 cards | 1 (Gideon, Martial Paragon, where it makes no difference) | 0 |
| Options of `Take`: total mana value, one card of each kind, all that fit, both ways | 33 | 0 |
| Sticker sheets: ticket costs, sizes, keywords | all 48 | 0 |
| The 71 cards that play since part Q and part L without a record of ours, read in short form | 71 | 0 |

A card stands in the row of the search that found it first.

**Not covered.** The order of instructions that a line names twice, two mistakes that cancel each other out in a count, and a word that is in the form but in the wrong place.
