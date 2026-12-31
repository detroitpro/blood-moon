# Part S: an audit of the accepted records

I read each card's printed text and rulings against what the importer makes of the record, together with what phase's own record
contributes. The records were written by others. Corrected records are in [audit-s.json](audit-s.json), checked with `lab written` and by
reading what they compile to. Nothing was built or played, so each situation below comes from reading the engine.

## Progress

| Cards | Read | Our record is wrong | Our data has no word for the text | Phase's part stays wrong | The importer or the engine is wrong | Without a finding |
| --- | --- | --- | --- | --- | --- | --- |
| With phase's mark | 109 of 109 | 4 | 0 | 1 | 0 | 104 |
| The others | 897 of 897 | 18 | 3 | 1 | 3 | 872 |

That is all of the 1,006 records that were accepted when I began. The eight that I accepted myself are not in it.

## The cards with phase's mark

For 101 of the 102 faces whose wrong sentence is in `confirmed-misparses.toml`, our record replaces the printed line with that sentence. The other one is
Dennick, Pious Apprentice: phase's record of that sentence is right as data, and the importer reads it as it is printed. Seven cards have the mark in
the card data but no row in the file: Aerial Extortionist, Armor Wars, Goblin Maskmaker, Spellbinding Soprano, TARDIS Bay, Teferi, Temporal
Pilgrim and The Pieces Are Coming Together. I judged those by reading. Aerial Extortionist is the one where the wrong part still plays.

## Findings

Most played first. The number is the card's place among the 1,006 accepted cards.

| Card | Text says | Record does | Situation where it goes wrong | Rule |
| --- | --- | --- | --- | --- |
| 0 Tibalt's Trickery | The exiled cards go to the bottom in any case. | The last step has no `sub_link`, so it only happens if the card was cast. | The controller of the countered spell declines to cast, or no card with a different name is there: all exiled cards stay in exile. | CR 608.2c, ruling of 2021-02-05 |
| 39 Aerial Extortionist | Another player casts from outside their hand. | Phase's third trigger stays, and it hears every player. The mark says `wrong_player`. | You cast your commander from the command zone and draw a card. | CR 109.5 |
| 55 Teferi, Temporal Pilgrim | Three loyalty abilities. | None has `AsSorcery`, and the engine only asks for that field. | You use a loyalty ability in an opponent's turn or during combat. It is the only accepted planeswalker without it. | CR 606.3 |
| 125 Summon: Kujata | Chapter III: discard, then draw two in any case. | The draw follows the reflexive trigger without a `sub_link`, so it needs a discarded card. | You have no card in hand at chapter III: you draw nothing. | CR 608.2c, 101.3 |
| 159 Whirlwind Denial | Spells and abilities of your opponents. | `controller` on `StackSpell`, which the importer drops without a word. | An opponent answers your spell and you answer with this: your own spell is countered too, unless you pay. | CR 109.5 |
| 167 Zariel, Archduke of Avernus | +1: all your creatures. | `GenericEffect` has a `target`, so the ability aims at one creature. | You have two creatures: only one gets the bonus and haste. Without a creature the ability can't be used at all. | CR 115.1, 602.2b |
| 171 Sudden Substitution | A noncreature spell. | `filter` on `StackSpell`, dropped in the same way. | You take a creature spell. | CR 115.1 |
| 196 The Aesir Escape Valhalla | Chapter I: life equal to the exiled card's mana value. | "Its" (`Anaphoric`) is read as the Saga. | You exile a card with mana value 7 and gain 3 life. | CR 608.2c |
| 196 The Aesir Escape Valhalla | Chapter III: both cards return, without a target. | `ChangeZone` with `ExiledBySource` becomes a target. | Nothing was exiled at chapter I: chapter III has no legal target, so the Saga is sacrificed and doesn't return. | CR 115.1, 603.3d |
| 231 Sigurd, Jarl of Ravensthorpe | Boast. | Only `ability_tag`, without the two limits. The engine takes them from `activation_restrictions`. | You use the ability several times a turn, and without having attacked. | CR 702.142a |
| 275 Kassandra, Eagle Bearer | A legendary Equipment. | Anything legendary that is attached. | The creature wears On Serra's Wings or Journey to Eternity: you draw a card. | CR 301.5, 303.4 |
| 340 Master of Predicaments | You may cast the chosen card. | The record is right, in the same form as phase's for The Seventh Doctor. The importer reads `ParentTarget` after `OpponentGuess` as the creature itself (`casting_effect`), for both cards. | The player guesses wrong: there is nothing to cast. | CR 608.2g |
| 403 Argentum Masticore | Sacrificed unless you discard. | The sacrifice is the last step of the reflexive ability instead of the upkeep ability. | You don't discard: it stays. You discard and the target is indestructible: it is sacrificed. | CR 603.12, 608.2c |
| 421 Radiant Performer | Any spell or ability. | `Card` in the filter means "not a token", and for the engine an ability or a copy of a spell on the stack is one. | You choose an activated ability, for example: it is never a legal target. | CR 115.1, 113.7a |
| 461 Shaile, Dean of Radiance | Creatures that entered under your control. | Creatures you control that entered this turn. Our data has no word for the difference, so there is no corrected record. | You take a creature that entered this turn under an opponent's control: it gets a counter. The other way round, one you gave away doesn't. | Ruling of 2021-04-16 |
| 518 Rowan Kenrith | +2: during the target player's next turn. | The creatures must attack from now until the end of that player's next turn. No corrected record: our data has no start for the effect. | You target yourself before combat: your creatures must attack in this turn too. | CR 611.2a |
| 519 Suspend Aggression | Each of the two exiled cards can be played. | The record is right, and phase's is the same. The importer doesn't read `instruction_join` for `ExileTop`, so only the second card counts. The corrected record exiles in the other order, which works today. | You exile an opponent's permanent: its owner can't play it. | CR 608.2c |
| 559 Mana Short | The player loses all unspent mana. | `ParentTarget` after the lands are tapped means the lands, and lands are no player. | Every time: the mana stays in the pool. | CR 608.2c |
| 563 Cabal Therapy, 687 Cabal Therapist | The player reveals their hand. | `RevealHand` without `reveal`: only the caster looks at it. | A game with three players: the third one doesn't see the hand. | CR 701.20a |
| 572 Beastie Beatdown | The damage doesn't depend on delirium. | The damage has the condition of the counters, for the same reason as Tibalt's Trickery. | Fewer than four card types in the graveyard: no damage at all. | CR 608.2c |
| 577 Precipitous Drop | -5/-5 instead of -2/-2. | -2/-2 always, and -5/-5 as well. | You have completed a dungeon: a 7/7 dies. | CR 613.4c |
| 603 Infernal Kirin | The same. | The same. The card can't be played yet for another reason. | The same. | CR 701.20a |
| 610 Angrath, Minotaur Pirate | +2: 1 damage to the player and each creature. | Two steps, so two times damage is dealt. | You control The Red Terror: it gets two counters instead of one. | CR 608.2c, 120.3 |
| 612 Deepway Navigator | You attacked with three or more Merfolk. | The record is right. The engine counts attacks (`Happened`), not creatures. | Two combat phases with the same two Merfolk: the bonus applies. | CR 508.1 |
| 633 Combine Guildmage | From one creature onto another target creature. | Phase's second ability stays: `Another` means another than the Guildmage, not than the first target. Phase's Simic Guildmage has it too. | You can't move a counter onto the Guildmage, and you can choose the same creature twice. | CR 115.3 |
| 665 Distended Mindbender | The player reveals their hand. | As Cabal Therapy. | The same. | CR 701.20a |
| 738 Volition Reins | Untap the enchanted permanent, without a target. | A target. | The Aura was put onto the battlefield without being cast, and the permanent has shroud: it stays tapped. | CR 115.1 |
| 745 Shape Anew | The other cards are shuffled into the library. | They go to the bottom in a random order, and nobody shuffles. | The player knows the order of the library from before: it stays. Psychogenic Probe doesn't trigger. | CR 701.24a |
| 839 Linessa, Zephyr Mage | Grandeur: the target player chooses what goes back. | The player who activates chooses. | You take the opponent's best creature, artifact, enchantment and land. | CR 608.2d, ruling |
| 921 Flowering Lumberknot | Paired with a creature with soulbond. | Paired. No corrected record: the importer has no soulbond in a filter. | The partner loses its abilities: it can still attack. | CR 702.95, ruling |

