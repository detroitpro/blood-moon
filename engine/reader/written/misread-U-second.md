# Part U as second writer

## Part V's first 58 corrected cards

I took the names from commit 02155d7c and wrote 55 records before opening V's. They are in the first commit of
[misread-U-second.json](misread-U-second.json) (1760cb11). The file now holds the records that both of us can stand behind.

25 pairs compiled to the same rules. Seven more are word for word the same and wait for the same mechanism: Arcane Lighthouse,
Endless Detour, Into the Pit, Neoform, Night Soil, Sorceress's Schemes and Vision Quest.

| Card | Who was right | Why |
| --- | --- | --- |
| Inferno of the Star Mounts | V | Off the battlefield the power is what it last was. If that was 20, my record would trigger without anything having changed (CR 608.2h). V asks for the battlefield first. |
| Neyith of the Dire Hunt | V | Having to be blocked is part of what the payment buys (CR 118.12). Mine applied it without the payment. No ruling says it in so many words. |
| Cloudsteel Kirin | U | The creature has the ability, so "you" is the creature's controller and the opponents are that player's (CR 109.5, 613.1f). V's second half means the opponents of the Equipment's controller. They differ once somebody takes the creature. My record needs a granted rule for a player. |
| Weaver of Harmony | U | V's form compiles, but the ability on the stack only has the printed types of its source. A type that an effect gave or took is missed (CR 113.7a). It needs a word of its own. |
| The Peregrine Dynamo | both | The same condition as for Weaver of Harmony. V calls it `source`, I call it `source_filter`. One name is enough, and this file uses `source_filter`. |
| Press the Enemy | V | A limit on the spell belongs into `constraint`, which the importer knows. |
| Kolvori, God of Kinship | V | The word for "either of these" is `Any`. |
| Cephalid Facetaker | V | `AddStaticMode` is known in a copy, `GrantStaticAbility` isn't. |
| Axgard Armory | V | Two cards that match one filter each. V names the filters again, which is clearer than my constraint. |
| Seasons Past | V | A choice of cards with different mana values on resolution (CR 608.2d). V extends a word that exists for the battlefield. |
| Moment of Truth | both | The same three steps. V also says who orders the last card. |
| Falco Spara, Pactweaver | both | One counter from one creature. The extra word in mine says nothing new. |
| Devastating Mastery | both | The opponent is chosen on resolution, as the ruling says. The condition holds for the whole sentence in both. |
| Summon: G.F. Cerberus | both | One trigger that makes two copies. V counts the copies, I repeated the instruction. |
| Avacyn, Guardian Angel | both | Only the order of the target and the colour in the record differs. The colour is chosen on resolution and kept with the shield. |
| Farsight Ritual, Goldbug, Mindbreak Trap, Wargling, Weatherlight Compleated | both | Other words for the same rule. |
| Mythos of Illuna | both | Only the word for creatures of somebody else differs, see below. |

Five cards need no record, because only the wording for teammates is open and the importer gets that for all cards: Boom, Titanic
Brawl, Inscription of Abundance, Ent's Fury and Barrage of Boulders. For Barrage of Boulders I had taken out a second copy of the
condition. We ask both at the same moment, so it changes nothing.

## Part V's other 100 corrected cards

I took the names from commit dad6e481 and wrote 99 records before opening V's. They are in commit 08ffd032. For Nicol Bolas,
God-Pharaoh I had found nothing wrong.

The compiled rules are the same for 42 pairs and differ for 9. For 49 at least one record is refused, so only the words can be
compared: 9 of those are the same word for word, and nearly all others wait for the same mechanism under another name.

| Card | Who was right | Why |
| --- | --- | --- |
| Nicol Bolas, God-Pharaoh | V | Cards from a hand are chosen without the others seeing them, and then all are exiled at once (CR 101.4a). Ours goes player by player. I had missed the same thing in Mind Swords on my own list, and it has a record now. |
| Vampirism | V | Only the second static ability needs a change. In a count for the enchanted creature, "another" already leaves that creature out (`targets.blood`, `.Another`). My second change does no harm and isn't needed. |
| Sludge Titan | V | Both cards are chosen first and leave the graveyard together. Mine moves them one after the other (CR 608.2c, 608.2f). |
| Meatsqueak, Hoard Lord | V | It says Squirrels, not Squirrel creatures, so another permanent with that type counts too (CR 109.2). |
| Courier of Comestibles | V | The number that the search found is still known after the shuffle, so it can be asked with words that we have. V's record plays, mine waits. |
| Jurin, Leading the Charge | V | One instruction for each player with `ScopedPlayer` does it with words that we have. V's record plays, mine waits. |
| Teferi's Realm | V | A choice between four instructions needs no kept label. |
| Ajani's Aid | U | "A creature" without "source" or "spell" is a permanent (CR 109.2). V also offers creature spells, which is right only for a source (CR 609.7a). |
| Ayesha Tanaka, Rust, Goblin Artisans | both | The same condition. Parts T and U both call it `source_filter`, so this file does too. V calls it `source`. |
| Evershrike | both | The same. Parts T and U call it `attach_to`, V calls it `enters_attached_to`. The rule is CR 303.4i. |
| Quest Compleated Beast | both | The same. Phase has the word `ProtectorMatches` already, so this file uses it. |
| Serra Bestiary | both | V's `cost_contains` is the clearer name. Katabatic Winds on my list uses it now too. |
| Azor, the Lawbringer | both | V's words are closer to phase's. Sphinx's Decree in [unmarked-u-first.json](unmarked-u-first.json) uses them too. |
| Seraph, Swooping Pteranodon | both | The later ability is about the object of the first one. V's `OriginalParentTarget` says it best. |
| Mob Mentality | both | V hears the first attacker that isn't a Wall, I hear the attack as a whole. Both ask once whether one stayed at home. |
| Crown of Ascension, Crown of Vigor | both | One instruction for both groups, or one for each. |
| Timely Reinforcements, Urza's Rage, Arc Spitter, Hedron-Field Purists | both | Other forms for the same rule. |

The file has V's record for all others. No card of these 100 can do without a record.
