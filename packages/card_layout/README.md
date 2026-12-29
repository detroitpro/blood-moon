# card_layout

Works out where cards go: rows that shrink to fit, hands held as a fan, and piles. It knows nothing about games and draws nothing. You get numbers, for HTML, a canvas or 3D.

## Install

```sh
blood toolchain use 0.0.26
blood pkg add github:detroitpro/blood-moon@v0.1.1 --path packages/card_layout
```

## Example

```blood
let table = card_layout.Area { x: 0.0, y: 0.0, width: 900.0, height: 300.0 }
let places = Vec.filled(5, card_layout.Place { x: 0.0, y: 0.0, width: 0.0, height: 0.0, rotation: 0.0, z: 0 })
// Two rows: three cards, the last one lying on its side, and two cards.
let fit = card_layout.rows(table, .{ max_height: 140.0, min_height: 40.0 }, [3, 5], [false, false, true, false, false], 0, mut places)
assert fit.card_height > 130.0 && !fit.crowded
assert places[2].rotation == 90.0

// Which card is nearest to the pointer?
assert card_layout.nearest(places, places[4].x + 3.0, places[4].y) == .Some(4)

// A hand of the same five cards. They leave room at x = 450 for the card you hold.
let hand = card_layout.Area { x: 0.0, y: 320.0, width: 900.0, height: 180.0 }
let style = card_layout.FanStyle { card_width: 100.0, card_height: 140.0, max_step: 70.0 }
card_layout.fan(hand, style, 5, .Some(.{ at: 450.0, width: 60.0 }), 10, mut places)
assert card_layout.fan_slot(hand, style, 5, 890.0) == 5
```

A place is the centre of a card, its size before it's turned, its rotation in degrees, and `z`: higher is in front. y grows downwards. Every function fills a slice that you own, so nothing is allocated.

| Call | What it does |
| --- | --- |
| `rows` | One card size for all rows. Long rows break into lines, cards shrink down to `min_height`, and then they overlap |
| `fan`, `fan_slot` | A hand, and where a card goes that is dropped into it |
| `pile` | A stack that shows its thickness |
| `nearest`, `Area.contains` | For the pointer and the keyboard |

## Speed

130 cards in rows take a few microseconds. [`examples/card_bench`](../../examples/card_bench/layout.blood) measures it.

## Limits

- It gives positions, not movements. [`card_stage`](../card_stage) eases cards from one to the next.
- All cards of one call to `rows` have the same size.

## Licence

MIT, in [LICENSE](../LICENSE).