## What the importer should refuse

- `StackSpell` with another field. It is the only filter in `require` that doesn't check its fields (`which.blood`). Phase's data never has one.
- `ParentTarget` in `CastFromZone` when a card was chosen and `OpponentGuess` stands between.
- `instruction_join` in front of `ExileTop`, if it can't join the two.
- `LoseUnspentMana` for something that is no player, and in general a `who` that can only be an object: it does nothing, without a word.
- `ObjectManaValue` with `Anaphoric` right after a card was chosen and exiled: it means that card, not the permanent.

I compared every field name in the accepted records with those in phase's data. Apart from these two uses of `StackSpell` the importer reads all of them or refuses the card (Do or Die).

## The six records that differ from our grammar

Dovin, Hand of Control; Gideon of the Trials; Invoke Despair; Kiora, the Crashing Wave; Soratami Cloud Chariot; Splinter, Aging Champion. In
all six the grammar's reading is the one that plays, and it is right. Our record says the same in other words, except for Gideon of the Trials,
where it can be read as all permanents instead of the target.

## Kinds of mistakes

| Kind | Cards |
| --- | --- |
| A field is missing or in the wrong place, and the importer says nothing | 11: Teferi, Cabal Therapy, Cabal Therapist, Infernal Kirin, Distended Mindbender, Whirlwind Denial, Sudden Substitution, Sigurd, Linessa, Precipitous Drop, Kassandra |
| "It", "that player" or "another" means something else | 6: The Aesir Escape Valhalla, Mana Short, Combine Guildmage, Master of Predicaments, Aerial Extortionist, Radiant Performer |
| A step has a condition that isn't its own, or belongs to another ability | 4: Tibalt's Trickery, Beastie Beatdown, Summon: Kujata, Argentum Masticore |
| A target that the text doesn't have | 3: Zariel, Volition Reins, The Aesir Escape Valhalla |
| Two events instead of one, or only one of two cards | 2: Angrath, Suspend Aggression |
| Another action than the text says | 1: Shape Anew |
| The engine counts the wrong thing | 1: Deepway Navigator |
| Our data has no word for it | 3: Rowan Kenrith, Shaile, Flowering Lumberknot |
