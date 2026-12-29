//! Prints what Rust's `rand` 0.9 does with phase's generator, for the tests of `packages/rand_compat`.
//! `cargo run --release`, then copy the numbers.
use rand::{seq::SliceRandom, Rng, SeedableRng};
use rand_chacha::ChaCha20Rng;

/// FNV-1a over 32-bit words, simple enough to repeat in Blood.
struct Digest(u64);
impl Digest {
    fn new() -> Self {
        Digest(0xcbf2_9ce4_8422_2325)
    }
    fn add(&mut self, x: u64) {
        for half in [x as u32, (x >> 32) as u32] {
            self.0 = (self.0 ^ u64::from(half)).wrapping_mul(0x0000_0100_0000_01b3);
        }
    }
}

fn shuffled(seed: u64, cards: u64) -> Vec<u64> {
    let mut deck: Vec<u64> = (0..cards).collect();
    deck.shuffle(&mut ChaCha20Rng::seed_from_u64(seed));
    deck
}

fn main() {
    println!("words of seed 42: {:?}", {
        let mut r = ChaCha20Rng::seed_from_u64(42);
        (0..4).map(|_| r.random::<u32>()).collect::<Vec<_>>()
    });
    println!("12 cards, seed 7: {:?}", shuffled(7, 12));
    for cards in [60, 100] {
        for first in (0..1000).step_by(100) {
            let mut d = Digest::new();
            for seed in first..first + 100 {
                shuffled(seed, cards).into_iter().for_each(|c| d.add(c));
            }
            println!("{cards} cards, seeds {first}..: {}", d.0);
        }
    }
    // Every kind of draw phase makes, mixed, so 32-bit and 64-bit reads land on odd positions.
    for seed in [0, 1, 0x733, u64::MAX] {
        let mut r = ChaCha20Rng::seed_from_u64(seed);
        let mut d = Digest::new();
        for round in 0..200u64 {
            d.add(u64::from(r.random_range(1..=20u8)));
            d.add(r.random::<u64>());
            d.add(u64::from(r.random_bool(0.5)));
            d.add(r.random_range(0..(round as usize + 1)) as u64);
            d.add(u64::from(r.random_range(0..3_000_000_000u32)));
            d.add(r.random_range(0..10_000_000_000_000_000_000u64));
            let mut few: Vec<u64> = (0..round % 9).collect();
            few.shuffle(&mut r);
            few.into_iter().for_each(|c| d.add(c));
        }
        println!("mixed, seed {seed}: {} at word {}", d.0, r.get_word_pos());
    }
    let start = std::time::Instant::now();
    let mut keep = 0;
    for seed in 0..100_000 {
        keep ^= shuffled(seed, 100)[0];
    }
    println!("100-card shuffle with a new generator: {:?} each ({keep})", start.elapsed() / 100_000);
}
