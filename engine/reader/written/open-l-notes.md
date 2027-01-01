# Part L: where its last cards stand (2026-12-31, 19:15)

Everything of part L is on the branch `t3/part-l-more`. It contains `t3/part-l-next`, `t3/part-l-open` and `lead/merge7` at 220c1243. Save format 190.

## Settled, read by part R

60 records of the next round and eleven of the last evening. They are in `accepted.json`, and the decisions are in `second.md`.

## Written, not read by anybody: `open-l-tonight.json`, 44 records

Nothing of the engine code behind them was ever compiled. Only the syntax and the names were looked at with `blood map`.

- Glyph of Delusion compiles in the lab of 981a4c3c, without a new rule, and was cast once.
- Ashiok compiles there too. It was cast before I repaired its +1, which took the exiled card to the hand.
- Necromancy compiled and was cast before its last change, which lets the controller of the creature sacrifice it.
- The Tale of Tamiyo is right only when the copy can cost what the card costs (`SelfManaCost`), and that lab didn't have it. It may also need a `gone` for the replacement in the card file.
- Aegar needs "a choice between places" from part P.
- Mistbind Clique uses the new word `declined`. Look at the sacrifice: it has to stay out of the second ability.

Six more cards should play from the card file itself with the new words, and have no record: Call for Aid, Suppressor Skyguard, Grishnákh, The Serpent Society, Sky Hussar, Nils. Somebody has to read those too.

## Simplifications that a reader has to agree to

- Necromancy: once it is an Aura it can enchant any creature, not only the one it brought back.
- Glyph of Delusion: what the creature gains ends when the last glyph counter is gone, and it doesn't come back with a new one.
- Arboria: a permanent counts for the player who controls it as it enters, not for one who puts it there for somebody else.

## Not finished: `open-l.json`, 22 records

Their records are in words that the importer doesn't know.

| Cards | What is missing |
| --- | --- |
| Duplicant | size and types of the last card exiled with it |
| Grip of Chaos | a trigger for everything that is put onto the stack, and a new target by chance |
| Guile | something else in the place of countering a spell |
| Leori | a planeswalker type as a choice, and copies of those abilities |
| Lucy MacLean | a target player other than somebody, and who created the token |
| Lwaxana Troi | triggers of one creature that happen twice while the source is tapped |
| Martyrdom | an ability that only the player who gave it can use |
| Mavinda | a leave to cast that costs more unless the spell aims at your creature |
| Sokrates | a given replacement of combat damage with cards for both players |
| Sunken Palace | mana that copies what it pays for, abilities too |
| Draugr Necromancer | snow mana as any color for cards in exile |
| Scion of Halaster | a replaced first draw, given to commanders |
| Falkenrath Gorger | madness for cards outside the battlefield |
| The Brothers' War | attacks that two players have to make on each other |
| Long List of the Ents | a creature type that wasn't noted before |
| Nihiloor | one reflexive ability for each creature that was tapped |
| Unpredictable Cyclone | a draw that comes from cycling |
| Concerted Effort, Goblin Assassin, Cruel Entertainment, C.A.M.P., Sasaya | as in `second.md` and the older lists. Part U has a draft of Sasaya |

Not started: Barbarian Guides (snow landwalk for the chosen type, and there is one free bit for landwalks), Piracy (mana from lands of others). Part K has North Star, part Q Urianger Augurelt, part U Urza and Selenia.
