# The second halves that the card file leaves out

`aftermath-first.json` has the first writer's records for 28 cards: the 27 with aftermath, and Fast // Furious, which is a split card without it.
The form is in [WRITING.md](../WRITING.md#a-second-half-that-the-card-file-leaves-out). A second writer writes them again from the official card, with the name, the mana cost and the types, and
`lab written CARDS.json aftermath-first.json SECOND.json` compares. That comparison sees a different cost, type or name too.

The second writer (part T) wrote all 28 from the printed text before opening the first file: [aftermath-second.json](aftermath-second.json).
Name, cost and types are the same in both and on the official card. The compiled halves are the same for 21. The other seven were settled for the first file, which is now in `accepted.json`:

- **Claim**: the second file spelled out a change of toughness by nothing. It means the same.
- **Insult**, **Refuse** and **Indulge**: the second file has only the second halves. The first halves of the first file were read against the card and are right.
- **Rags** and **Struggle**: the importer doesn't read the words of the second file. The effect is the same.
- **Start**: the loader joined it with the playtest card that has the same name and the same text, so both records were refused. Halves now belong together only by their oracle id, which also gives Bind and Smelt back their own card.

What was decided on the way:

- **Aftermath** (CR 702.127a) is a mark of the second half. That half is offered from a graveyard only, also when another effect lets its owner cast the card from somewhere else, and it's exiled whenever it leaves the stack. It has its own cost and its own time.
- **Fast**: the file has another card's face in the second place. The entry says `"misplaced": true`.
- **Insult** and **Refuse** weren't played. Their first halves have a new record: the doubling lasts for the turn and needs a duration, not an expiry, and the damage goes to the controller of a spell that has to be a target.
- **Indulge** keeps its accepted record for the first half, without the mark that refused the card. The new record replaces the old one.
- **Excess** counts each creature that its controller had when it dealt combat damage to a player this turn, once, also when it's gone or somebody else's now (CR 608.2h and the ruling). The count is new: `DamageDealtThisTurn` with `"aggregate": "Count"` and `"group_by": "Source"`.
- **Comply** can name any card. There are no printed words to see that from, so its record says it: `{"CardName": {"allowed": "Any"}}`. The ban remembers the name, because the card that chose it is in exile while it lasts (CR 611.2a).
- **Riches**: the opponents choose in turn order, and then all creatures change sides together (CR 101.4).
- **Believe**: a card that isn't put onto the battlefield goes to the hand, whatever it is.
- **Survive** and **Memory** shuffle a library also when nothing goes into it (CR 701.24d).
