# Second reading of part R's 42 unmarked cards

The names come from the tables in `unmarked.md` on t3/part-r (commit 0f95d554), and only the names. I wrote 42 records from the text, the rulings and phase's record and committed them (a98fbfd9) before I opened `unmarked-first.json`. `unmarked-second.json` now holds the settled record of each card.

**All 42 say the same rule in both records.** Where only the form differed:

| Card | Form | Why |
| --- | --- | --- |
| Alandra, Sky Dreamer, Haunted One | part R's | One instruction for all of them instead of two. |
| Faerie Tauntings, Rambling Possum, Lazav, Wearer of Faces, Spike Cannibal | part R's | Shorter, or the better word. |
| Twist Allegiance | part R's | `all` and `misplaced` pass by our own reading of the card (number 50 of the engine faults). A slot edit is ignored. |
| Patrician's Scorn | mine | Part R's entry has no `parts` and is refused ("parts must be a nonempty array"), so the card would play as before. The second line has to be there. |
| Zaffai, Thunder Conductor | mine | The damage has the condition too, and doesn't lean on nobody having been chosen. |

37 of the 42 are accepted. Five wait for a word: Mannichi and Reverse the Polarity (`SwitchPowerToughness` until end of turn), Spike Cannibal (`MoveCounters` with `selection: All`), Taniwha (`PhaseOut` with `scope`), Yavimaya Dryad (a found card with `enters_under: TargetPlayer`).

Sycorax Commander is accepted and still has to wait: number 49 of the engine faults. I read its record as part R does.

## Five more (part R's list of 2026-12-31)

Breaching Dragonstorm, Blizzard Brawl, Flayer of the Hatebound, Fend Off and Federation Resupply. Again names only, and mine were committed before I read part R's. **All five say the same rule in both records, and all five are accepted.** Only the form differs:

- Federation Resupply: part R's is the better one. It names the subtypes and nothing else, as the card does.
- Blizzard Brawl: the condition is on the instruction in mine and in the effect in part R's. Both compile to one look as the spell resolves.
