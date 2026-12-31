# Second reading of part W, from place 101 of its list on

Part W is `misread-W-first.json` on t3/part-w (commit 19748779). I took only the names, wrote 109 records from the text, the rulings and phase's record, and committed them (85cf6915) before I opened part W's file. `misread-S-second.json` now holds the settled record of each card. My first versions are in that commit.

Henrika Domnathi and Augmenter Pugilist are not here. Their other face is among the first 100 places.

| | Cards |
| --- | --- |
| The same rule in both records | 92 |
| Decided for mine | 9 |
| Decided for part W's | 5 |
| Put together from both | 3 |

All 109 records are complete. The importer accepts 70. The other 39 wait for a word.

## Decided for mine

| Card | Rule | Why |
| --- | --- | --- |
| Saw | CR 608.2k | "That creature" is the one that attacked. Part W compares with the creature that wears the Equipment now, and the Equipment can move in response. |
| Futurist Operative | CR 205.3d | The sentence gives two creature types and no card type. Part W also adds "Creature", which would turn it back into a creature when something else has made it only an enchantment. |
| Soul Ransom | CR 701.21a | The ability belongs to an opponent, who can't sacrifice an Aura that they don't control. The record has to name the player who sacrifices (`chooser: SourceController`). |
| Inspire Awe | CR 609.7b | The same meaning. My form ("not an enchantment and not enchanted") plays today, `Not` around the source is refused. |
| Killer Instinct | CR 608.2c, ruling | In part W's record haste and the sacrifice are set up also when the card is no creature card. The end step then has a trigger that shouldn't exist. |
| Splintering Wind | CR 603.7 | The same meaning. `WhenNextEvent` with `lifetime: Persistent` plays today, `WhenLeavesPlayFiltered` is refused. |
| Feral Contest | CR 601.2c, ruling | The second target must be another creature than the first. `Another` on a sorcery excludes only the sorcery itself, so both targets could be the same creature. |
| Lazotep Archway | CR 207.2, ruling | The ruling says that the token is a creature land. The reminder text says that it loses its other card types, but reminder text isn't a rule. |
| Tarelily, Lovestruck Archer | CR 702.95 | The same meaning, with words that the importer already has. |

## Decided for part W's

| Card | Rule | Why |
| --- | --- | --- |
| Vesuvan Doppelganger | CR 707.9c | It keeps its own color, whatever that is. I had written "blue", which is wrong for a token copy of it that is another color. |
| Iridescent Drake | CR 303.4i | The Aura enters attached and stays in the graveyard if it can't. I had the attaching as a second step. |
| Warbringer | CR 118.9, 702.109a | Dash is an alternative cost of a spell and not an activated ability. |
| Hedron Alignment | CR 608.2c | The same meaning, and it plays today: reveal and look at the four places, or do nothing. |
| Reflection Net | CR 115.1 | Only the creature is a target. The exiled card is chosen on resolution. My record left that open. |

## Put together from both

- **Invasion of Regatha**: the back from part W, two replacements that can never both see the same damage. The front from me: phase's record leaves out "or opponent" and the whole second half with 1 damage. Part W kept the front as it was, and nothing marks it.
- **Barroom Brawl**: both of us give the choice to the player on the left. The copy also needs `copier`, or it isn't said who controls it (CR 707.10). Part W's word for that player.
- **Crow Scarer**: we read the last line alike: Cowards can't attack at all, and they can't block creatures you control. The block uses `BlockRestriction`, a word that phase already has (Bower Passage has the same sentence). Birds and Cowards without "Creature", as part W has it.

In 92 cards only names or forms differed. There I took part W's words where `misread-W-needs.md` already explains them. Powerleech and Haunting Wind also got `InZone: Battlefield` for the source, because "an artifact's ability" is one of a permanent (CR 109.2). Cycling an artifact card doesn't count.

## For the importer

- **Waste Management**: the condition "not kicked" on the first instruction doesn't reach its targets. When the spell is kicked, the player is asked for cards that nothing happens to (CR 601.2c). The result is right.
- **Stangg**: `WhenNextEvent` about the source, with an effect on the token made just before, is refused ("a delayed event about tokens it did not create"). `WhenLeavesPlayFiltered`, phase's own word, is refused too. Mechtitan Core waits for the same.
- **Serpentine Spike**: `PriorDamageRecipients` only looks at the last damage step. Both records put the exile after each of the three steps, which gives the same result, because nobody dies in between (CR 704.3).
- **Spore Cloud** is number 1 of the engine faults.
