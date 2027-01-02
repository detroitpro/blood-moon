# Known bugs

Every bug we know of and haven't fixed, in one place: [the rules engine](#the-rules-engine), [the table](#the-table) and [other projects](#other-projects). Checked on 2027-01-02 against `eb2ace4b6`.

A bug that isn't fixed right away gets a line here. To fix one, first write a test that shows it. The commit with the fix removes the line.

## The rules engine

33,480 of the 33,517 cards that a paper format allows can be played. These are the ones we know to be wrong in some situation. Most were found by reading the code and the compiled cards, and not in a game. CR is the official Comprehensive Rules.

### In any game

The first comes up most easily. The others are rare.

| # | What goes wrong | Cards | Rule |
| ---: | --- | --- | --- |
| 1 | Life for mana is only offered while you have priority, and not in the middle of a payment. Until then: make the mana first, then cast | Channel, Yavimaya Bloomsage | CR 605.3a |
| 2 | With leave to cast a card that has terms of its own, such as once each turn, the other price for all spells isn't offered | Fist of Suns, Jodah (Archmage Eternal), Leyline of Mutation, Rooftop Storm, Conspiracy Unraveler, Nissa (Worldsoul Speaker), Runeforge Champion | CR 118.9 |
| 3 | The card to copy is chosen when the ability triggers. It should be chosen when it resolves | Assimilation Aegis, with two cards in exile | CR 608.2d |
| 4 | The "if" of the ability is only asked when it triggers, and not again when it resolves | Captain Marvel (Apex Avenger), Squall (Gunblade Duelist) | CR 603.4 |
| 5 | A token can only copy a creature that is still there. One of the group that has died in the meantime should be open to choose too | Twilight Diviner | CR 608.2h |
| 6 | It copies the creature that it enchants when the ability resolves, and not the one that it entered on. Only matters when the Aura moves in between | Infinite Reflection | CR 608.2h |
| 7 | The die is rolled before the four cards are exiled. Who can change the roll should see the cards first | Journey to the Lost City | CR 608.2c |
| 8 | A card that it exiles later in the same turn can't be played with the permission of that turn. Only when it untaps in that turn | Urianger Augurelt | CR 611.2c |
| 9 | Its ability counts as a mana ability. Since the rules of 2026-11-06 it isn't one, because its cost moves a card out of the library, so the others should be able to respond | Charmed Pendant | CR 605.1a |
| 10 | Each player decides and sacrifices before the next one is asked. All should decide first, and then sacrifice at the same time | Worms of the Earth | CR 101.4 |
| 11 | When an effect lets each player return cards from their own graveyard, the controller of the effect counts as the one who put them onto the battlefield | Thelon's Chant, Tourach's Chant, Nature's Wrath, Overburden | their rulings |
| 12 | Of a creature that is gone when the ability resolves, only three kinds of counters are known. A fourth kind gets lost | Denry Klin, Editor in Chief | CR 608.2h |
| 13 | A special form of a keyword, such as hexproof from one color, gives no counter of that form | Kathril, Aspect Warper | its ruling |
| 14 | Where a card asks for any land type, only the five basic ones are offered | Traveler's Cloak, Illusionary Presence, Excavator | CR 205.3i |

### Only with teams

| # | What goes wrong | Cards | Rule |
| ---: | --- | --- | --- |
| 15 | "Another player" means an opponent here. A teammate should count too | Kothophed (Soul Hoarder), Night Dealings, Dog Umbra | CR 102.3 |
| 16 | "You don't control" means an opponent's here, when the same ability also speaks of an opponent or has modes. A teammate's should count too | Mishra (Lost to Phyrexia), Infectious Bite, Omnath (Locus of Creation) | CR 102.3 |

### No card today, but maybe a new one

| # | What goes wrong | Where | Rule |
| ---: | --- | --- | --- |
| 17 | In a card with a target and a later choice, "those creatures" can silently become the target. It should be refused. All 32 such cards are right | `tracked_ref` in `engine/import/move_counts.blood` | CR 608.2c |
| 18 | A Vehicle that isn't a creature has the toughness that is printed on it when an effect asks for it. It should have none. The one card that asks gets around it | `about_object` in `engine/rules/resolve.blood` | CR 208.3 |

**Not in this list:** the 37 cards that stay out on purpose (Conspiracies, cards for ante, cards that are thrown, and the subgame). Nor the places where the code takes a shortcut that we know of, such as a highest number of one million where the rules have no limit. There are 164, each with a comment that says what it leaves out: `git grep "shortcut:" engine`.

## The table

| # | What goes wrong | When |
| ---: | --- | --- |
| 19 | A yes-or-no question that is asked for several cards in turn doesn't say which card it is about | For example Sword-Point Diplomacy and Moonlight Bargain |
| 20 | The options of a choice are called "Mode 1" and "Mode 2" | When a card has two such choices, or when we have no words for an option |

