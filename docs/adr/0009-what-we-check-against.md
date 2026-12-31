# 0009: What we check against

**Status: accepted**, 2026-12-31. Eric asked how important phase still is as a reference.

## Evidence

- **Phase's games can't show a shared mistake.** Our card data comes from phase. Where phase reads a text wrongly, both engines play the same wrong thing, and the recorded game agrees. On 2026-12-30 we found 1,102 cards that we played from records which phase itself marks as misread. The first 316 were read against their text: 186 of them are wrong. No recorded game had shown one.
- **Differences are mostly phase's mistakes by now.** `oracle/recorder/phase-is-wrong.txt` has more than 1,000 lines. In part N's last 43 new recordings, 10 agreed, and none of the differences that were looked at was a fault in our rules.
- **Reading finds more.** Agents who read card text, rulings and the compiled card found 19 faults in the importer and the engine in one night, without playing a game.
- **Old games still catch new faults.** 11,486 of 13,496 recorded games agree. On 2026-12-30 they showed within minutes that a change had broken every "exile it and return it" card.

## Decision

1. **The reference is the printed text with the Comprehensive Rules and the official rulings.** Where phase differs, that is no question any more.
2. **The recorded games stay as a check for regressions.** A game that agreed has to go on agreeing, or the reason is known. They are a record of our own behaviour now, and it doesn't matter who made them.
3. **No new recordings as a duty.** A new mechanism is tested with rules tests from its text and rulings, with `lab cover`, and in the random games. Somebody who wants a second opinion can still record.
4. **Phase's card data is raw material.** A card counts as checked when its text was compared with what the engine makes of it, not because phase has a record.
5. **Next, after the cards are in: card data of our own.** The reader in `engine/reader` turns printed text into records without phase. Today it reads 10,738 abilities the same as phase and differs in 12, and it doesn't know 30,059 yet. Every sentence that it learns checks phase's record of that sentence on all cards at once. When it covers nearly everything, new sets no longer need phase at all.

## What stays from phase

The pinned card file, the form of a record (its vocabulary), and thanks: without it none of this would exist. Nothing is sent to that project.
