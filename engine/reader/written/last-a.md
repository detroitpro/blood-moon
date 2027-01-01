# The last cards, part A: what was decided

New records wait in `open-last-a.json` until a second reader has read them. Some cards had a settled record before and only needed a word in the importer.

| Card | Rules | Decided |
| --- | --- | --- |
| Leori, Sparktouched Hunter | CR 603.7c, 605.3b, 707.10 | Each trigger keeps the planeswalker type that was chosen for it. A second choice in the same turn adds a trigger and changes nothing about the first. A mana ability that such a planeswalker was given is copied too: the copy makes the mana once more, and chooses its own color. |
| Uba Mask | CR 614.6, 607.2a | The card that a player exiles is always from their own library, so "cards they exiled" are those they own among the cards exiled with it this turn. |
| Falco Spara, Pactweaver | CR 118.8 | One counter of any kind from one creature. Settled before. |
| Rocco, Street Chef | CR 611.2a | The permission of every player ends at the next end step of whoever controlled the ability. Settled before. |
| Reap Intellect | CR 608.2c, 701.23b | One search for all the names, and not one for each card. The last sentence has no condition, so the player shuffles also when nothing was exiled. |
| Back for Seconds | CR 603.2c, 608.2c | The card that enters and the one that goes to the hand leave the graveyard together. |
| Grave Betrayal | CR 611.2e, 603.7c | It enters as a black Zombie with the counter. Settled before. |
| Next of Kin | CR 303.4f, 608.2h | "Lesser" is measured by what the creature was as it died. When the new creature is gone at the end step, the Aura stays in the graveyard. |

A second reader has read all of them, and their records are in `accepted.json`. The next eighteen:

| Card | Rules | Decided |
| --- | --- | --- |
| Vazi, Keen Negotiator | CR 106.3, 602.2b, 605.3b | Two triggers, one for spells and one for abilities. Mana abilities count too: the text doesn't leave them out. |
| Draugr Necromancer | CR 107.4h, 601.2h, 609.4b | Mana from a snow source pays for colored symbols, and not for {C}. The player says for how many symbols, and then for which ones, because other lands are tapped for the rest. |
| Falkenrath Gorger | CR 118.6, 616.1, 702.35a | It has no madness itself as it is discarded. A card with madness of its own asks its owner which of the two exiles it. When something else than madness exiles the card, nothing is cast for that, also with madness of its own. |
| Wheel of Sun and Moon | CR 614.1a | Cards only, and no tokens. The player orders several cards, and the others don't learn the order. |
| Guile | CR 614.1a, 614.6, 701.6a | Every exiled spell was never countered, and so it doesn't come onto the battlefield with Desertion either. A copy of a spell ceases to exist. |
| Unpredictable Cyclone | CR 614.6, 702.29a | The cycled card is asked for its types where it is now, or as it last was. Nobody draws when the whole library has gone by. |
| Kotose, the Silent Spider | CR 608.2c, 611.2b | One of the cards that this one resolution exiled, whichever. When the ability resolves twice there are two piles, and one card of each can be played. Another player's control ends it for good. |
| Sunforger | CR 608.2g, 701.23 | "Cast that card" isn't an offer: it is cast when it can be. A card that can't be cast stays in the library, and nobody else sees it. |
| Scion of Halaster | CR 614.5, 616.1 | The commander has the text, so "you" is who controls the commander. With two commanders the draw that one text leaves is replaced by the other, each of them once. |
| Sunken Palace | CR 106.6, 707.10 | The copy comes also when the spell or ability was countered. A mana ability isn't copied, because it is never on the stack. |
| Grip of Chaos | CR 115.7, 603.4 | It hears triggered abilities and copies too. Its own trigger has no target. |
| Eye of the Storm | CR 607.2a, 707.12 | Only cards that are instants or sorceries in exile are copied, so a creature card that was cast as its sorcery side isn't. |
| Saruman of Many Colors | CR 702.21a | Settled before. Only the kind of card in its ward cost was missing. |
| Mavinda, Students' Advocate | CR 601.2c, 601.2f | The {8} is settled once the spell has its targets. It is offered for less when it could target a creature of its player. The card's own flashback costs what it says. |
| Rain of Riches | CR 106.3, 603.2 | A spell with Treasure mana counts as the first one also when it was cast before the enchantment was there. |
| Vulcan Mind-Meld | CR 406.3, 609.4b | Each player sees only what they exiled themselves. |
| Spellweaver Volute | CR 303.4, 608.2h, 707.12 | The copy is made in a graveyard, and is gone when it isn't cast. When the Aura has left, the card is copied wherever it is by then. When the card left first, nothing was enchanted. The next card is chosen, and not targeted. |
| Volrath's Shapeshifter | CR 612.6, 613.1c, 614.12 | The text comes after every copy effect, also a later one, and before what changes types, colors or power. It changes at once with the card on top, also while something resolves. Words that were changed in it stay changed in the next text. It enters with that card's counters and "when this enters", and later changes trigger nothing. What copies it gets its own text. |

Two more that came over from part B:

| Card | Rules | Decided |
| --- | --- | --- |
| Spectral Shift | CR 612.1, 613.7, 613.8, 702.42a | It needs no record. Each mode asks for its two words as it is carried out, and both can change the same object. Changes of words add up in the order of their timestamps, except that one waits for another that gives it more or fewer words to change. |
| Swirl the Mists | CR 113.6e, 601.2a, 601.2e, 612.1, 612.10, 613.1c, 613.8, 707.2 | A spell has the changed words as soon as it is on the stack, so it is offered and aimed with them. Text that is spliced onto it has them too. A card in a hand or a graveyard, and an ability that is on the stack already, keep theirs. "Cast this spell only if" works in the hand and on the stack, so the printed text and the changed one both have to allow it. A copy gets the printed text, which then changes too. An older change from the chosen color to another one applies after it. It changes texts also when it has lost its abilities, because that comes in a later layer. |

A second reader has read them too, and the record of Swirl the Mists is in `accepted.json`.

A game with one of the ten cards that change words has every other card once for each text that it can come to have. Next to such a card these are refused by
their name:

- **Too many texts**, more than 625, which is a text with five or more such words that can change. Next to a card that changes color words: Conflux, Scion
  of Draco, Sarpadian Empires, Vol. VII and Dominaria's Judgment. Next to one that changes land types: Spoils of Victory, Naked Singularity, Tek, Last
  Stand, Grizzlegom, Hurloon Hero and Dominaria's Judgment. With Swirl the Mists alone a card has at most five more texts, and none of these is refused.
- The changing card itself, when the decks together have more than 10,000 texts.

Every other card that plays can be read with every other color word and basic land type. `lab words CARDS.json` looks for one that can't. Nine needed something
for that:

| Card | Rules | Decided |
| --- | --- | --- |
| Celestial Dawn | CR 609.4b, 612.2 | The color of the cards, the mana that counts as every color and the land type are each a word of the text. |
| Grell Philosopher | CR 609.4b, 611.2c | The permission is for mana of the color in the text as the ability resolves. Abilities that were gained like this are offered with it too, which they weren't before. |
| The five Defilers | CR 601.2b, 601.2f, 612.2 | The symbol stays when the color word changes. "{U} less, and only the amount of black mana" makes nothing cheaper, and the 2 life can still be paid. |
| Legions of Lim-Dûl, Rime Dryad | CR 702.14a | Snow landwalk exists for each of the five basic land types. |
