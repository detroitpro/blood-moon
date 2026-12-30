//! Build legal singleton decks from the same catalogue the recorder uses to play.
use std::collections::{BTreeMap, BTreeSet};

use rand::{rngs::StdRng, seq::{IndexedRandom, SliceRandom}};
use serde_json::Value;

use engine::game::deck_loading::PlayerDeckList;

use crate::COLOURS;

const NONLANDS: usize = 59;
const LANDS: usize = 40;

struct Card {
    name: String,
    identity: u8,
    creature: bool,
    land: bool,
    commander: bool,
    focused: bool,
}

pub struct CommanderPool {
    cards: Vec<Card>,
    leaders: Vec<usize>,
}

fn identity(record: &Value) -> Option<u8> {
    record["color_identity"].as_array()?.iter().try_fold(0, |mask, name| {
        let colour = COLOURS.iter().position(|c| name.as_str() == Some(c.0))?;
        Some(mask | 1 << colour)
    })
}

impl CommanderPool {
    pub fn new(records: &BTreeMap<String, Value>, names: Option<&str>, focus: Option<&str>) -> Result<Self, &'static str> {
        let wanted: Option<BTreeSet<&str>> = names.map(|list| list.lines().collect());
        let focused: BTreeSet<&str> = focus.into_iter().flat_map(str::lines).collect();
        let excluded: BTreeSet<&str> = include_str!("../phase-is-wrong.txt")
            .lines()
            .filter_map(|line| line.split_once(" | ").map(|pair| pair.0))
            .collect();
        let mut identities = BTreeMap::new();
        for record in records.values() {
            if let (Some(id), Some(colours)) = (record["scryfall_oracle_id"].as_str(), identity(record)) {
                *identities.entry(id).or_insert(0) |= colours;
            }
        }
        let mut unique = BTreeMap::new();
        for record in records.values() {
            let Some(name) = record["name"].as_str() else { continue };
            if record["legalities"]["commander"] != "legal" ||
                !(record["layout"].is_null() || record["face_index"] == 0) ||
                wanted.as_ref().is_some_and(|names| !names.contains(name)) ||
                excluded.contains(name) {
                continue;
            }
            let Some(mut identity) = identity(record) else { continue };
            if let Some(id) = record["scryfall_oracle_id"].as_str() {
                identity |= identities.get(id).copied().unwrap_or(0);
            }
            let Some(kinds) = record["card_type"]["core_types"].as_array() else { continue };
            let creature = kinds.iter().any(|kind| kind == "Creature");
            let land = kinds.iter().any(|kind| kind == "Land");
            // One leader per deck, and a printed colour identity fixes the choice of basic lands.
            let commander = identity != 0 && creature && record["is_commander"] == true &&
                record["card_type"]["supertypes"].as_array().is_some_and(|all| all.iter().any(|s| s == "Legendary"));
            unique.entry(name.to_lowercase()).or_insert(Card {
                name: name.into(), identity, creature, land, commander, focused: focused.contains(name),
            });
        }
        let cards: Vec<_> = unique.into_values().collect();
        let leaders: Vec<_> = cards.iter().enumerate().filter_map(|(i, leader)| {
            if !leader.commander { return None; }
            let enough = cards.iter().enumerate()
                .filter(|(j, card)| *j != i && !card.land && card.identity & !leader.identity == 0)
                .take(NONLANDS).count() == NONLANDS;
            enough.then_some(i)
        }).collect();
        if leaders.is_empty() {
            return Err("the Commander pool needs a legendary creature and 59 legal nonlands of its colour identity");
        }
        Ok(Self { cards, leaders })
    }

    pub fn deck(&self, rng: &mut StdRng) -> PlayerDeckList {
        let leader = *self.leaders.choose(rng).expect("eligible leader");
        let leader_card = &self.cards[leader];
        let (mut creatures, mut spells): (Vec<_>, Vec<_>) = self.cards.iter().enumerate()
            .filter(|(i, card)| *i != leader && !card.land && card.identity & !leader_card.identity == 0)
            .map(|(_, card)| card)
            .partition(|card| card.creature);
        creatures.shuffle(rng);
        spells.shuffle(rng);
        // The first focused card after a shuffle is uniform among eligible focused cards.
        for list in [&mut creatures, &mut spells] {
            if let Some(i) = list.iter().position(|card| card.focused) {
                list.swap(0, i);
            }
        }
        let ordinary = creatures.len().min(NONLANDS.div_ceil(2)).max(NONLANDS.saturating_sub(spells.len()));
        let nonlands = creatures.into_iter().take(ordinary)
            .chain(spells.into_iter().take(NONLANDS - ordinary));
        let colours: Vec<_> = COLOURS.iter().enumerate()
            .filter_map(|(i, colour)| (leader_card.identity & (1 << i) != 0).then_some(colour.1))
            .collect();
        let mut main_deck: Vec<_> = colours.into_iter().cycle().take(LANDS).map(str::to_owned).collect();
        main_deck.extend(nonlands.map(|card| card.name.clone()));
        PlayerDeckList { main_deck, commander: vec![leader_card.name.clone()], ..Default::default() }
    }
}
