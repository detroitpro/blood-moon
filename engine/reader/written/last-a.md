# The last cards, part A: what was decided

The records wait in `open-last-a.json` until a second reader has read them. Three cards had a settled record before and only needed a word in the importer.

| Card | Rules | Decided |
| --- | --- | --- |
| Leori, Sparktouched Hunter | CR 603.7c, 707.10 | Each trigger keeps the planeswalker type that was chosen for it. A second choice in the same turn adds a trigger and changes nothing about the first. `shortcut:` the abilities that are mana abilities aren't heard. The text doesn't leave them out, and it only matters for a planeswalker that was given one. |
| Uba Mask | CR 614.6, 607.2a | The card that a player exiles is always from their own library, so "cards they exiled" are those they own among the cards exiled with it this turn. |
| Falco Spara, Pactweaver | CR 118.8 | One counter of any kind from one creature. Settled before. |
| Rocco, Street Chef | CR 611.2a | The permission of every player ends at the next end step of whoever controlled the ability. Settled before. |
| Reap Intellect | CR 608.2c, 701.23b | One search for all the names, and not one for each card. The last sentence has no condition, so the player shuffles also when nothing was exiled. |
| Back for Seconds | CR 603.2c, 608.2c | The card that enters and the one that goes to the hand leave the graveyard together. |
| Grave Betrayal | CR 611.2e, 603.7c | It enters as a black Zombie with the counter. Settled before. |
| Next of Kin | CR 303.4f, 608.2h | "Lesser" is measured by what the creature was as it died. When the new creature is gone at the end step, the Aura stays in the graveyard. |

The records of the first eight are in `accepted.json` now. These wait in `open-last-a.json`:

| Card | Rules | Decided |
| --- | --- | --- |
| Vazi, Keen Negotiator | CR 106.3, 602.2b, 605.3b | Two triggers, one for spells and one for abilities. Mana abilities count too: the text doesn't leave them out. |
| Draugr Necromancer | CR 107.4h, 609.4b | Mana from a snow source pays for colored symbols, and not for {C}. When both are possible, the player says for how many symbols. `shortcut:` which symbols those are is the first choice that can be paid. |
| Falkenrath Gorger | CR 118.6, 616.1, 702.35a | It has no madness itself as it is discarded. A card with madness of its own asks its owner which of the two exiles it. |
| Wheel of Sun and Moon | CR 614.1a | Cards only, and no tokens. The player orders several cards, and the others don't learn the order. |
| Guile | CR 614.1a, 701.6a | Every exiled spell was never countered. A copy of a spell ceases to exist. |
| Unpredictable Cyclone | CR 614.6, 702.29a | The cycled card is asked for its types where it is now, or as it last was. Nobody draws when the whole library has gone by. |
| Kotose, the Silent Spider | CR 607.2a, 611.2b | One of the cards, whichever. Another player's control ends it for good. |
| Sunforger | CR 608.2g, 701.23 | "Cast that card" isn't an offer: it is cast when it can be. A card that can't be cast stays in the library, and nobody else sees it. |
| Scion of Halaster | CR 614.5 | The commander has the text, so "you" is who controls the commander. |
| Sunken Palace | CR 106.6, 707.10 | The copy comes also when the spell or ability was countered. A mana ability isn't copied, because it is never on the stack. |
| Grip of Chaos | CR 115.7, 603.4 | It hears triggered abilities and copies too. Its own trigger has no target. |
| Eye of the Storm | CR 607.2a, 707.12 | Only cards that are instants or sorceries in exile are copied, so a creature card that was cast as its sorcery side isn't. |
| Saruman of Many Colors | CR 702.21a | Settled before. Only the kind of card in its ward cost was missing. |
| Mavinda, Students' Advocate | CR 601.2c, 601.2f | The {8} is settled once the spell has its targets. It is offered for less when it could target a creature of its player. The card's own flashback costs what it says. |
| Rain of Riches | CR 106.3, 603.2 | A spell with Treasure mana counts as the first one also when it was cast before the enchantment was there. |
| Vulcan Mind-Meld | CR 406.3, 609.4b | Each player sees only what they exiled themselves. |
| Spellweaver Volute | CR 303.4, 608.2h, 707.12 | The next card is chosen, and not targeted. `shortcut:` a card that has gone to a hand or a library isn't copied when the Aura has left as well. |
| Volrath's Shapeshifter | CR 612, 613.1c, 614.12 | The text changes at once with the card on top, also while something resolves. It enters with that card's counters and "when this enters", and later changes trigger nothing. What copies it gets its own text. |
