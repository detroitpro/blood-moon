# Part T as second writer: part U's first cards

Part U has corrected 60 cards. I took the names from commit 73bcecdc (59 cards) and wrote [my records](misread-T-second.json) from the text before I opened U's. Intimidation Bolt came later, so I only checked U's record of it.

Four of mine are **not fully independent**, because I had seen some lines of U's list of missing mechanisms: Abstruse Archaic, Emerald Dragon, Holy Avenger, Nomad Mythmaker. The lead gives them a third look.

`lab written` on both files: 23 the same, 12 with different compiled rules, 24 that can't be compared because at least one of the two is refused, and Intimidation Bolt, which only U has.

## The same compiled rules (23)

Bladegriff Prototype, Brenard, Ginger Sculptor, Curse of Silence, Doors of Durin, Dragon Turtle, Fall of the Thran, Flesh Reaver, Flourishing Bloom-Kin, Gideon Blackblade, Guardian Naga, Immovable Rod, Jerren, Corrupted Bishop, Katara's Reversal, March of the Canonized, Master of Cruelties, Mental Modulation, Nashi, Searcher in the Dark, Planar Chaos, Raffine's Guidance, Reptilian Recruiter, Wild Mongrel, Witch-king, Bringer of Ruin, Yennett, Cryptic Sovereign. Nothing to decide.

## Different, and the difference matters

| Card | Who is right | Rule | Reason |
|---|---|---|---|
| Mindlink Mech | U | 702.122a | Only the first crewing of the turn counts. Mine says once each turn, which also triggers on a second crewing when the first one came before the Vehicle had the ability. |
| Grave Betrayal | U | 611.2e | "Is" a color and a type: that applies as the creature enters. Mine puts it on afterwards, so abilities that look for a Zombie entering miss it. U's is refused for now, which is right. |
| Intimidation Bolt | U | 611.2c | The spell isn't a creature, so "another than the source" includes the target. It also has to cover creatures that enter later. U's is refused for now. |
| Demonic Covenant | T | 614.1, 701.17a | U compares each type with "exactly one card has it". That is right for two milled cards. When an opponent's effect doubles the mill, four cards are milled and two of them can match while a third type is there once. Mine is a new word and is refused. |
| Dragonhawk, Fate's Tempest | T | 603.7c, 608.2h | Only the cards that are still in exile count. Mine says so in the record, U's counts all of them and leaves it to the reader. Both are refused. |
| Recall | T | 608.2f, ruling of 2009-10-01 | All cards are chosen first and then return at the same time. U's returns them one after the other, so an ability about one or more cards leaving a graveyard triggers too often. Mine is refused. |
| Yuna's Decision | T | 608.2f | One instruction for both cards, so they enter at the same time. U's puts the creature in first and then asks about the land. Mine is refused. |
| Snort | T | 102.3 | An opponent who did it, not everyone but the caster. U's deals 0 to the caster to get around an importer fault, and a teammate would still get 5. Mine is refused. When the importer reads the relation `Opponent` in this place, U's record is right too. |
| Holy Avenger | T | 608.2h | The Aura goes to the creature that dealt the damage, also when the Equipment has moved since. U's says the creature that is equipped now. Both are refused. Not independent. |

## Different forms, the same play

