# Rules mistakes in phase, for our own use

**We don't report these.** Decided on 2026-12-29: phase is working on its rules engine, and we don't send it our list. The note is here because we compare with phase, and have to know which differences aren't ours.

[`phase-is-wrong.txt`](../../oracle/recorder/phase-is-wrong.txt) has every card we found at `2111541`, the version we compare with. The recorder leaves them out of its decks. [Audit 09](../audit/09-engine.md#where-phase-is-wrong) groups them.

## Still wrong in a newer version

Tested on 2026-12-29 with phase `011cb7d`, 25 commits later, on phase's own test bench. Each has a control that passes.

| What goes wrong | Why, as far as we can see | Cards tested |
| --- | --- | --- |
| "That creature" in "blocks or becomes blocked by a creature" is the card itself | The effect aims at `TriggeringSource`, which is the card and not the other side of the block | Wall of Frost, Labyrinth Minotaur, Vertigo Spawn, Cleric of Chill Depths, Aisling Leprechaun, Talruum Champion |
| "Another target card" can be the card itself after it died | The filter has `Another`, but the card in the graveyard isn't recognised as the source | Myr Retriever, Junk Diver, Workshop Assistant, Dutiful Attendant, Elderfang Ritualist, Morcant's Loyalist, Sylvan Hierophant, Hoarding Recluse |
| The wrong player chooses the card to discard, and a chosen colour is ignored | `RevealHand` has no card filter, so a plain `DiscardCard` asks the player who discards | Thrull Surgeon, Addle |
| The mana value of a spell is 0 after it was countered | The amount is read from the event (`EventSource`), and a spell that resolves has none | Spell Swindle, Access Denied |
| "You may pay. If you do, it gains" does nothing after paying | "It" is `ParentTarget`, and a payment has no target. "This creature" in its place works | Skyline Scout, Estwald Shieldbasher, Order of the Golden Cricket |
| Damage to two creatures at once triggers twice | The trigger is matched for each damaged creature, and not once for each source | Five-Alarm Fire, Olivia's Attendants |

**Fixed since `2111541`:** Promise of Bunrei and Noosegraf Mob make their tokens. When we move to a newer phase, test the whole list again.

The tests are outside this repository, because they quote card text: `~/projects/reference/blood-moon-spikes/upstream/proof` on the workstation.
