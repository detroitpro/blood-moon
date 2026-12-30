use std::collections::{BTreeMap, HashSet};

use engine::game::deck_loading::PlayerDeckList;
use engine::types::format::FormatConfig;
use rand::{rngs::StdRng, seq::IndexedRandom};
use serde_json::Value;

#[derive(Clone, Copy)]
pub enum Variant {
    Archenemy,
    Planechase,
}

impl Variant {
    pub fn config(self) -> FormatConfig {
        match self {
            Self::Archenemy => FormatConfig::archenemy(),
            Self::Planechase => FormatConfig::planechase(),
        }
    }
}

pub fn parse_args(args: &mut Vec<String>) -> Result<Option<(Variant, usize)>, &'static str> {
    let mut variant = None;
    let mut seats = None;
    let mut i = 0;
    while i < args.len() {
        let mode = match args[i].as_str() {
            "--archenemy" => Variant::Archenemy,
            "--planechase" => Variant::Planechase,
            "--seats" => {
                args.remove(i);
                if seats.is_some() || i == args.len() {
                    return Err("one --seats value is required");
                }
                seats = Some(
                    args.remove(i)
                        .parse::<usize>()
                        .map_err(|_| "invalid seat count")?,
                );
                continue;
            }
            _ => {
                i += 1;
                continue;
            }
        };
        args.remove(i);
        if variant.replace(mode).is_some() {
            return Err("the recorder accepts one format");
        }
    }
    let Some(mode) = variant else {
        return if seats.is_some() {
            Err("--seats requires --archenemy or --planechase")
        } else {
            Ok(None)
        };
    };
    let (default, min, max) = match mode {
        Variant::Archenemy => (4, 3, 5),
        Variant::Planechase => (3, 2, 4),
    };
    let seats = seats.unwrap_or(default);
    if !(min..=max).contains(&seats) {
        return Err("seat count outside the Phase format's supported range");
    }
    Ok(Some((mode, seats)))
}

pub struct VariantPool {
    pub mode: Variant,
    pub seats: usize,
    cards: Vec<String>,
    phenomena: Vec<String>,
}

impl VariantPool {
    pub fn new(
        mode: Variant,
        seats: usize,
        raw: &BTreeMap<String, Value>,
        names: Option<&str>,
    ) -> Result<Self, &'static str> {
        let allowed = names.map(|names| names.lines().collect::<HashSet<_>>());
        let excluded: HashSet<_> = include_str!("../phase-is-wrong.txt")
            .lines()
            .filter_map(|line| line.split_once(" | ").map(|(name, _)| name))
            .collect();
        let mut cards = Vec::new();
        let mut phenomena = Vec::new();
        for card in raw.values() {
            let Some(name) = card["name"].as_str() else {
                continue;
            };
            if excluded.contains(name) || allowed.as_ref().is_some_and(|names| !names.contains(name)) {
                continue;
            }
            let Some(types) = card["card_type"]["core_types"].as_array() else {
                continue;
            };
            let Some(prints) = card["printings"].as_array() else {
                continue;
            };
            let printed = |sets: &[&str]| {
                prints
                    .iter()
                    .any(|p| p.as_str().is_some_and(|set| sets.contains(&set)))
            };
            let is = |kind: &str| types.iter().any(|t| t.as_str() == Some(kind));
            match mode {
                Variant::Archenemy if is("Scheme") && printed(&["OARC", "OE01", "DSC", "DCI"]) => {
                    cards.push(name.to_owned());
                }
                Variant::Planechase if printed(&["OPCA", "OPC2", "OHOP", "PHOP", "MOC", "WHO"]) => {
                    if is("Plane") {
                        cards.push(name.to_owned());
                    }
                    if is("Phenomenon") {
                        phenomena.push(name.to_owned());
                    }
                }
                _ => {}
            }
        }
        let minimum = match mode {
            Variant::Archenemy => 10,
            Variant::Planechase => (10 * seats).min(40),
        };
        if cards.len() < minimum {
            return Err("too few paper supplementary cards in the names list");
        }
        Ok(Self {
            mode,
            seats,
            cards,
            phenomena,
        })
    }

    pub fn supplement(&self, deck: &mut PlayerDeckList, rng: &mut StdRng) {
        match self.mode {
            Variant::Archenemy => {
                for card in self.cards.choose_multiple(rng, 10) {
                    deck.scheme_deck.extend([card.clone(), card.clone()]);
                }
            }
            Variant::Planechase => {
                let size = (10 * self.seats).min(40);
                let phenomena = self.phenomena.len().min(2 * self.seats);
                deck.planar_deck
                    .extend(self.phenomena.choose_multiple(rng, phenomena).cloned());
                deck.planar_deck
                    .extend(self.cards.choose_multiple(rng, size - phenomena).cloned());
            }
        }
    }
}
