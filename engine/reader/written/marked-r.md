# The 59 marked cards that the safeguard took out, first reader part R

Read against text, rulings and rules on 189b243b with the compiled forms, and in the engine of `lead/merge4` (065aa2a9). Nothing here was played.

| Verdict | Cards | Where |
| --- | --- | --- |
| Plays right from phase's record | 36 | [checked-R.json](checked-R.json), a reason for each |
| Corrected, and plays | 5 | [marked-r-first.json](marked-r-first.json): Augmenter Pugilist (its back Echoing Equation), Henrika Domnathi (its back Henrika, Infernal Seer), Mila, Crafty Companion, Tundra Kavu, Werewolf Pack Leader |
| Corrected, and waits for a word | 3 | the same file: Captivating Glance, Chandra, Fire of Kaladesh (its back Chandra, Roaring Flame), Paliano Vanguard |
| Has a record of another part already | 6 | see below |
| Phase's record is right, the engine is not | 5 | see below |
| Stays out | 4 | see below |

## What was wrong

| Card | What is wrong today | Rule |
| --- | --- | --- |
| Echoing Equation | The copies stay legendary, so the legend rule takes them. | CR 707.9b |
| Henrika, Infernal Seer | Only creatures with two of the three keywords get the bonus. One is enough, and lifelink counts too. | CR 608.2c |
| Mila, Crafty Companion | Every attack by an opponent triggers it. It has to be an attack on planeswalkers of yours, and once however many are attacked. The mode is `AttackersDeclared`, because `Attacks` triggers for each attacked planeswalker. | CR 508.3a, 603.2c |
| Tundra Kavu | The land always becomes a Plains. The choice is made on resolution. | CR 608.2d, 305.7 |
| Werewolf Pack Leader | The type isn't changed. The type that the text names replaces the others. Part P has the same record in combat-2.json. | CR 205.1a |
| Captivating Glance | Who doesn't win keeps or gets the creature: "that player" is read as the player of the turn. It is the opponent of the clash. | CR 701.30b |
| Chandra, Roaring Flame | The third ability deals 3 damage to each player at once instead of giving emblems. The front face is the accepted record, only the back is new. | CR 114.2 |
| Paliano Vanguard | Every other creature gets the bonus. It has to be the types that were noted, and without a draft that is none. | CR 607.2e, 905.2b |

## Words that are missing

- `ClashedPlayer` as the player who gets something: Captivating Glance. The engine knows the opponent in `do_clash` and could keep it as "that player".
- `DamagedThisWay` with `kind: "Players"` as the `recipient` of `CreateEmblem`: Chandra. The engine has `.DamagedPlayers` already, only `somebody` in `steps.blood` doesn't read it.
- `DraftNote` with `note` and `card`: Paliano Vanguard, Smuggler Captain. Without a draft nothing was noted, so the filter fits nothing.

## Records of other parts

| Card | Records | What it waits for |
| --- | --- | --- |
| Penumbra Umbra | U and T, the same | Part N's copy of a creature that left (`last_host`, on t3/part-n-wip). It is a test card of Mystery Booster 2 that no format allows, so nobody works on it. |
| Aphetto Dredging, Selective Snare | U and W, settled for U's form | Part N's `one_creature_type` on t3/part-n-wip. In `lead/merge4` the targets are still compared two by two (CR 205.3e). |
| Mind Swords | U | All cards are chosen first, unseen, and then exiled together (CR 101.4a). I agree with it. |
| Smuggler Captain | U | `DraftNote`. I agree with it. |
| Inscription of Abundance | V | With the kicker "any number" can be none (CR 107.1c). `MoreIfKicked` keeps the least number at one. Inscription of Insight and Inscription of Ruin have the same gap and play. |

## Phase's record is right, the engine is not

| Card | When it goes wrong | Where | Rule |
| --- | --- | --- | --- |
| Locket of Yesterdays | Always. It counts cards in the graveyard that are named like the Locket, not like the spell. | `which.blood`: `CastingSpell` becomes `SharedWith.Source`, and in `cost_change` (`cast.blood`) the source is the Locket. The count needs the spell in `eye.on` and `SharedWith.On` | CR 601.2f |
| Surge of Salvation | A creature comes under your control later in the turn. It isn't protected from the damage, and a ruling says it is. A creature that another player takes stays protected. | `.Prevent` with `each` (`resolve.blood`), the shortcut "each creature is each that is there now" | CR 611.2c |
| Boonweaver Giant, Runed Crown | You want a card from your hand or graveyard and keep your library as it is. Our search always takes all three zones and shuffles. | `.Search` with `include_hand_and_graveyard` (`resolve.blood`) has no question for the zones, as `or_graveyard` has. The same in Dark Supplicant, Gate to the Afterlife and Mishra, Artificer Prodigy, which play | CR 608.2d, 701.23b |
| Skyseer's Chariot | The chosen name is that of a creature or artifact with a plain mana ability. That ability is free and has to cost two more. | `sources` and `simple_taps` in `mana.blood` never ask `ability_cost_change` | CR 113.6, 605.1a |

Part V fixed all of these in 4661759d. Read again there, all five play right, and their reasons are in [checked-R.json](checked-R.json).

They are numbers 78 to 81 of the fault list on the workbench, and the two words for part K are 82 and 83.

### Other cards that play with the same two shortcuts

| Card | Verdict | Why |
| --- | --- | --- |
| Blinding Fog, Ethersworn Shieldmage, Loyal Unicorn | wrong | A ruling on each says that later creatures count (CR 611.2c) |
| Crystal Fragments (its back Summon: Alexander), Divine Light, Forfend, Pack Leader, Sivvi's Ruse | wrong | The same words, "all damage" for a group (CR 611.2c) |
| Fylgja, Kitsune Palliator, Samite Censer-Bearer, Wojek Apothecary | right | The next 1 damage: a shield for each creature that is there as it resolves (CR 615.7, rulings on two of them) |
| Dark Supplicant, Gate to the Afterlife, Mishra, Artificer Prodigy | wrong | You choose which of the three zones you search, and shuffle only after the library (CR 608.2d, rulings on Dark Supplicant) |

## Stays out

- Digital only: Sanguine Brushstroke, because it conjures a card.
- Not digital, but no format allows them, so they are outside our scope (the lead's decision, also for Penumbra Umbra): Kindly Cognician (Unstable), Clear, Fair Magic and Kevin, Questing Dragon (both from a test event). All three play wrongly from phase's record too: Clear, Fair Magic leaves most of its targets out, Kevin has no devour, and Kindly Cognician makes every spell cheaper.
