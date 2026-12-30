# Card rule gaps

The names in the Gap column of each batch use the definitions below. A record counts once for each distinct gap it needs. A card marked None compiles. The only-gap count is the current set of cards with one known blocker.

## Gap names

| Gap | Meaning |
| --- | --- |
| Action restrictions | Apply the specified limit to targeting, casting, attacking, activating, or another named action. |
| Ante | Track an optional ante game's cards, zone changes, and ownership changes. |
| Attack history | Retain which creatures or players took part in earlier attacks and any requirements that applied. |
| Casting cost choices | Check alternate or additional casting costs and payment conditions at the correct casting step. |
| Casting timing | Permit spells at the stated timing and restrict the permission to the eligible player, duration, and cards. |
| Class levels | Track the correct class level and the rules or payments that apply at that level. |
| Coin sequences | Repeat coin flips with the required stopping rule and track each result. |
| Combat choices | Identify the exact group of attackers, blockers, defenders, or restrictions involved in a combat event. |
| Commander rules | Use the actual commander, command-zone cast history, or format-specific choice required by the instruction. |
| Conditional branches | Resolve only the relevant branch using the condition at the stated time. |
| Continuous characteristics | Apply characteristic changes with the right layer, filter, and targeting lifetime. |
| Copy exceptions | Apply changes that form part of the new object's copiable characteristics. |
| Cost adjustments | Calculate a cost increase or decrease from the right payer, object, count, or announced target. |
| Cost selection | Verify chosen payments such as tapping, sacrificing, or exiling the specified objects. |
| Counter changes | Identify counter kinds or quantities and apply a transfer, removal, or placement as specified. |
| Damage event amounts | Carry the amount and recipients of the correct damage event across the effect. |
| Damage prevention | Associate the shield with the correct sources and recipients and carry out effects based on the proposal or damage prevented. |
| Damage replacement | Apply a damage multiplier or other change to the original event using the required source and recipients. |
| Delayed card casts | Retain the original card and the terms of a later cast, including any linked exile window. |
| Die results | Roll or retain the required set of dice results and use them independently in later instructions. |
| Distribute counters | Allocate counters among the correct eligible objects at the correct selection time. |
| Draw instructions | Implement the stated draw restriction or replacement and preserve which draw triggered the follow-up. |
| Emblem abilities | Keep the emblem's own static, activated, or triggered rule text in the command zone. |
| Energy payments | Offer the permitted energy payment and preserve the amount actually paid. |
| Entry characteristics | Apply the selected counters, type, abilities, or controller as the object enters. |
| Entry choices | Complete a choice or other action before the entering object is placed on the battlefield. |
| Event history | Query prior game events with their original source, recipient, controller, or recorded amounts. |
| Event-based duration | End a continuous effect at the specified event, turn boundary, or change to its source. |
| Excess damage | Measure the amount of damage left after the lethal or equivalent part of that event. |
| Exile casting permissions | Retain the origin, cost, use limit, or other terms of a permission to cast or play exiled cards. |
| Exile sequences | Reveal or exile cards to a stopping condition and keep the terminating card distinct. |
| Face changes | Keep the condition, duration, attachment, and rules of an object through a face change. |
| First qualifying event | Identify the first occurrence of a specified event for the relevant player or object that turn. |
| Game outcomes | Apply wins, losses, draws, or game restarts at the right event boundary. |
| Granted abilities | Preserve the giver, recipient, source, and scope of abilities an effect grants or copies. |
| Graveyard casting permissions | Retain the origin, cost, use limit, or other terms of a permission to cast or play cards from a graveyard. |
| Grouped choices | Gather the applicable players' choices and apply the results together in the required order. |
| Grouped library searches | Keep each searcher's selections and finish moves and shuffles in the stated order. |
| Intrinsic token abilities | Give a created token rule text that belongs to its copiable characteristics. |
| Keyword parameters | Read the cost, choices, restrictions, or parameters attached to the keyword. |
| Land subtype sets | Set or add the specified set of land subtypes without altering unrelated characteristics. |
| Last known characteristics | Read the relevant characteristics from just before an object changed zones. |
| Library selection | Keep the exact revealed or private library group through its choices and destinations. |
| Life payments | Track optional or actual life payments and preserve the payer and amount. |
| Life total comparisons | Evaluate life-total comparisons or thresholds for the players and time involved. |
| Linked permissions | Retain the identities of affected cards or objects when another instruction refers to that same group. |
| Loyalty adjustments | Read loyalty values and changes at the correct payment, copying, or entry boundary. |
| Mana production | Calculate the quantity or colors of mana and preserve effects tied to its production or spending. |
| Mana restrictions | Restrict what produced mana can pay for or what colors can pay for a particular cost. |
| Mixed zone batch | Move multiple linked groups as a single event and preserve which objects actually moved. |
| Moved subset | Keep the objects that actually reached a specified destination available to later instructions. |
| Object choices | Choose and retain legal objects with the stated constraints without introducing targets. |
| Other players' zones | Use the specified player's library, hand, or graveyard and carry its identity through the next instruction. |
| Owner and controller roles | Keep the owner, controller, activator, chooser, and recipient distinct when an effect changes control or moves an object. |
| Physical card actions | Resolve effects that depend on how a physical card lands in the playing area. |
| Pile choices | Keep separated piles distinct and preserve each player's partition and selection role. |
| Planar actions | Use the planar controller or die as required without confusing the action with a player casting or activating normally. |
| Private visibility | Limit access to looked-at, face-down, or secretly selected material to the specified players. |
| Radiation | Apply rad-counter effects or changes to the rules event that radiation produces. |
| Random choice | Choose from the legal options by chance without treating the choice as a die roll. |
| Repeated choices | Repeat an instruction while its continuation condition holds and keep the results of each iteration. |
| Resolving quantities | Bind an amount chosen or measured by an instruction and carry it through the remaining instructions. |
| Room doors | Track each door's unlocking event and give its face only the appropriate effects. |
| Special actions | Offer the nonstack action only to eligible players at the permitted time. |
| Stack objects | Find, counter, copy, or change control of the specific spell or ability in scope. |
| Stored values | Save and update a value associated with the correct source incarnation. |
| Subgames | Start a separate game from the specified decks and resume the original game with the subgame results. |
| Target changes | Choose or randomize new targets for a spell or an ability within its target restrictions. |
| Target scope | Announce the permitted number and grouping of targets and keep their resolution-time legality. |
| Text changes | Change linked card text while preserving the affected object and the duration of the change. |
| Token batches | Create or modify a defined group of tokens together with the stated controllers and entry state. |
| Trigger grouping | Fire only the appropriate number of triggers for a simultaneous event or group of recipients. |
| Triggered choices | Put the right trigger on the stack after the triggering action or payment is complete. |
| Turn segments | Add, skip, or modify the specified step or phase at the right point in the turn. |
| Turn usage limits | Count the uses or occurrences that a restriction or permission limits in the current turn. |
| Vote results | Collect ballots with their stated visibility and preserve the required totals or winners. |

