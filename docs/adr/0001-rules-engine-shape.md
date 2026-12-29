# 0001: The shape of the rules engine

**Status: accepted** by Eric, 2026-12-29.

**Scope, decided by Eric:** the rules engine is the only part of phase we port. No computer opponent. Everything around the engine is our own design.

## The idea

Write rules as straight-line Blood functions that **ask** when a player must decide. When there is no answer yet, the function stops. When the answer arrives, we go back to the last safe point and run it again with the answers so far.

```blood
.MayPayLife { life, then } => {
    if yes(who, "pay life")? {                      // may stop here for days
        model.commit(mut s, .Life { player: who, by: 0 - life })
        run_all(then, who, mut s)?
    }
}
```

Phase can't write it that way. In Rust it stores "what is left to do" as data: 30 kinds of paused work, 54 `pending_*` fields, and about 24,000 production lines in the five files that mostly handle pausing and answers.

## Is Blood a good fit?

Yes, mainly because of its effect system. Blood is not a purely functional language: it has mutable locals, and values are changed in place by their one owner. What it offers is a functional *design* with the compiler checking it.

| Blood feature | What it gives a rules engine | Does Rust have it? |
| --- | --- | --- |
| `needs { Ask }` in a signature | You can see, and the compiler checks, which rules may ask a player | No |
| Swappable layers | The same rule runs with a real player, a recording, or a test | Only by passing extra parameters everywhere |
| `caps: []` | No clock, network or system randomness in the engine. Same game, same answers, same result | No |
| `linear` types | A trigger that was found must be handled. Forgetting it doesn't compile | No. Rust can only warn |
| Borrow by default | A function that reads the board can't change it | Yes |
| Exhaustive `match`, private fields | A new zone or effect must be handled everywhere; only one package changes the game | Yes |
| Random tests that shrink, a model checker, cached results | A failing game is cut down to the smallest one | Through add-on libraries |

**Where Blood doesn't help**

- A function that captures values or asks questions can't be stored. So cards can't be functions; they are data that the engine interprets.
- Some large types compile slowly: an enum with `Vec<Self>` in its variants ([why](../upstream/derive-eq-vec-self.md)). Our effects hold places in a table instead, so they aren't recursive at all.
- The model checker works on small models, such as who has priority. It can't prove the whole game correct. Replaying phase's games is still the main check.
- It is a young language that changes almost daily.

## What was tested

One small engine was written twice, once in each design: draw, discard, pay life, "each player", a land that asks as it enters, and a replacement for drawing. Blood 0.0.26, 400-card board, release build. The code is in `~/projects/reference/blood-moon-spikes/rules-architecture/`.

| Test | Result |
| --- | --- |
| 400 random effects with random answers, both designs | Same questions and same board at every step |
| 200 more, saved to JSON and loaded at every question | Same result |
| A planted bug | Found, and cut down to six random choices |
| Cost of one answer | About 0.1 ms by re-running, nearly all of it copying the board. Under 0.001 ms with a stack of paused work |
| 50 questions inside one effect | 5.5 ms in total |
| Code for the rules, without comments | 90 lines against 121 |
| Adding one effect that asks | 6 lines in one place, against 19 lines in four places |
| Recalculating all 400 cards from scratch with 60 lasting effects | 0.012 ms. The model is simple: no dependencies between effects |
| Priority with 2 to 4 players and up to six spells | **Proved** for all cases: every turn ends, nobody is skipped |
| Priority with a planted mistake | Found, with a four-step example |
| Six mistakes the compiler should refuse | All six refused: changing the game outside `commit`, a read that writes, asking without saying so, using the clock, forgetting a zone, forgetting a trigger |

Re-running costs more per answer. People answer a few times a minute, so they won't notice, but performance is a feature here, and nearly all of that cost is avoidable: the test copied every card's name and rules text with the board. See rule 8.

## Eight rules for the code

