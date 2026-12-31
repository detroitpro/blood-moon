# Part S: an audit of the accepted records

I read each card's printed text and rulings against what the importer makes of the record, together with what phase's own record
contributes. The records were written by others. Corrected records are in [audit-s.json](audit-s.json), checked with `lab written` and by
reading what they compile to. Nothing was built or played, so each situation below comes from reading the engine.

## Progress

| Cards | Read | With a mistake in our record | With a mistake that phase's part keeps | Only the engine |
| --- | --- | --- | --- | --- |
| With phase's mark | 109 of 109 | 4 | 1 | 0 |
| The others, most played first | 458 of 897 | 10 | 0 | 2 |

"Only the engine" also counts a fault of the importer. Two more of the others, Beastie Beatdown and Distended Mindbender, were found by a search
before their turn.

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
| 563 Cabal Therapy, 687 Cabal Therapist | The player reveals their hand. | `RevealHand` without `reveal`: only the caster looks at it. | A game with three players: the third one doesn't see the hand. | CR 701.20a |
| 572 Beastie Beatdown | The damage doesn't depend on delirium. | The damage has the condition of the counters, for the same reason as Tibalt's Trickery. | Fewer than four card types in the graveyard: no damage at all. | CR 608.2c |
| 665 Distended Mindbender | The player reveals their hand. | As Cabal Therapy. | The same. | CR 701.20a |
| 603 Infernal Kirin | The same. | The same. The card can't be played yet for another reason. | The same. | CR 701.20a |

## What the importer should refuse

- `StackSpell` with another field. It is the only filter in `require` that doesn't check its fields (`which.blood`). Phase's data never has one.
- `ParentTarget` in `CastFromZone` when a card was chosen and `OpponentGuess` stands between.
- `ObjectManaValue` with `Anaphoric` right after a card was chosen and exiled: it means that card, not the permanent.

I compared every field name in the accepted records with those in phase's data. Apart from these two uses of `StackSpell` the importer reads all of them or refuses the card (Do or Die).