## Builder queue

Sorted by how many cards could be enabled by this gap alone, then by total affected.

| Gap | Only this gap | Needs gap | Cards that need only this gap |
| --- | ---: | ---: | --- |
| Event history | 16 | 144 | Azula, Ruthless Firebender; Cut Short; Ephara, God of the Polis; Ghost of Ramirez DePietro; Kami of Transience; Karai, Future of the Foot; Knights of the Black Rose; Laboratory Drudge; Mindstorm Crown; Needle Drop; Power Surge; Revivify; Sentinel Tower; Simulacrum; Spiny Starfish; Visions of Phyrexia |
| Mana restrictions | 8 | 41 | Crypt Rats; Cultivator Drone; Imperiosaur; Myr Superion; Oath of Nissa; Sunglasses of Urza; Thran Turbine; Unblinking Observer |
| Resolving quantities | 5 | 219 | Diligent Zookeeper; Freelance Muscle; Lumbering Megasloth; Officious Interrogation; Surveyor's Scope |
| Conditional branches | 5 | 67 | Concord with the Kami; Discerning Financier; Marcus, Mutant Mayor; Modify Memory; Precipitous Drop |
| Cost adjustments | 4 | 46 | Battlefield Thaumaturge; Belt of Giant Strength; Hinata, Dawn-Crowned; Shadow of Mortality |
| Casting cost choices | 4 | 41 | From Under the Floorboards; Invigorate; Open the Way; Razorfield Ripper |
| Target scope | 3 | 215 | Erebos's Intervention; Legerdemain; V.A.T.S. |
| Combat choices | 3 | 140 | Frenzied Saddlebrute; Plasma Caster; Predatory Focus |
| Triggered choices | 3 | 95 | Flamescroll Celebrant; Jolly Gerbils; Ravenous Rotbelly |
| Granted abilities | 3 | 94 | Hammerheim; Urborg; Yidris, Maelstrom Wielder |
| Last known characteristics | 3 | 85 | Gale's Redirection; Hateful Eidolon; Jason Bright, Glowing Prophet |
| Continuous characteristics | 3 | 48 | Altar of the Pantheon; Symmetry Matrix; Wild Shape |
| Action restrictions | 3 | 42 | Autumn's Veil; Detection Tower; Tomik, Distinguished Advokist |
| Object choices | 3 | 33 | Creeping Renaissance; Kamiz, Obscura Oculus; Sigarda's Vanguard |
| Attack history | 3 | 21 | O-Kagachi, Vengeful Kami; War Historian; You Cannot Pass! |
| Cost selection | 2 | 140 | Axebane Ferox; Heirloom Epic |
| Damage event amounts | 2 | 57 | Beastie Beatdown; Chandra, Bold Pyromancer |
| Mana production | 2 | 37 | Boseiju, Who Shelters All; Mana Short |
| Damage replacement | 2 | 35 | Elderscale Wurm; Equal Treatment |
| Commander rules | 2 | 27 | Commander's Insight; Tolabow, Loch Rascal |
| Intrinsic token abilities | 2 | 26 | Daxos the Returned; Tarmogoyf Nest |
| Game outcomes | 2 | 15 | Exquisite Archangel; The Golden Throne |
| Loyalty adjustments | 2 | 11 | Carth the Lion; Nissa, Steward of Elements |
| Energy payments | 2 | 5 | Localized Destruction; Rampaging Aetherhood |
| Grouped choices | 1 | 177 | Mind Funeral |
| Entry characteristics | 1 | 70 | Urborg Lhurgoyf |
| Counter changes | 1 | 68 | Slippery Bogbonder |
| Exile casting permissions | 1 | 68 | Gandalf, Goblins' Bane |
| Moved subset | 1 | 68 | Zero Point Ballad |
| Mixed zone batch | 1 | 58 | Morality Shift |
| Damage prevention | 1 | 45 | Hyperion, Supreme Hero |
| Grouped library searches | 1 | 43 | Caravan Vigil |
| Keyword parameters | 1 | 38 | Pollywog Symbiote |
| Random choice | 1 | 30 | Last One Standing |
| Turn segments | 1 | 27 | Gibbering Descent |
| Token batches | 1 | 22 | Ghired, Conclave Exile |
| Turn usage limits | 1 | 22 | Irencrag Feat |
| Casting timing | 1 | 19 | Final-Word Phantom |
| Special actions | 1 | 16 | Leonin Arbiter |
| First qualifying event | 1 | 15 | Botanical Brawler |
| Emblem abilities | 1 | 14 | Ob Nixilis of the Black Oath |
| Land subtype sets | 1 | 10 | Planar Nexus |
| Life payments | 1 | 9 | Font of Agonies |
| Excess damage | 1 | 5 | Fall of Cair Andros |
| Radiation | 1 | 5 | Strong, the Brutish Thespian |
| Planar actions | 1 | 3 | Fractured Powerstone |
| Owner and controller roles | 0 | 129 | None |
| Private visibility | 0 | 92 | None |
| Stored values | 0 | 91 | None |
| Linked permissions | 0 | 86 | None |
| Stack objects | 0 | 85 | None |
| Other players' zones | 0 | 82 | None |
| Event-based duration | 0 | 68 | None |
| Library selection | 0 | 57 | None |
| Graveyard casting permissions | 0 | 48 | None |
| Trigger grouping | 0 | 37 | None |
| Entry choices | 0 | 35 | None |
| Face changes | 0 | 34 | None |
| Repeated choices | 0 | 33 | None |
| Draw instructions | 0 | 29 | None |
| Copy exceptions | 0 | 27 | None |
| Target changes | 0 | 27 | None |
| Vote results | 0 | 19 | None |
| Pile choices | 0 | 16 | None |
| Die results | 0 | 15 | None |
| Coin sequences | 0 | 14 | None |
| Exile sequences | 0 | 11 | None |
| Life total comparisons | 0 | 10 | None |
| Ante | 0 | 9 | None |
| Text changes | 0 | 6 | None |
| Distribute counters | 0 | 5 | None |
| Delayed card casts | 0 | 4 | None |
| Class levels | 0 | 3 | None |
| Room doors | 0 | 3 | None |
| Physical card actions | 0 | 2 | None |
| Subgames | 0 | 1 | None |