1. **One package owns the game state.** The only way to change it is `commit(change)`. Replacement effects, triggers and the event log all have one place to look.
2. **Rules ask; they never store what is left to do.**
3. **What a card is right now is always recalculated**, never stored. Phase keeps it on the card and tracks when it is out of date.
4. **Cards are data**, in our own small set of effects, grouped by rules section.
5. **Only one package knows phase's card format.** It translates phase's records into our effects. Phase's 244 effect types never reach the rules.
6. **A question carries its legal answers.** One function checks every answer from every player. Phase has 16 separate guard files.
7. **What a player may see is its own type**, `SeatView`, and nothing else can be sent.
8. **The board holds numbers, not text.** Names, rules text and printed values live once in a shared, read-only card table. A card on the board points into it. Copying the board is then copying a small block of memory: 0.08 µs for 400 cards in [Phase 0 test 5](../audit/08-phase-0.md), against about 95 µs with text.

## The outside of the engine

Five functions. "What do you want to do now?" is a question like any other, so there is one way in.

```blood
pub fn new(setup: Setup, seed: u64) -> Game
pub fn view(g: Game, seat: Seat) -> SeatView          // includes the question, if it is yours
pub fn answer(mut g: Game, seat: Seat, a: Answer) fails { Refused }
pub fn save(g: Game) -> Vec<u8>
pub fn load(bytes: [u8]) -> Game fails { BadSave }
```

The safe point is every moment a player gets priority. A save is that state plus the answers since. Undo since the safe point means dropping answers, and so does taking back an illegal cast, which the rules require. Going further back needs an older save.

## The project

```
engine/
  state/      the game as data, and commit
  cards/      our effects as data
  rules/      one folder per part of the Comprehensive Rules:
              turn, casting, stack, combat, layers, triggers, replacement, state_based
  seat/       what one player may see
  game/       the five functions above; asking, stopping, re-running
  import/     phase's card records to our effects
  replay/     phase's recorded games to our answers, and the comparison
oracle/       the Rust recorder
```

`state` depends on nothing. `game` is the only package that apps use. `import` and `replay` are the only ones that know phase exists.

## What this costs

- **Comparing with phase gets harder.** We won't ask in exactly the same steps, so `replay` must translate phase's recorded actions into our answers. We compare the board whenever a player has priority, and in mid-effect only where both ask the same thing. This is the biggest open risk, so it is tried on the first 100 games before we write more rules.
- **A rules update can change a paused effect.** Each answer is saved with its question. If the questions differ after an update, the game goes back to the last safe point and asks again.
- **Rules must give the same result every time.** `caps: []` and ordered maps take care of most of this. Shuffles use a generator stored in the state.

## Not tested

- Casting with mana payment, combat, triggers and real layer dependencies in this design.
- Treating priority as a question. The tests start effects directly.
- Finding legal plays by trying a rule on a copy of the game. At about 0.1 ms per copy, 50 candidates should take about 5 ms (estimated).

## Alternatives

| Option | Why not |
| --- | --- |
| Phase's design, cleaned up: one stack of paused work | Works, and stays the fallback. Every effect that asks needs its own saved form and its own way back |
| Pause the running function itself, using browser features | Corrupted memory with overlapping calls ([audit 07](../audit/07-3d-and-browser.md)), and a paused function can't be saved to disk |
| Cards as Blood functions | At most 14 ns faster per card in [Phase 0](../audit/08-phase-0.md#how-should-cards-be-stored), slow to compile, and every card fix needs a release |

## What changed while building it (2026-12-29)

Both changes came out of the performance reviews ([audit 09](../audit/09-engine.md#the-performance-reviews)). The eight rules still stand.

- **A rule takes the next answer instead of asking a question.** The service is `fn next() -> Option<Answer>`. A rule writes `Ask.next() ?? fail Paused { question: ... }`, so it works out the choices only when nobody has answered yet. A loaded save has its answers checked again, because rules trust them.
- **Current values are remembered for each version of the board, outside the game.** Rule 3 still holds: they are never part of the game, a save or a comparison. The first question after the board changed works out every permanent, layer by layer, and later ones read. No rule can forget to refresh them. A test compares them with fresh ones during random games.
