# Part W as second writer

I took only the names from the other part, wrote each record from the text and the rulings, and opened the other version afterwards. "Same" means that `lab written A B` finds the same compiled rules, or that both records say the same with the parts in another order.

Both writers are the same kind of model with the same importer in front of them. Two equal records therefore show less than two people would.

## Part T, first 100 (54 corrected cards, commit 3cbd528d)

42 are the same, 12 differ. In 5 of the 12 my version is right, in 1 T's version, and in 6 both mean the same and only the word has to be chosen.

### One of the two is wrong or worse

| Card | Take | Rule and reason |
|---|---|---|
| Rise of the Witch-king | W | CR 701.21a, 109.4. T asks whether a creature card of yours arrived in a graveyard. After the move that is the owner and not who sacrificed it. It goes wrong when you sacrifice a creature that somebody else owns, and when an opponent sacrifices one that you own. The condition that phase has is right in our engine, because it remembers what you sacrificed yourself. The returned card also has to differ only from yours (ruling of 2023-06-16), and T leaves out everybody's. It needs `DistinctFrom` with `CostPaidObject`. |
| Fraying Line | W | CR 608.2f. The artifact and the creatures without a rope counter are exiled together. T exiles the artifact first and the creatures after it. An ability for "one or more" things that leave then triggers twice (CR 603.2c). |
| Catastrophe | W | CR 701.19a, 608.2d. A land that is a creature can't be regenerated either, also when lands were chosen. T allows it for lands. Mine also stops a land that isn't a creature, which would need a regeneration shield on such a land. |
| Selfless Glyphweaver | W | CR 608.2d. Both mean the same, but mine uses the choice that Duneblast has (`ChooseObjectsIntoTrackedSet`), and the card plays now. T's is refused. |
| Fervent Mastery | W, with T's word | CR 608.2c. The search and the random discard always happen. In T's record they hang on the step that asks for the other price, without `sub_link`, so they only happen when that price was paid. I tested it with a hand size that the importer knows. T's `ChosenPlayer` without a number is the better word, and my record has it now. |
| Dream Cache | T | CR 608.2d, 401.4. T offers two ways, both on top or both on the bottom, and the card plays now. Mine needs a new position for several cards. |

### The same meaning, one word to choose

| Card | Take | Reason |
|---|---|---|
| Liliana's Talent | T | T describes the damaged planeswalker as the enchanted one, and the card plays now. Mine says `AttachedTo` and is refused. |
| Faerie Artisans | T | `DistinctFrom` with `LastCreated` is known to the importer. Only `CreatedBySource` is missing. |
| Gandalf of the Secret Fire | T | `BecomeSuspended` with a kind of counter and a count stands well next to phase's `BecomePlotted` (CR 614.1a, 702.62a). |
| Curse of Bloodletting | T | `EnchantedPlayer` is the word for a player in this place (CR 303.4b). |
| Grasping Tentacles; Zareth San, the Trickster | T | In a graveyard nobody controls a card (CR 109.4), so `Owned` says it better than `controller`. Both play, and both do the same. |

### Not compared by the program, but the same

Aurora Shifter, Bounty of Skemfar, Captain Jean-Luc Picard, Fear of Impostors, Instill Energy, Invert, Lluwen, Imperfect Naturalist, Rift Elemental, Voracious Bibliophile, Wall of Shards: both use the same new word and are refused until it is there. Tinder Wall, Unlucky Cabbage Merchant, Zombie Master: they play, only the order or a word that changes nothing differs.

### What the refused cards need

17 of my versions are refused. With T's versions of Dream Cache and Liliana's Talent it is 15.

- `RetainPrintedTriggerFromSource` two times on one copy (Aurora Shifter).
- A second `Dig` with `source: "prior_look"` that isn't a fallback: a land to the battlefield and an Elf card to the hand from the same six (Bounty of Skemfar).
- `enter_with_counters` on a card found in the library (Captain Jean-Luc Picard).
- `EnchantedPlayer` as the recipient of replaced damage (Curse of Bloodletting).
- `CreatedBySource`: tokens that this permanent made (Faerie Artisans; part U has Arcane Artisan, Dual Nature and Tombstone Stairwell with the same gap).
- `ManifestDread` with a `target` player (Fear of Impostors; also Unwanted Remake).
- The hand size of the `ChosenPlayer` (Fervent Mastery).
- `ExileResolvingSpellInsteadOfGraveyard` with `on_exile` (Gandalf of the Secret Fire; phase has the word for Feather and Lilah).
- `CanAttackAsThoughHaste`: attacking only, no abilities with a tap symbol (Instill Energy, CR 702.10b against 702.10c).
- `MatchEachFilter` on a search (Invert; also wanted in part W).
- `TrackedSetFiltered` with `caused_by: "Milled"` for putting a card on top of the library (Lluwen).
- A cost that removes a counter from a permanent or a suspended card (Rift Elemental).
- `DistinctFrom` with `CostPaidObject` (Rise of the Witch-king; also Deadly Brew).
- `TargetCountOfSpell` as an amount (Voracious Bibliophile).
- `EffectCost` with `GainLife` for an opponent as cumulative upkeep. An opponent is chosen for each age counter (Wall of Shards, ruling of 2006).