## Drafting scope

The intake starts with front faces on the bench unread list and also checks for unread markers on refused faces in the pinned catalogue. Separate faces of the same card count once. Within the eligible group, cards with a play rank come first in rank order. Unranked cards follow alphabetically.

| Inventory group | Cards at intake |
| --- | --- |
| Eligible with no existing draft | 1,376 |
| Already drafted or accepted | 593 |
| Paper Ninjutsu cards with an importer being built | 36 |
| Digital-only | 257 |
| Conspiracy | 37 |
| Un-sets | 349 |
| Stickers and attractions | 50 |
| Other cards outside paper formats | 863 |

The counts classify the intake once. A card in more than one excluded category appears in the first matching class. An out-of-scope first draft such as Celebr-8000 stays in its earlier batch for reference and does not enter the gap table.

The inventory includes explicit unread markers and excludes intentional runtime handlers from that category.

After the first 600 drafts, the refreshed refusal list no longer included 29 names from the remaining intake. The next 300 drafts use the refreshed list in the same play order.

At the 1,200-draft checkpoint, the updated lab no longer refused Stabilizer. A final catalogue check identified 48 sticker sheets and one digital-only card in the unranked tail. The inventory above includes those exclusions. Of the resulting 1,376 eligible cards, 1,346 have drafts in batches 23 to 45 and 30 no longer needed a draft when the refusal list was refreshed.

## Being built

- Ninjutsu is implemented on `t3/part-a6` for the `NinjutsuFamily` records that Phase already reads. Its paper cards are outside this draft queue.
- Graveyard casting permissions are assigned to Part B. The queue retains the affected cards so they can be checked when that work lands.

## Unclear cards

No cards have been set aside as unclear in the new batches yet.
