# Working on the rules engine

For anyone, person or agent, who adds rules. First read [AGENTS.md](../AGENTS.md), then [the map](PLAN.md#the-map-what-every-other-card-needs) for the part you work on. The goal is every card of Magic, and an engine that is right and fast.

## How it fits together

| Where | What |
| --- | --- |
| [`engine/cards`](../engine/cards) | What cards can say, as data: `Effect`, `Amount` (how many), `Condition` (if), `Filter` and `Test` (which ones), `Ref` (who or what), `Trigger`, `Static`, `Ability`. The book holds all of them |
| [`engine/import`](../engine/import) | Reads phase's JSON record of a card into that. What it doesn't know is refused with a name: `fail Unsupported { what: "..." }` |
| [`engine/records`](../engine/records) | One card record as a flat list of numbers. The importer asks a record a thousand small questions, and half of a whole random game was spent on them. `n.says("Word")` answers at once whether a word is anywhere inside: ask it before anything that walks through a card. |
| [`engine/reader`](../engine/reader) | Reads a card's own text where phase couldn't, and writes phase's kind of record. It has to understand the whole line, or it leaves it. `lab read CARDS.json` compares it with every part that phase did read |
| [`engine/state`](../engine/state) | The game, and `commit(mut s, change)`: the only way to change it. Which card an object is stays private in `identity.blood`, because of face-down cards: ask it, and never keep a card's number yourself |
| [`engine/rules`](../engine/rules) | What it all means. The only package that decides anything |
| [`engine/replay`](../engine/replay) | Plays phase's recorded games on our engine and compares the boards |
| [`engine/bots`](../engine/bots) | Made-up cards and random players for tests |

**The importer, by file:** `steps` (how a text is read), `which` (filters, targets, "it"), `numbers`, `conditions`, `effects`, `moves`, `tokens`, `permanents` (abilities, triggers, static abilities, entering), `import` (the card itself, costs, keywords). Each part of the plan has a file for its own effects: `casting`, `changes`, `mechanics`, `paying`, `copying`, `players`.

**A rule asks, and runs again.** When a player has to decide, a rule says `Ask.next() ?? fail Paused { question: ... }`. The game then goes back to the last safe point, and runs the rule again when the answer is there ([ADR 0001](adr/0001-rules-engine-shape.md)). So a rule may only depend on the state and on the answers.

## Rules for the code

- **General, not card by card.** Add a word that works wherever it can stand. Never look at a card's name or its text.
- **Refuse what you don't fully play.** `only(n, "what", "|field|field|")?` lists the fields you read, so a new one is refused. A card that plays wrongly is worse than one that is refused. The number of cards may only go up, and no card may get lost on the way: `refused.txt` has the names that don't play, and `count` refuses a name that isn't in it. On 2026-12-31 a landing won eight cards and lost one, and the number alone didn't show it.
- **A card may only speak of what is there.** The importer looks over every compiled card and refuses "it" in a trigger about nobody, a player where an object belongs, a third target of two, "that much" where there is no number, X without an {X}, and so on ([`lost_references.blood`](../engine/import/lost_references.blood)). The walk comes from the types (`@derive(Parts)`), so a new effect is looked at without a line from you. Add one to `leaves` when a later step can speak of its result, and to `role` when the name of a field isn't `who` or `what`. `lab why CARDS.json` shows these cards with "speaks of". Such a card has a wrong record, or a word that the importer reads as something else, or shows a gap in those tables: look before you add to a table.
- **Cite the rule:** `(CR 608.2h)`. A simplification gets a comment that starts with `shortcut:` and says what is left out.
- **Look first, write later.** Every `commit` throws away what was worked out about the board. A loop that looks and commits in turns took 21 seconds for 8,192 tokens. Collect everything, then commit.
- **Never walk the whole board for each thing on the board.** Find the few permanents that matter once, as `givers` does.
- **Don't build or clone a `Resolving` in code that runs for the whole board.** It is a large record. One clone in the layers made every answer 15% slower. `bench speed` shows such a thing.
- **A keyword costs one of 64 bits.** A word that is only ever printed on a card belongs into `Mark`.
- **Keep what every card has small:** `Do`, `Object`, `Printed`, `Ability`. Rare facts go into `Rare`.
- **Keep the cost of unused mechanics out of common paths.** When adding rare state, check what an ordinary game pays to allocate, clear and copy it at every checkpoint.
- **Keep rules data within its native size budget.** An inline payload may use up to 36 bytes in `Effect`, 24 in `Amount`, and 16 in `Test` or `Condition`. The full values, with tags and padding, are capped at 40, 28, 20 and 20 bytes respectively. A `Do` may use up to 56 bytes. Store larger payloads in the book's node table and give the variant a typed ID, as with cast offers and token copies.
- New code for a part goes into a file of its own in `engine/rules` too, and gets one line in the big `match`. That keeps merges easy and builds fast: no function grows beyond 300 lines ([ADR 0010](adr/0010-fast-builds.md)).
- Everything new that a player must not see is hidden in [`engine/seat`](../engine/seat), and has a test.
- A new kind of question needs a widget: `blood check` shows every place in `apps/table_ui`, `apps/duel` and `engine` that has to know it. Reuse a question when one fits.
- When the state changes its shape, raise `FORMAT` in `engine/game`.

## Blood, learned the hard way

- `blood check` doesn't find everything that `blood build` refuses. Build before you believe it.
- `.Name` for an enum needs a type that is known. `let xs: Vec<T> = []` needs the type.
- A name bound with `is .Some(x)` in a match guard can't be used in the arm.
- `try` handles one kind of failure. A list that was moved needs `.clone()` before.
- Methods of a `priv` struct can't be called from another file. Leave `priv` out there.
- `let found = for x in xs { if ... { break true } } else { false }` is what the linter wants.
- Never put `Vec<Self>` into an enum. No `Vec` in anything that is `Copy`.

## Tests from the official rules

Use `bots.position` with `hand`, `field`, `grave` and `library` placements to start a small game with `Game.at`. Each placement gets an object number in order, with the first player before the second. Use `bots.cast`, `aim`, `attack`, `block` and `resolve` to answer game questions. Check the question before answering a choice that the rule gives a particular player. `bots.look` reads the current characteristics. For hidden information, use `seat.Eye` to check what that player can see.

`Question.seat()` identifies the player whose choice the rules are processing. `Game.asked_by()` identifies who may answer, including when one person controls another player. `bots.answer` submits as that person.

Keep the examples in [engine/rulebook](../engine/rulebook). Record the rule number and outcome in the [example audit](audit/12-rule-examples.md).

`lab storm dist/cards.json FROM TO pairs SEATS` checks three games per pair of mechanics in the given range. Use a single pair number and the same seat count to reproduce an anomaly. The log includes the seed of each game.

`lab storm dist/cards.json FROM TO known check casts` writes the names of the faces actually cast to standard output. The game log goes to standard error. `lab cover dist/cards.json FACES FROM TO` takes a priority list with one printed face name per line and tries the selected range in checked games with mana, targets and cast permissions already available. Each output row gives the list index, face and result. Try the same index and list to reproduce a finding.

After a landing, get the supported face names with `lab cards dist/cards.json`. Remove names already seen in recordings or checked storms and names with a completed `lab cover` result. Pass the remaining list to `lab cover` from index zero through its length. Keep the result rows with the evidence for the next landing. `cast` confirms a completed announcement. `land is played` and `battlefield face` identify entries that have no cast to verify.

## What we check against

The printed text, the Comprehensive Rules and the official rulings. Phase isn't the reference any more ([ADR 0009](adr/0009-what-we-check-against.md)): its recorded games stay as a check that nothing gets worse, and new recordings aren't needed for a new card.

## Cards that phase reads wrongly

Phase marks a card whose text it reads wrongly with `metadata.confirmed_misparse`, and doesn't count it as supported. Its list with the sentence for each card is `crates/phase-ast/data/confirmed-misparses.toml` in the reference clone. The list comes from a check by models and is right about five times in six. Nothing on our side shows such a mistake: a recorded game agrees, because phase makes the same one.

Until 2026-12-30 we overlooked the mark. `cards.misread` in `ratchet.txt` counts the cards that play from such a record and that nobody has looked at. It can only get smaller. A card leaves the count in one of two ways:

- a record of our own in `engine/reader/written/accepted.json`, with `"correct": true` on the part that was wrong and two writers who agree;
- a line in `engine/reader/written/checked.json` that says why it plays right all the same: `{"Card": "reason with the rule number"}`.

Phase's file has the cards with aftermath only up to their first half. Such a card gets the other half from a record of ours: [a second half that the card file leaves out](../engine/reader/WRITING.md#a-second-half-that-the-card-file-leaves-out).

## The importer drops nothing without a word

A field or a word that the importer doesn't know is refused, and the card doesn't play. Two things keep it that way:

- Every reader lists the fields it knows (`only` in `engine/import`), refuses a word it doesn't expect, and never lets a default stand for "I don't know": `number_in` and `fixed` refuse what isn't a number. [`shape.blood`](../engine/import/shape.blood) looks at the whole card once before that. It knows which fields each word can have, and what phase writes twice has to be the same both times.
- `lab phrases dist/cards.json 0 200` is a dictionary: the phrases that most cards share, what the engine makes of each, and how many cards have another form. A mistake that a whole group shares shows there and nowhere else. `lab phrases dist/cards.json NAMES.txt` is for reading single cards: each ability next to its form. `=` is a form that at least 15 cards and nearly all with these words have, `!` is one to read, and `?` doesn't compile alone. A value with a `?` is nowhere on the card, and `LACKS` lists what the sentence says and the form doesn't. A condition of a trigger is "asked once" or "asked twice" (CR 603.4).
- `lab missing dist/cards.json` lists every sentence with a number, a type, a colour, a keyword or a word such as "may", "another" or "opponent" that is nowhere in the compiled card. Most of them say it in another way ("for each basic land type" is `Domain`). On 2027-01-01 it listed 1,468 sentences. Those that no known form explains were read, and none was wrong. Run it after a new set and read what is new.
- Reading a random sample says how many cards are still wrong. On 2027-01-01 we read 258 cards next to their compiled form: 2 were wrong, and one more only in team games. Look for the group before you correct the card: one of the two stood for 26 cards, because the records have one word for "for the first time each turn" and "only once each turn".
- Then compare one kind of wording over all cards, because a person reads past it. On 2027-01-01 that was: the same sentence on two cards, who draws, discards, sacrifices or loses life, how long something lasts, what "if" asks and when, "target" and "up to", "all" and "each", "you don't control", 2,546 tokens, and the costs of 8,500 abilities. It found 14 more cards, nearly all of them with a target that the text doesn't name or an "if" that was asked too late. The importer refuses the first kind now: `aims_as_said`.
- `lab link dist/cards.json` compiles every card alone, puts it into a book behind others and compares that with reading it there. Random games take their cards this way ([ADR 0011](adr/0011-cards-read-once.md)), and `count` runs it.
- `lab drops dist/cards.json` finds what still slips through. It takes every record that we play, changes one field, word, number, flag or list at a time into something nobody knows, and prints each change that the importer accepts: `same` when it never looked there, `other` when it took the unknown for something it knows. A place is `owner.field`, with a card for an example. `lab drops dist/cards.json PART OF` does one part of the cards, so that several can run side by side.

The last six lines count the places, one for each kind of change. They can only get smaller. On 2026-12-31, over all cards: 15 of 4,905 places take an extra field, 139 of 12,253 an unknown value, 28 of 1,892 an unknown word, 18 of 273 another number, 24 of 196 the other flag, and none of 160 a longer list.

What is left was read once. Most of it is a second copy of something we do read (an ability next to its keyword, the size of a token that has a name), or an id that phase fills in during a game. After a new kind of record, run it for the cards you added and read what is new.

## The pages that a landing updates

[The page about speed](performance.html) is made from two tables, [`performance.tsv`](performance.tsv) and [`builds.tsv`](builds.tsv), and three documents say how many cards we play. A landing adds its measurements and then writes them all. Run them in this order. A row is refused when a field is missing or isn't a number.

```sh
blood run pages.main -- speed < ROW       # one more row in performance.tsv. ROW is what `speed point NAME` of the workbench prints
blood run work.main -- builds             # measures the builds
blood run pages.main -- builds            # one more row in builds.tsv, from the log of that measurement
blood run pages.main -- map < MAP         # how many cards still need each part of the plan. MAP is what `map` of the workbench prints
blood run work.main -- pages              # the page, and the count of cards in PLAN.md, plan.html and audit/09-engine.md
```

The page's text and look are in [`performance.template.html`](../apps/pages/performance.template.html), and the labels of its charts in [`performance.marks.json`](../apps/pages/performance.marks.json). The count needs no workbench: it is the cards that Vintage or Commander know in phase's file, without the names in [`refused.txt`](../refused.txt).

## The workbench

`blood run bench.main` in [`apps/bench`](../apps/bench). Run it from the top of your own checkout. Without arguments it lists everything.

It needs a folder that can't be in the repository, because it holds card texts: `games/`, `work/`, `legal.txt`, `ranks.json`, `rulings.jsonl`, `unread-legal.txt` and phase's recorder as `recorder.bin`. The environment variable `MOON_BENCH` names it. Each checkout has a folder of its own in there, `work/NAME`.

```sh
blood run bench.main -- setup NAME              # once
blood run bench.main -- map mana                # what the cards of a part still need, and the most played ones
blood run bench.main -- reasons -p mana 40      # why the importer refuses them: the most common reasons, with cards
blood run bench.main -- top 40                  # how many of the most played cards work, and the most played ones that don't
blood run bench.main -- card "Cavern of Souls"  # text, rulings, and phase's record
blood run bench.main -- why "Cavern of Souls"   # why we refuse it
blood run bench.main -- build                   # after each change
blood run bench.main -- new                     # the cards you have won
blood run bench.main -- record                  # games with them on phase's engine, replayed on ours
blood run bench.main -- look GAME STEP          # what happened there
blood run bench.main -- storm known             # crashes, stuck questions, slow answers
blood run bench.main -- speed                   # one answer before and now, and what takes more time
blood run bench.main -- cost [known]            # instructions per answer by function, compared with your base
blood run bench.main -- same                    # random games that go another way than on your base
blood run bench.main -- clock [storm|play]      # is it faster on the clock? This decides
blood run bench.main -- large                   # thousands of tokens, attackers and abilities, before and now
blood run bench.main -- pair BUILD BUILD...     # which of several builds made it slower
blood run bench.main -- old [REASON]            # recorded games: none may get worse, unless its line fits REASON
blood run bench.main -- done                    # everything, before you report
```

Below, `bench build` stands for `blood run bench.main -- build`, and so on.

`bench speed` samples both builds with `blood profile`. Where the kernel doesn't allow `perf`, set `PROF_DIR` to a folder with `libprof.so`, which `sh tools/prof/build.sh` makes in a checkout of Blood. Without either it prints the times and says what is missing.

After `bench build`, `bench speed point NAME` prints a tab-separated row for the speed chart and changes no file of the repository. The fields are the name, fastest nanoseconds per answer, ratio to the fixed `ba3b098` build, allocations per answer, and three times in milliseconds: until 8,192 Squirrels are there, for the whole combat of 1,000 attackers and 1,000 blockers, and to resolve 1,000 abilities on the stack.

It plays 200 pairs of 200 games in changing order and takes the median of their ratios. Allocations come from `blood profile`. The large boards run three times on both builds. Each of the three times is the ratio of the fastest runs, times what the row `ba3b098` in [performance.tsv](performance.tsv) says, so a slow machine doesn't move the chart. The fixed build is `work/p/lab.ba3b098` in the folder of the workbench.

On Linux x86-64, a nightly run on GitHub ([`speed.yml`](../.github/workflows/speed.yml)) also uses Callgrind to count instructions in the lab executable during the 60 fixed games. The count excludes shared-library instructions and rounds down to 100,000 instructions to absorb small differences in process startup. Up to half a percent above the best value still passes, because the compiler folds other functions together after each change. The best value stays, so that small steps don't add up. It does not need kernel performance counters. To run the same check locally, set `MOON_CALLGRIND` to the path to `valgrind` and run `blood run work.main -- count`. The limits belong to LLVM 21: with `--lto thin` the linker does the last part of compiling, and the code of LLVM 18 needed up to 2 % more instructions for the same games. The check refuses a build of another version, and the nightly run brings 21 along.

### Does every rule still work as before?

`bench same [GAMES [FROM]]` plays the same random games on your base and on your build, 2,000 without a number, with cards that both play and whose written record is the same. Each game has a fingerprint. Where it differs, a rule works differently now, and the command says at which step, what both builds did there, and which card it is about. Look at each card. When the new way is right, write a line `CARD | why` into `same-ok.txt` in your folder of the workbench. The command ends with 1 as long as a card has no reason, and when a build crashed.

The base reads the written records of the commit it was built from, which `bench setup` and `bench base` write down. So do `bench base` right after you merged `main`, and not in the middle of your work.

`bench old` replays all recorded games and names those that got worse. With a regular expression behind it, for example `bench old "Made Bear|a limited choice"`, it ends with 1 when the line of such a game doesn't fit. A replay that crashed needs a reason too. `bench old ""` allows nothing.

### When the instruction count rises

Run `bench base` on your starting revision once, then `bench build` on your change. Set `MOON_CALLGRIND` to the path of `valgrind` (and `VALGRIND_LIB` to its `libexec/valgrind` folder, when Valgrind is only unpacked and not installed), and run `bench cost` to see the change in instructions per answer for each function. It uses the debug information in both release builds to attribute inlined instructions to their source functions, and also shows the totals for the functions the compiler emitted. Start with the largest positive rows in the source report. If the answer count differs, check whether the two builds are playing the same games before interpreting the figures.

- If a new rule does work on every priority pass or state-based check, use the card book's existing capability flags to skip it when no card in the game can use it. Add a flag when compiling the rule if there is no suitable one already.
- If a new check scans the same zone for each candidate, collect the relevant sources once per question and pass them to the check. Keep the list in rule order so choices and answers stay the same.
- If a checkpoint copies new fields on every answer, group rarely used lists under the existing state-copy hint. Set it when a list becomes live and restore it when loading a save. Copy in both directions so taking back a partial announcement also clears those lists.

Run `bench cost` again after the fix. If the compiler moved work between functions, compare the attributed rows and the total. Confirm the change with `bench old` and the full tests.

The count is only the early alarm, and the clock decides. `bench clock` plays the same games on both builds in 21 pairs, in changing order, and compares each pair by the processor time that the lab itself used. It ends with 0 when the pair in the middle needs at most 99 % of the time and three pairs of four need less than all of it, and then more instructions may land. The commit says the line it printed. Without a word it plays the random games of the second limit, and with `play` the ordinary ones. Until 2027-01-01 the fastest run of seven decided. With other jobs on the machine that called one build 15 % faster than itself, in one of eight tries.

`bench large` does the same with the three large boards. It ends with 1 when one of them takes more than half as much again and more than 5 ms longer, also when it is measured again. `bench pair BUILD BUILD...` plays for 55 seconds on any number of builds in shuffled turns and compares them with the first one. Use it to find the landing that made something slower.

`bench cost known` compares the known-card workload used by the second ratchet. It plays the same seeded 16 games with two players and 16 with four. The catalogue key list fixes the pool sampled from known cards so teaching the importer a new card cannot reshuffle these decks. Callgrind counts the lab's instructions while answering questions. The ratchet divides by the number of answers and rounds down to 100 instructions per answer, with the same half-percent tolerance. [Catalogue key list](../apps/house_rules/storm-card-keys.txt)

### Large crowds and the server

Three more kinds of limits are in `ratchet.txt`, and `blood run work.main -- count` measures them. They come out the same in every run.

| | What is counted | Command |
| --- | --- | --- |
| `engine.crowd_instructions` | Eight crowds of 1,000. Permanents that all look at each other need many times more | `lab crowd-work` |
| `server.instructions_per_answer` | What a worker of the server does for one answer: the engine, the save, and what each player may see | `lab serve-work` |
| `server.allocations_per_100_answers`, `server.bytes_saved_per_answer`, `server.bytes_told_per_answer` | Memory, the database and the network for the same answers | `lab serve-work` |

The two with instructions need `MOON_CALLGRIND`. `lab growth` compares times and not counts: four times the board may take 7 times as long. With that it covers what instructions don't show, such as boards that are too large for the caches.

The whole server over real connections is measured by `blood run work.main -- load` ([`apps/load`](../apps/load)). Do it after a change to `apps/server`, `apps/duel` or `packages/rooms*`. GitHub does it every night. It has no limit for the speed, because that depends on the machine, and it fails when a good answer is refused.

The official rules are in `rules.txt` in the folder of the workbench, and phase's source is in `~/projects/reference/phase`.

The recorder also takes `--commander` after the names file. It deals four 100-card decks with one commander each and writes each designation, command zone, cast count and commander damage. Use a broad list from `lab cards` so the recorder can find enough legal cards in a commander's colour identity. `--turn-limit N` caps the recorded prefix at N individual turns. `lab replay CARDS.json GAMES all` reads these games and older recordings.
### Invariant checks in storm

Run the lab with `storm dist/cards.json 0 500 known check 3` to check a range of three-player games. Omit `check` for the normal storm. The checker samples the board every tenth answer, checks mana across step boundaries, and plays a restored save alongside the original game. It also pairs some seeds from the opening hand and compares a seat's view after swapping another player's private cards. A reported anomaly includes the game seed and answer number. Checked games are also cut off once the battlefield and stack together reach 300 objects.

Add `offers` to try the answers to sampled play, target, number and payment questions. Each answer gets a twin made from the same save. The lab follows an announcement through payment or checks that it can be taken back. The summary counts tested plays, alternate answers and reversals.

Run `lab stress dist/cards.json offers` to use the offer checker on four-player boards. It tries all offers from each seat with a thousand creatures in play and again with a thousand abilities on the stack. The checks report which seat and position supplied an invalid offer.

### Supplementary decks

`Game.archenemy` takes the archenemy's seat and a scheme deck. `Game.planechase`
takes one communal planar deck or one deck per seat. Put the top card last when
passing preshuffled decks. `Game.vanguard` takes one vanguard per seat and reads
its hand and life modifiers from the book. Hidden supplementary decks are
private state. The command-zone view includes face-up cards, and a rule can
explicitly reveal a card to everyone.

Add `archenemy`, `planechase`, `personal-planar`, or `vanguard` to a storm
with two to six seats. With `check`, the storm also checks deck privacy and
save and restore in those formats. Phase has built-in default Archenemy and
communal Planechase formats for the recorder. The Phase export leaves paper
card legalities empty for these variants, so the importer checks printing sets
to identify the paper cards. Paper Vanguard uses `PVAN`, and its twenty-life
and seven-card starting values use the signed modifiers on those printings.

Sticker sheets and Attraction decks belong to every format, also Commander. Give
them to `Setup` as `sheets` and `attractions`, one list per seat, and set
`limited` for a limited game. `Setup.extras_problem` says whose lists break the
deck rules: ten or more different ones, or in limited play up to three sheets
and at least three Attractions. The engine picks three of each player's sheets
at random and shuffles the Attractions. A player without them can play the same
cards, and the parts about stickers and Attractions do nothing. The lights of an
Attraction differ between its printings, and the card data has none. The importer
knows one printing of each, and `Book.with_lights` makes another one. Add
`unfinity` to a storm to give everybody both.

## One group of cards, from start to end

1. **Pick words** from `top`: the most played cards first. Then from `map` and `reasons`: what unlocks many cards. Late in a part a card is refused for one of hundreds of small reasons. Then take 20 to 60 of them together, with one round of checks. Read a few cards that use them, with their rulings.
2. **Write** the data, the importer and the rule, and a test for the rule with made-up cards. Name it as a sentence.
3. **`record`** at least 100 games with the new cards. **Look at every difference.** Somebody is wrong: the rulings and the official rules decide who, not phase.
   - We are wrong: fix it, and test it.
   - Phase is wrong: add the card to `oracle/recorder/phase-is-wrong.txt` with what goes wrong, in one sentence without card text.
   - Phase only asks in another order, or in another way: translate it in `engine/replay`.
4. **`storm`** and `storm known`: no crash, no stuck question, no answer over 16 ms on a normal board.
5. **`old`**: no recorded game may get worse.
6. **Commit** each group on its own, with a message that says what can be played now.

## Before you report

- **Run the four size tests before you send a round:** `blood test engine/cards/layout_tests.blood engine/state/state_tests.blood engine/rules/ask_size_tests.blood engine/rules/way_ranges_tests.blood`. A record that grew over its limit cost every answer, and was found only after ten rounds were joined.
- **Every recorded game that disagrees has one of three names:** our mistake, phase's mistake (with the rule it breaks), or the replay's (the two engines were asked in another order, or paid with other mana). "Unresolved" isn't one of them. Fix ours, or refuse the card again. Phase's go into `oracle/recorder/phase-is-wrong.txt`, one line per card.
- **An older mistake of ours that you meet is yours to fix,** also when the card isn't one of yours. If it is too big, say so on top of the report.
- **Look for an idea before you add it.** Two parts once built "enters with counters" at the same time. `git log origin/main` and a search in `engine/cards` show what came in.
- Your branch is merged with its commits, so you can go on with it: `git fetch`, then `git merge origin/main` before the next piece.
- Wait for your commands. A turn that ends while something still runs counts as a report.
