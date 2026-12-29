# rand_compat

The same random numbers as Rust's `rand` 0.9 with `ChaCha20Rng`. Use it to replay something a Rust program recorded, such as a game, from its seed.

## Install

```sh
blood toolchain use 0.0.26
blood pkg add github:detroitpro/blood-moon@v0.1.1 --path packages/rand_compat
```

## Example

```blood
let deck: Vec<u32> = [card for card in 1..=60u32]
let r = rand_compat.Rng.new(42)        // ChaCha20Rng::seed_from_u64(42)
r.shuffle(mut deck)                    // deck.shuffle(&mut rng)
let die = r.between(1, 20)             // rng.random_range(1..=20)
let coin = r.flip()                    // rng.random_bool(0.5)
let saved = r.position()               // rng.get_word_pos()
let again = rand_compat.Rng.resume(42, saved)
assert again.u32() == r.u32()
```

`below` and `between` match `random_range` for `u8`, `u16` and `u32`, and for `usize` below 2^32. `below_u64` matches it for `u64`.

## How it was tested

Against numbers printed by the Rust crates: 2,000 shuffled decks, and every kind of draw mixed together. A new generator and a 100-card shuffle take about 0.36 µs, against 0.35 µs in Rust.

## Limits

- Not here yet: `choose_multiple`, floats, other generators.
- The numbers are only as secret as the seed. Don't use it for keys.

## Licence

MIT, in [LICENSE](LICENSE). Ported from the Rust crates `rand` and `rand_core`, whose notice is in it.

Ported from `rand` and `rand_core` 0.9.5, which are MIT or Apache-2.0.