| Card | Take | Reason |
|---|---|---|
| Admiral's Order | U | Mine counts the attackers, U's asks the raid question directly. The same answer. |
| Dragonlord Kolaghan | either | The same question asked from the spell or from the graveyard, both once and as it triggers (CR 603.2). A spell without a name matches nothing in both. |
| Geralf, the Fleshwright | T | "During your turn" is asked only as it triggers, because it isn't an "if" right after the event (CR 603.4). It can't change before the resolution, so U's plays the same. |
| Halvar, God of Battle | either | "Attached to a creature you control" once for both or once for each. |
| Hunting Wilds | either | The kicker is asked again or carried on. |
| Invoke Justice | either | The controller is asked on each half or on the whole. |
| Lucky Clover | either | The subtype is asked on each half or on the whole. |
| Reset | either | The allowed steps are listed, or the two forbidden ones. |
| Skullsnatcher | either | Whose graveyard, as a side or as an owner. |
| Sword of Hours | either | Both read the die that was just rolled, and the damage from the event. |
| Sword of the Paruns | U | U's asks about the equipped creature directly. Mine counts it. |
| Catalyst Stone | U | Phase has `CastWithVariant` already. |
| Curse of Inertia | either | Tap, untap or nothing, the target and the choice belong to the attacking player. |
| Dina's Guidance | either | The same choice after the search. |
| Mana Web | T | `CouldProduceMana` with `types_of`. Break the Ice needs the same word with a fixed type, so one word serves both. |
| Medomai the Ageless | either | The same condition. |
| Ormos, Archive Keeper | U | `distinct_property` is in three accepted records already. |
| Protean Raider | U | Phase writes raid on a replacement as `YouAttackedThisTurn`. |
| Reed Richards, Smartest Man | U | `frequency` is phase's word. |
| Unwanted Remake | either | The same word. |
| Venture Forth | either | U's names the last exiled card, mine gives the search two destinations. |
| Wulfgar of Icewind Dale | U | `ControlledCreature` with an event is phase's word. |
| Zuko, Conflicted | T | The card that returns is named as the source. In U's it is the parent target, right after a player was chosen. |
| Abstruse Archaic, Cryptic Gateway, Emerald Dragon, Nomad Mythmaker, Tombstone Stairwell | either | The same record word for word. Archaic, Dragon and Mythmaker aren't independent. |

# Part T as second writer: the end of part U's list

35 cards, from Repel Intruders to Zzzyxas's Abyss. Part W writes the 66 before them. I wrote my records from the text and committed them before I opened U's (commit b46a9fae). All 35 are independent.

`lab written` on both files: 12 the same, 6 with different compiled rules, 17 that can't be compared because at least one is refused. Mine: 18 accepted. U's: 20 accepted.

## The same compiled rules (12)

Circle of Protection: Shadow, Extortion, Isamaru and Yoshimaru, Jovial Evil, Krazy Kow, Life Cloud, Lim-Dûl's Paladin, Penumbra Umbra, Repel Intruders, Stasis Cocoon, The Bird Champion, The Magic Bandit. Nothing to decide.

## Different, and the difference matters

| Card | Who is right | Rule | Reason |
|---|---|---|---|
| Callous Giant | T | 615.1 | U's record doesn't say who is protected. A prevention without `valid_card` is for every player and permanent (`changes.blood`), so small damage would stop everywhere once the amount is read. Phase's own record has the same mistake. U's `amount_filter` is the better name: take it, together with my `valid_card`. |
| Reign of Terror | U | 700.4 | "Died" means put into a graveyard. U counts only those, mine counts exiled ones too. |
| Cosmic Horror | U | 701.8b, 701.8c | `ZoneChangedThisWay` is enough: a regenerated creature doesn't move, and one that is exiled instead was still destroyed. Mine asks for a new word that isn't needed. |
| Can't Quite Recall | T | 100.2 | In a game both are the same. U's is accepted, and then nothing keeps the card out of a starting deck, which its first line does. Mine is refused with the keyword `Forbidden`. |

## Different forms, the same play

| Card | Take | Reason |
|---|---|---|
| Crown of Suspicion | T | One instruction for all creatures. U's gives the bonus in two steps, and no player can act in between. |
| Possessed Barbarian, Possessed Centaur, Wayward Angel | either | The same changes in another order. |
| Radiant Kavu | either | The two colors are asked in one filter or in two. |
| Sewers of Estark | T | The second prevention asks again whether the target blocks. U's inherits the question. |
| Prismwake Merrow | U | `Colors`. It has to mean at least one color. |
| Park Re-Entry | T | `ArtShows` with a word, because Rat in the Hat and Assembled Ensemble need it too. |
| Oddly Uneven | U | `NameWordCount` with a `parity`. The Karfell Rocker uses the same word with a `comparator`. |
| Hammerfest Boomtacular, Htbr, Racetrack Referee, City of Ass, Providence of Night, Rip to Pieces, Soldevi Machinist, Soul Scourge | U | The same meaning under another name. |
| Pompous Gadabout, Stika, Playtestress, Zzzyxas's Abyss | either | The same word. |
