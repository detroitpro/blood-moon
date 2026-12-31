# The 44 marked cards of part R, read again by part W

My verdicts, written before I opened `checked-R.json`, `marked-r-first.json` and `marked-r.md`. I read each card's text, its rulings and its compiled form, with today's importer and the accepted records in place. The names came from the keys of the two files in their order, so I could guess for the last eight that part R has a record. I judged them from the text all the same.

```text
RIGHT (36): Angel of Salvation, Arachnus Spinner, Bandit's Talent, Bloodcrazed Hoplite, Bumper Cars, Cloudform, Deadly Vanity, Dinosaurs on a Spaceship, Disciples of the Inferno, Dissonant Wave, Embolden, Godo's Irregulars, Goldbug Scrappy Scout, Green Slime, Hivis, Lesser Werewolf, Lightform, Lorcan, Mourner's Shield, Overlord of the Hauntwoods, Petrified Hamlet, Phyrexian Revoker, Protean Hydra, Rageform, Remedy, Roar of Resistance, Sailors' Bane, Saving Grace, Serra's Hymn, Steadfast Armasaur, Tangle, Tecutlan, Ringhart Crest, Valor's Reach Tag Team, Voidstone Gargoyle, Warbriar Blessing
WRONG (8): Augmenter Pugilist (back keeps legendary), Henrika (back: and instead of or, no lifelink), Mila (hears attacks on anything), Tundra Kavu (Plains only), Chandra (emblem missing, 3 damage to everybody at once), Captivating Glance (that player = you), Werewolf Pack Leader (stays Human), Paliano Vanguard (pumps everybody)
```

## Compared with part R

**We agree on all 44.** The same 36 play right and the same 8 are wrong, for the same reasons. The reasons in `checked.json` are part R's. I read each of them against the compiled form, and looked up every rule number.

| Card | Settled | Why |
| --- | --- | --- |
| Augmenter Pugilist, Henrika Domnathi, Tundra Kavu, Werewolf Pack Leader | part R's record | Compiles to the same rules as mine. |
| Mila, Crafty Companion | part R's record, mine is wrong | My form triggers once for each planeswalker that is attacked. A ruling says once, however many are attacked (CR 603.2c). |
| Captivating Glance, Chandra, Fire of Kaladesh | part R's record | The same rule with the same missing words (`ClashedPlayer`, `DamagedThisWay` as who gets an emblem). Both stay refused until the importer knows them. |
| Paliano Vanguard | part R's record | I used the chosen creature type, which the importer refuses in a static ability. `DraftNote` says what is meant. It stays refused. |

Seven of the 36 are back faces or the second half of an adventure, and most of those play right only because the card has an accepted record: Deadly Vanity, Disciples of the Inferno, Dissonant Wave, Goldbug, Scrappy Scout, The Ringhart Crest, Valor's Reach Tag Team. From phase's record alone, Deadly Vanity, Disciples, Goldbug, The Ringhart Crest and Valor's Reach Tag Team would be wrong. The reasons only hold as long as those records stay.

### Part Q's 57 cards of `round-next` (233cb66a), read by part X

How: from the printed texts I wrote down what I expect before I saw the records, then read the compiled forms and the engine's rules behind each new word. For Sakashima the Impostor and The Aetherspark there was no expectation, only the text. No full second record was written, so this is one reading of the forms and not two records that agree.

- 55 are right as they are.
- **Temporal Extortion** was wrong in that lab: every player is asked, in turn order. Repaired by part Q with a test. I read the repair, not its new form.
- **Voltaic Visionary**: the version of part Q turned the card back when a second exiled card is played in the same turn. The back face doesn't have the ability (CR 712.8e). Part U's rule stays instead.
- **Eunuchs' Intrigues** and **Goblin War Cry**: "can't block" changes no characteristics, so it is also for creatures that come later (CR 611.2c). Both of us had it that way, each on their own.
- **Aid from the Cowl**: a permanent card that isn't put onto the battlefield can go to the bottom too (official ruling).
- A card that gets jump-start, embalm or unearth, leaves the graveyard and comes back in the same turn keeps it. That is wrong by CR 400.7, rare, and marked in the code.