## Part U, first 66 names of its second half (commit b46a9fae)

I had written 66 of the 101 names when the work was swapped. Part T has the other 35. 48 are the same, 18 differ. In 9 of the 18 U's version is right, in 2 mine, and in 7 both mean the same and only the word has to be chosen.

### One of the two is wrong or worse

| Card | Take | Rule and reason |
|---|---|---|
| Ichorplate Golem | U | CR 603.4. The question about oil counters has to be asked again as the ability resolves. Our engine asks it only once when it stands on the trigger, so U repeats it on the step. |
| Bioessence Hydra | U | CR 603.2c. Loyalty counters on several planeswalkers at one moment are one trigger. In our engine `batched` still counts each permanent on its own when counters are put. It needs `batched_across`. |
| Rootwater Thief | U | CR 608.2c. The player shuffles only when you paid. In my record the shuffle was a sentence of its own. |
| Reveka, Wizard Savant | U | Ruling: it is your next untap step, also when somebody else controls it by then. Our engine takes the next untap step of whoever controls it. U writes `OriginalController`, which is new. |
| Credit Voucher | U | CR 701.24d. The library is shuffled also when you choose no card. Mine shuffles only after a real move. |
| Kaya, Ghost Assassin | U | CR 608.2d. U asks whether there is a target, and then offers Kaya or that creature. It plays now. Mine needed a new word. |
| Ley Line | U | CR 601.2c. `target_chooser` with `ScopedPlayer` is known, and the card plays now. |
| Aphetto Dredging; Selective Snare | U, but only with a repair | CR 205.3e. U writes that the targets share a creature type, and the cards are accepted. But the engine compares the targets two by two. An Elf Warrior, an Elf Wizard and a Warrior Wizard would pass, although no single type fits all three. `SharesCreatureType` in `engine/rules/target_constraints.blood` should look for one type that all of them have. Until then the two cards should stay out. |
| Kianne, Dean of Substance | W | CR 115.1, 608.2d. The front is the same. On the back face, Imbraham's first ability doesn't target. It lets you choose a card after the new ones are exiled. Phase makes it a target at activation, so a card that this ability exiles can't be chosen. U left the back face as it was. |
| Hunt Down | W | CR 115.3. The two targets may be the same creature, because the word stands there twice. U excludes that. Both need a new `attacker` for `ForceBlock`; `ParentTargetSlot` is also what Feral Contest uses. |

### The same meaning, one word to choose

| Card | Take | Reason |
|---|---|---|
| Artifact Possession | U | `without_cost` belongs to the event and isn't asked again (CR 603.2). I have changed Powerleech and Haunting Wind in my first file to the same word. |
| Cobra Trap | U | A condition `PermanentDestroyedThisTurn` with `filter` and `by` is shorter than a count. |
| The Fantastic Four | U | `shared: true` on `NoRepeatThisTurn`: the two triggers remember the same choices (CR 700.2). |
| Katabatic Winds | U | `only_with_cost` on `CantBeActivated`. |
| Marooned | U | `CantBeBeamedUp` as a mode of its own. |
| Mistmoon Griffin | U | `target_selection_mode: Topmost`. The engine already has it (`topmost` in a pick). The importer reads it for Corpse Dance out of the sentence, but only for the first instruction. |
| Volrath's Laboratory | U | Two entry replacements, one for each choice. The words for the token are the same in both. |

### Not compared by the program, or in another order, but the same

Academy Researchers, Anafenza, the Foremost, Arcane Artisan, Avatar of Fury, Banish into Fable, Bathe in Light, Crown of Awe, Crown of Fury, Cuombajj Witches, Dual Nature, Hunt for Specimens, Jodah's Avenger, Laquatus's Champion, Mercurial Transformation, Prophetic Titan, Spark Rupture, Spy Kit, Surge of Zeal, Tsabo's Web, Wood Sage, Zombie Cannibal.

## A trap for writers

`sub_link: "SequentialSibling"` starts a new sentence. Without it, the step belongs to the one before and also takes over its condition. Two records can look the same and differ only in this. It decided Fervent Mastery and Rootwater Thief.
