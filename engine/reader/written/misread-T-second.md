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