What the table can't do yet, such as touch and phones, is in the plan under [Next steps](PLAN.md#next-steps).

## Other projects

Bugs in software that we use. Nothing goes out before Eric has seen it on a page with proof. Blood and blood-web take no patches from outside, only issues that describe the problem.

### Reports to Blood that wait for Eric

| # | What goes wrong | What it costs us | State |
| ---: | --- | --- | --- |
| 21 | A test that reads a `std.cell.Cell` is never reused, even when nothing has changed. [Draft](upstream/cell-stops-test-reuse.md) | About 3,700 of our 5,000 tests run again each time | Ready. It would be a comment on [#3015](https://github.com/anomalyco/blood/issues/3015), which is about the same problem with other types |
| 22 | A check of one folder keeps none of its results, and nothing says so. [Draft](upstream/partial-check-keeps-nothing.md) | 55 to 92 seconds each time, until we always checked everything | Ready. We found no report of it on 2027-01-02 |
| 23 | A program that `blood run` starts gets the default version of Blood, and not the pinned one. [Draft](upstream/child-gets-default-version.md) | Our tools start Blood in a roundabout way | **Nothing to send.** Somebody reported the same on 2027-01-02: [#15471](https://github.com/anomalyco/blood/issues/15471) |

### Problems in Blood without a report so far

| # | What goes wrong | What it costs us |
| ---: | --- | --- |
| 24 | When an edit cancels a test run, its last line still says `failed=0`. Only the exit status 2 tells that tests were left out | Runs that looked fine and had skipped most tests. `blood run work.main -- tests` notices it now |
| 25 | One long function is analysed on one core, and the time grows faster than its length | The reason for our rule against long functions ([ADR 0010](adr/0010-fast-builds.md)) |
| 26 | A call through a capability writes the clean-up of every temporary value at every way out of the function | Larger programs and longer builds |

### Sent on 2026-12-29

| Report | State on 2027-01-02 |
| --- | --- |
| [Blood 12018](https://github.com/anomalyco/blood/issues/12018): `@derive(Eq)` is slow | Open, no answer yet |
| [blood-web 42](https://github.com/anomalyco/blood-web/pull/42): hand unknown commands to the page | Closed without being taken. They want an issue that describes what we need, without code. Until then we keep our copy in `vendor/blood-web` |
| [ThreeBlood 36](https://github.com/ThreeNativeHQ/threeblood/issues/36): `std.f64.from_bits` gets the wrong type | Closed as done |

### Everything else we looked at

| What | Verdict |
| --- | --- |
| Blood: a derive on a type that mentions `Id<Other>` is handed the whole web of types | Slow at 319 types: 5.1 s for one change instead of 1.6 s ([audit 08](audit/08-phase-0.md)). Needs a small reproduction before we know if it is a defect |
| Blood: JSON derive refuses `Box<T>` | Already reported: [#5627](https://github.com/anomalyco/blood/issues/5627) |
| Blood: JSON derive has no `content` option | A missing feature. `node_table` covers what we need |
| Blood: `@budget` can't raise the JSON derive's limit | Works as documented. [#5979](https://github.com/anomalyco/blood/issues/5979) reports the misleading hint |
| Blood: `blood build` refuses a slice of a `str` as an argument of a service call, `blood check` accepts it | Already reported: [#7543](https://github.com/anomalyco/blood/issues/7543). It needs a layer that holds a `u64`, as ours does |
| Blood: `blood build` refuses a function that `blood check` accepts: "UseUninit: reading from an uninitialized or already-moved slot" | Found in Phase 2, in a generic painter whose closure had `let all = t.list`. Smaller functions got around it. We have no small reproduction, and a dozen reports of `UseUninit` are open, so we don't file it |
| Chrome 158: after an element's class changes, a rule about its child (`.tapped .face`) sometimes keeps applying. `getComputedStyle` shows the old value too | Found in Phase 2, about once in a thousand cards, headless. We put each state on the element it styles. Not Blood's fault; needs a small reproduction |
| `blood-web`: an example fails on 0.0.26 | Not a bug: it targets 0.0.23, and `allow_ffi: true` fixes it |
| ThreeBlood: large images are scrambled when an output pass runs | They have replaced that code since `23c7011`. Nothing to report |
| Blood: storing a value of a generic type in a loop is refused as "cannot mutate … through an immutable borrow" | Fixed in 0.0.26: the hint now names `std.Storable` ([#967](https://github.com/anomalyco/blood/issues/967)) |
| Blood: a `for` over a local inside `defer` is refused as "cannot mutate `p` while iterating over it" when a `?` follows. Nothing changes `p`: `let p = make(); defer { for c in p.list { say(c) } }; risky()?` | Already reported: [#7032](https://github.com/anomalyco/blood/issues/7032). The same loop in a function that `defer` calls is accepted |
| Blood: `fork` can't take ownership of a value, not even of a list made for it in a loop | Works as documented: send it through a channel. An example in the guide would help |
