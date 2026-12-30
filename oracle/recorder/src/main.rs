//! Plays seeded games on phase's rules engine and writes down every step, so Blood Moon's engine can be
//! compared with it. Players choose at random from the legal actions.
//!
//! `recorder CARDS.json OUT FIRST_SEED COUNT` writes `OUT/<seed>.jsonl`: a header line, then one line for
//! each action, with the board after it. With `-` for `OUT` it only prints a digest per game.
//!
//! A fifth argument is a file with card names, one per line (`lab cards` makes it).
//! Add `--commander` for four-player games with legal singleton decks.
//! Add `--turn-limit N` for a shorter recorded prefix of each game.
//! Add `--focus NAMES` to prefer cards from a second list in Commander decks.
mod commander;
mod formats;

use std::collections::hash_map::DefaultHasher;
use std::collections::BTreeMap;
use std::hash::{Hash, Hasher};
use std::io::Write;
use std::sync::Arc;

use engine::ai_support::{build_decision_context_for_semantic_owner, legal_actions};
use engine::database::card_db::CardDatabase;
use engine::database::combo_table::ComboTable;
use engine::game::deck_loading::{load_and_hydrate_decks, resolve_deck_list, DeckList, PlayerDeckList};
use engine::game::game_object::AttachTarget;
use engine::game::object_reads::Reader;
use engine::game::engine::{apply, apply_for_simulation, start_game_with_starting_player};
use engine::types::actions::GameAction;
use engine::types::format::FormatConfig;
use engine::types::game_state::{GameState, StackEntry, StackEntryKind, WaitingFor};
use engine::types::identifiers::ObjectId;
use engine::types::player::PlayerId;
use rand::{rngs::StdRng, seq::IndexedRandom, Rng, SeedableRng};
use serde_json::{json, Value};

/// Games that go on longer than this are cut off. Random players rarely need more.
const MAX_TURNS: u32 = 60;
const MAX_STEPS: usize = 6000;

const COLOURS: [(&str, &str); 5] =
    [("White", "Plains"), ("Blue", "Island"), ("Black", "Swamp"), ("Red", "Mountain"), ("Green", "Forest")];

/// The cards decks are made of, by the colours they need. Creatures and other spells are apart, so
/// every deck gets some of both.
struct Pool {
    creatures: Vec<(String, Vec<usize>)>,
    spells: Vec<(String, Vec<usize>)>,
}

/// The colours in a card's cost. `None` when it needs something else, such as {X}.
fn needs(card: &Value) -> Option<Vec<usize>> {
    let shards = card["mana_cost"]["shards"].as_array()?;
    shards.iter().map(|s| COLOURS.iter().position(|c| s == c.0)).collect()
}

impl Pool {
    fn named(cards: &BTreeMap<String, Value>, names: &str) -> Pool {
        let mut wanted: std::collections::HashSet<&str> = names.lines().collect();
        for line in include_str!("../phase-is-wrong.txt").lines() {
            wanted.remove(line.split(" | ").next().unwrap());
        }
        let mut pool = Pool { creatures: Vec::new(), spells: Vec::new() };
        for (key, card) in cards.iter().filter(|(_, c)| c["name"].as_str().is_some_and(|n| wanted.contains(n)) && (c["layout"].is_null() || c["face_index"] == 0)) {
            let kinds = card["card_type"]["core_types"].as_array().unwrap();
            if let Some(needs) = needs(card).filter(|_| !kinds.contains(&json!("Land"))) {
                let list = if kinds.contains(&json!("Creature")) { &mut pool.creatures } else { &mut pool.spells };
                list.push((key.clone(), needs));
            }
        }
        pool
    }

    fn read(cards: &BTreeMap<String, Value>) -> Pool {
        const KEYWORDS: [&str; 14] = [
            "Flying", "Vigilance", "Reach", "Trample", "Haste", "Deathtouch", "Lifelink", "FirstStrike", "DoubleStrike",
            "Defender", "Menace", "Indestructible", "Flash", "Hexproof",
        ];
        let none = |card: &Value, field: &str| card[field].as_array().is_none_or(Vec::is_empty);
        let plain = |card: &Value| {
            card["card_type"]["core_types"] == json!(["Creature"])
                && ["abilities", "triggers", "static_abilities", "replacements", "casting_restrictions", "casting_options"]
                    .iter()
                    .all(|f| none(card, f))
                && card["mana_cost"]["type"] == "Cost"
                && card["power"]["type"] == "Fixed"
                && card["toughness"]["type"] == "Fixed"
                && card["layout"].is_null()
                && card["additional_cost"].is_null()
                && card["keywords"].as_array().is_some_and(|k| k.iter().all(|k| k.as_str().is_some_and(|k| KEYWORDS.contains(&k))))
        };
        let mut pool = Vec::new();
        for (name, card) in cards.iter().filter(|(_, c)| plain(c)) {
            if let Some(needs) = needs(card) {
                pool.push((name.clone(), needs));
            }
        }
        let elf = "llanowar elves".to_string();
        pool.extend(std::iter::repeat_n((elf, vec![4]), 12));
        Pool { creatures: pool, spells: Vec::new() }
    }

    /// 60 cards in two colours: 24 basic lands and three each of 12 cards.
    fn deck(&self, rng: &mut StdRng) -> Vec<String> {
        let a = rng.random_range(0..5);
        let b = (a + rng.random_range(1..5)) % 5;
        let fits = |list: &'_ [(String, Vec<usize>)]| -> Vec<String> {
            list.iter().filter(|c| c.1.iter().all(|n| *n == a || *n == b)).map(|c| c.0.clone()).collect()
        };
        let (creatures, spells) = (fits(&self.creatures), fits(&self.spells));
        let mut deck = vec![COLOURS[a].1.to_string(); 12];
        deck.extend(vec![COLOURS[b].1.to_string(); 12]);
        // Three of each, so the same card, and the same legend, meets itself.
        while deck.len() < 60 {
            // With other spells in the pool, 5 creatures and 7 of those.
            let from = if spells.is_empty() || deck.len() < 39 { &creatures } else { &spells };
            let card = from.choose(rng).unwrap().to_string();
            deck.extend(vec![card; 3]);
        }
        deck
    }
}

fn tag(value: &Value) -> &str {
    value["type"].as_str().unwrap_or("?")
}

/// Random, but leaning towards doing something, so that games have creatures and combat in them.
fn choose(state: &GameState, legal: &[GameAction], rng: &mut StdRng) -> GameAction {
    let named: Vec<(String, &GameAction)> =
        legal.iter().map(|a| (tag(&serde_json::to_value(a).unwrap()).to_string(), a)).collect();
    // Paying by hand shows nothing new, and cancelling halfway leaves mana behind. Phase pays by itself.
    for simple in ["BackToManaPayment", "PassPriority"] {
        if matches!(state.waiting_for, WaitingFor::ManaPayment { .. } | WaitingFor::ManaSourceSelection { .. }) {
            if let Some(a) = named.iter().find(|n| n.0 == simple) {
                return a.1.clone();
            }
        }
    }
    // It needs a mana ability that asks for more than a tap. Ours are used before the spell.
    if matches!(state.waiting_for, WaitingFor::ManaPayment { .. } | WaitingFor::ManaSourceSelection { .. }) {
        if let Some(a) = named.iter().find(|n| n.0 == "CancelCast") {
            return a.1.clone();
        }
    }
    if named.iter().any(|n| n.0 == "MulliganDecision") && rng.random_range(0..10) < 7 {
        let keep = legal.iter().find(|a| serde_json::to_value(a).unwrap()["data"]["choice"]["type"] == "Keep");
        if let Some(keep) = keep {
            return keep.clone();
        }
    }
    let of = |want: &[&str]| -> Vec<&GameAction> { named.iter().filter(|n| want.contains(&n.0.as_str())).map(|n| n.1).collect() };
    if matches!(state.waiting_for, WaitingFor::Priority { .. }) {
        let land = of(&["PlayLand"]);
        if !land.is_empty() && rng.random_range(0..10) < 9 {
            return (*land.choose(rng).unwrap()).clone();
        }
        let cast = of(&["CastSpell"]);
        if !cast.is_empty() && rng.random_range(0..10) < 8 {
            return (*cast.choose(rng).unwrap()).clone();
        }
        let usable = of(&["ActivateAbility", "CrewVehicle"]);
        if !usable.is_empty() && rng.random_range(0..100) < 15 {
            return (*usable.choose(rng).unwrap()).clone();
        }
        if let Some(roll) = of(&["RollPlanarDie"]).first() {
            if rng.random_range(0..10) < 6 {
                return (*roll).clone();
            }
        }
        // Tapping for mana with nothing to spend it on is legal and rare.
        if rng.random_range(0..50) > 0 {
            if let Some(pass) = of(&["PassPriority"]).first() {
                return (*pass).clone();
            }
        }
    }
    legal.choose(rng).unwrap().clone()
}

fn ids(list: &im::Vector<ObjectId>) -> Vec<u64> {
    list.iter().map(|id| id.0).collect()
}

/// Which of an object's printed triggers this is. Keywords that are triggers, such as prowess, come after them.
fn place_of(state: &GameState, source: ObjectId, description: &str) -> usize {
    let all = state.objects.get(&source).map(|o| serde_json::to_value(o).unwrap()["base_trigger_definitions"].clone());
    let all = all.as_ref().and_then(|v| v.as_array());
    let printed = all.map_or(0, |v| v.iter().filter(|t| t["description"].as_str().is_some_and(|d| d.contains(' '))).count());
    all.and_then(|v| v.iter().position(|t| t["description"] == description)).unwrap_or(printed)
}

/// What our engine must agree with. Everything is visible here: this never goes to a player.
fn view(state: &GameState) -> Value {
    let combat = state.combat.as_ref();
    let commander = state.format_config.commander_damage_threshold.is_some();
    let board: Vec<Value> = state
        .battlefield
        .iter()
        .map(|id| {
            let o = &state.objects[id];
            let mut v = json!({"id": id.0, "c": o.controller.0, "pt": [o.power(Reader::Outside), o.toughness(Reader::Outside)], "phased": o.is_phased_out()});
            let mut put = |name: &str, value: Value| {
                if value != json!(0) && value != json!(false) && value != json!({}) {
                    v[name] = value;
                }
            };
            put("token", if o.is_token { json!(o.name) } else { json!(false) });
            if let Some(AttachTarget::Object(host)) = o.attached_to {
                put("on", json!(host.0));
            }
            // Which of its two faces it shows.
            put("as", if o.back_face.is_some() { json!(o.name) } else { json!(false) });
            put("t", json!(o.tapped));
            put("dmg", json!(o.damage_marked(Reader::Outside)));
            put("sick", json!(o.summoning_sick));
            put("n", serde_json::to_value(o.counters(Reader::Outside)).unwrap());
            if let Some(c) = combat {
                if let Some(a) = c.attackers.iter().find(|a| a.object_id == *id) {
                    v["atk"] = json!(a.blocked);
                    if commander || state.archenemy.is_some() || state.planar_controller.is_some() {
                        v["defender"] = json!(a.attack_target);
                    }
                }
                if let Some(b) = c.blocker_to_attacker.get(id) {
                    v["blk"] = json!(b.iter().map(|x| x.0).collect::<Vec<_>>());
                }
            }
            v
        })
        .collect();
    let players: Vec<Value> = state
        .players
        .iter()
        .map(|p| {
            json!({
                "life": p.life, "poison": p.poison_counters, "energy": p.energy, "hand": ids(&p.hand), "lib": ids(&p.library), "gy": ids(&p.graveyard),
                "mana": serde_json::to_value(&p.mana_pool).unwrap(), "lands": p.lands_played_this_turn, "out": p.is_eliminated,
            })
        })
        .collect();
    let targets = |e: &StackEntry| match &e.kind {
        StackEntryKind::Spell { ability: Some(a), .. }
        | StackEntryKind::ActivatedAbility { ability: a, .. }
        | StackEntryKind::TriggeredAbility { ability: a, .. } => {
            // Each part of a spell keeps its own targets.
            let (mut all, mut part) = (Vec::new(), Some(a));
            while let Some(p) = part {
                all.extend(p.targets.iter().map(|t| serde_json::to_value(t).unwrap()));
                part = p.sub_ability.as_ref();
            }
            json!(all)
        }
        _ => json!([]),
    };
    let stack: Vec<Value> = state
        .stack
        .iter()
        .map(|e| match &e.kind {
            StackEntryKind::TriggeredAbility { description: Some(d), .. } => {
                json!([e.source_id.0, e.controller.0, targets(e), place_of(state, e.source_id, d)])
            }
            _ => json!([e.source_id.0, e.controller.0, targets(e)]),
        })
        .collect();
    // Triggers that are in their final order, and not on the stack yet.
    let queue = serde_json::to_value(&state.deferred_triggers).unwrap();
    let next: Vec<Value> = queue.as_array().map_or(Vec::new(), |all| {
        all.iter()
            .map(|t| {
                let source = ObjectId(t["pending"]["source_id"].as_u64().unwrap());
                json!([source.0, place_of(state, source, t["pending"]["description"].as_str().unwrap_or(""))])
            })
            .collect()
    });
    let mut snapshot = json!({
        "next": next, "turn": state.turn_number, "phase": serde_json::to_value(state.phase).unwrap(), "active": state.active_player.0,
        "players": players, "board": board, "stack": stack, "exile": ids(&state.exile),
    });
    if commander {
        let mut casts: Vec<_> = state.commander_cast_count.iter().map(|(id, count)| (id.0, *count)).collect();
        let mut damage: Vec<_> = state.commander_damage.iter().map(|hit| (hit.commander.0, hit.player.0, hit.damage)).collect();
        casts.sort_unstable();
        damage.sort_unstable();
        snapshot["command"] = json!(ids(&state.command_zone));
        snapshot["commander_casts"] = json!(casts);
        snapshot["commander_damage"] = json!(damage);
    }
    if state.archenemy.is_some() || state.planar_controller.is_some() {
        snapshot["supplementary"] = json!(state
            .command_zone
            .iter()
            .filter_map(|id| {
                let card = &state.objects[id];
                if card.face_down || !(engine::game::archenemy::is_scheme_object(state, *id)
                    || engine::game::planechase::object_is_planar(card)) {
                    return None;
                }
                Some(json!([id.0, card.name, card.controller.0]))
            })
            .collect::<Vec<_>>());
    }
    snapshot
}

/// Phase lets players mulligan in any order. The rules have everyone decide once, in turn order, and then
/// again (CR 103.5), so whoever has taken the fewest mulligans goes first.
fn next_to_act(state: &GameState) -> PlayerId {
    let asks = serde_json::to_value(&state.waiting_for).unwrap();
    if let Some(pending) = asks["data"]["pending"].as_array() {
        let seat = |p: &Value| p["player"].as_u64().unwrap() as u8;
        let seats = state.players.len() as u8;
        let turn_order = |p: &Value| (seat(p) + seats - state.active_player.0) % seats;
        // A player who still has to put cards back does that at once. It decides nothing for the others.
        let busy = pending.iter().find(|p| p["phase"]["type"].as_str().is_some_and(|t| t != "Declare"));
        let next = busy.or_else(|| pending.iter().min_by_key(|p| (p["mulligan_count"].as_u64(), turn_order(p))));
        if let Some(p) = next {
            return PlayerId(seat(p));
        }
    }
    state.waiting_for.acting_players().first().copied().unwrap_or(state.priority_player)
}

/// During mulligans phase lists what everyone may do. Only what `who` has to decide counts.
fn legal_for(state: &GameState, who: PlayerId) -> Vec<GameAction> {
    if state.archenemy.is_some() && matches!(state.waiting_for, WaitingFor::Priority { .. }) {
        // The flat list mixes teammates' actions. Keep only this seat's offers (CR 805.5a).
        return build_decision_context_for_semantic_owner(state, who)
            .candidates
            .into_iter()
            .map(|candidate| candidate.action)
            .filter(|action| !action.is_mana_ability())
            .collect();
    }
    let mut legal = legal_actions(state);
    let asks = serde_json::to_value(&state.waiting_for).unwrap();
    if let Some(pending) = asks["data"]["pending"].as_array() {
        let mine = pending.iter().find(|p| p["player"] == json!(who.0));
        let declares = mine.is_none_or(|p| p["phase"]["type"] == "Declare");
        legal.retain(|a| (tag(&serde_json::to_value(a).unwrap()) == "MulliganDecision") == declares);
    }
    legal
}

/// What phase waits for, without its own bookkeeping.
fn asks(state: &GameState) -> Value {
    let mut asks = serde_json::to_value(&state.waiting_for).unwrap();
    if let Some(data) = asks["data"].as_object_mut() {
        data.remove("pending_cast");
        if let Some(triggers) = data.get_mut("triggers").and_then(Value::as_array_mut) {
            for t in triggers {
                let source = ObjectId(t["source_id"].as_u64().unwrap());
                t["place"] = json!(place_of(state, source, t["description"].as_str().unwrap()));
            }
        }
    }
    asks
}

struct Played {
    lines: Vec<String>,
    turns: u32,
    ended: bool,
}

enum DeckPool {
    Standard(Pool),
    Commander(commander::CommanderPool),
    Variant(Pool, formats::VariantPool),
}

fn play(db: &Arc<CardDatabase>, pool: &DeckPool, seed: u64, turn_limit: u32) -> Played {
    // The game's own generator gets `seed`. Decks and choices use another one, so ours needs only the first.
    let mut rng = StdRng::seed_from_u64(seed ^ 0x9e37_79b9_7f4a_7c15);
    let is_commander = matches!(pool, DeckPool::Commander(_));
    let mut lists: Vec<_> = match pool {
        DeckPool::Standard(p) => (0..2).map(|_| PlayerDeckList { main_deck: p.deck(&mut rng), ..Default::default() }).collect(),
        DeckPool::Commander(p) => (0..4).map(|_| p.deck(&mut rng)).collect(),
        DeckPool::Variant(p, variant) => {
            let mut lists: Vec<_> = (0..variant.seats)
                .map(|_| PlayerDeckList { main_deck: p.deck(&mut rng), ..Default::default() })
                .collect();
            variant.supplement(&mut lists[0], &mut rng);
            lists
        }
    };
    let seats = lists.len();
    let decks: Vec<_> = lists.iter().map(|list| list.main_deck.clone()).collect();
    let ai_decks = lists.split_off(2);
    let opponent = lists.pop().expect("second seat");
    let player = lists.pop().expect("first seat");
    let decklist = DeckList { player, opponent, ai_decks, ..Default::default() };
    let format = match pool {
        DeckPool::Standard(_) => FormatConfig::standard(),
        DeckPool::Commander(_) => FormatConfig::commander(),
        DeckPool::Variant(_, variant) => variant.mode.config(),
    };
    let mut state = GameState::new(format, seats as u8, seed);
    let payload = resolve_deck_list(db, &ComboTable::default(), &decklist);
    load_and_hydrate_decks(&mut state, &payload, Some(db));
    let first = state.archenemy.unwrap_or_else(|| PlayerId(rng.random_range(0..seats as u8)));
    start_game_with_starting_player(&mut state, first);
    let mut cards: Vec<(u64, &str)> = state.objects.iter().map(|(id, o)| (id.0, o.name.as_str())).collect();
    cards.sort_unstable();
    let mut header = json!({
        "phase": "2111541", "seed": seed, "decks": decks, "first": first.0, "rng": state.rng.get_word_pos() as u64, "cards": cards, "view": view(&state),
        "asks": asks(&state),
    });
    if is_commander {
        let mut leaders = vec![Vec::new(); seats];
        for id in &state.command_zone {
            let card = &state.objects[id];
            if card.is_commander { leaders[card.owner.0 as usize].push(id.0); }
        }
        header["commanders"] = json!(leaders);
    }
    if let Some(enemy) = state.archenemy {
        header["archenemy"] = json!(enemy.0);
        header["scheme_deck"] = json!(ids(&state.scheme_deck));
    }
    if state.planar_controller.is_some() {
        header["planar_deck"] = json!(ids(&state.planar_deck));
    }
    let mut lines = vec![header.to_string()];
    while lines.len() < MAX_STEPS && state.turn_number <= turn_limit && !matches!(state.waiting_for, WaitingFor::GameOver { .. }) {
        let who = next_to_act(&state);
        let mut legal = legal_for(&state, who);
        // "And do the same next time" would answer later questions out of sight.
        legal.retain(|a| tag(&serde_json::to_value(a).unwrap()) != "DecideOptionalEffectAndRemember");
        // Taking back a crew ability starts the round of passing again there. It isn't an action (CR 117.4).
        if matches!(state.waiting_for, WaitingFor::CrewVehicle { .. }) {
            legal.retain(|a| tag(&serde_json::to_value(a).unwrap()) != "CancelCast");
        }
        if legal.is_empty() {
            lines.push(json!({"stuck": serde_json::to_value(&state.waiting_for).unwrap()}).to_string());
            break;
        }
        let action = choose(&state, &legal, &mut rng);
        let mut names: BTreeMap<String, u32> = BTreeMap::new();
        for a in &legal {
            *names.entry(tag(&serde_json::to_value(a).unwrap()).to_string()).or_default() += 1;
        }
        // The recorder reads rules state. Commander games never need a display mana sweep.
        let result = if is_commander { apply_for_simulation(&mut state, who, action.clone()) } else { apply(&mut state, who, action.clone()) };
        let mut line = json!({
            "who": who.0, "do": serde_json::to_value(&action).unwrap(), "legal": names, "view": view(&state),
            "asks": asks(&state),
        });
        if let Err(error) = result {
            line["refused"] = json!(error.to_string());
            lines.push(line.to_string());
            break;
        }
        lines.push(line.to_string());
    }
    Played { lines, turns: state.turn_number, ended: matches!(state.waiting_for, WaitingFor::GameOver { .. }) }
}

fn run() {
    let mut args: Vec<String> = std::env::args().skip(1).collect();
    let variant = formats::parse_args(&mut args).unwrap_or_else(|message| {
        eprintln!("{message}");
        std::process::exit(2);
    });
    let focus = args.iter().position(|word| word == "--focus").map(|i| {
        args.remove(i);
        if i == args.len() || args[i].starts_with("--") {
            eprintln!("--focus requires a names file");
            std::process::exit(2);
        }
        std::fs::read_to_string(args.remove(i)).expect("focused names file")
    });
    let turn_limit = if let Some(i) = args.iter().position(|word| word == "--turn-limit") {
        args.remove(i);
        let limit = args.get(i).and_then(|word| word.parse::<u32>().ok()).filter(|n| *n > 0);
        let Some(limit) = limit else {
            eprintln!("--turn-limit requires a positive number of turns");
            std::process::exit(2);
        };
        args.remove(i);
        limit
    } else {
        MAX_TURNS
    };
    let is_commander = args.last().is_some_and(|arg| arg == "--commander");
    if is_commander { args.pop(); }
    if is_commander && variant.is_some() {
        eprintln!("the recorder accepts one format");
        std::process::exit(2);
    }
    if !is_commander && focus.is_some() {
        eprintln!("--focus requires --commander");
        std::process::exit(2);
    }
    let (cards, out, first, count, names) = match &args[..] {
        [a, b, c, d] => (a, b, c, d, None),
        [a, b, c, d, e] => (a, b, c, d, Some(e)),
        _ => {
            eprintln!("recorder CARDS.json OUT|- FIRST_SEED COUNT [NAMES] [--commander|--archenemy|--planechase] [--seats N] [--turn-limit N] [--focus NAMES]");
            std::process::exit(2);
        }
    };
    let bytes = std::fs::read(cards).expect("card file");
    let raw: BTreeMap<String, Value> = serde_json::from_slice(&bytes).expect("card JSON");
    let names = names.map(|file| std::fs::read_to_string(file).expect("names file"));
    let pool = if is_commander {
        DeckPool::Commander(commander::CommanderPool::new(&raw, names.as_deref(), focus.as_deref()).unwrap_or_else(|message| {
            eprintln!("{message}");
            std::process::exit(2);
        }))
    } else {
        let pool = match names.as_deref() { Some(names) => Pool::named(&raw, names), None => Pool::read(&raw) };
        eprintln!("{} creatures and {} other spells in the pool", pool.creatures.len(), pool.spells.len());
        if let Some((mode, seats)) = variant {
            let format = formats::VariantPool::new(mode, seats, &raw, names.as_deref()).unwrap_or_else(|message| {
                eprintln!("{message}");
                std::process::exit(2);
            });
            DeckPool::Variant(pool, format)
        } else {
            DeckPool::Standard(pool)
        }
    };
    drop(raw);
    let db = Arc::new(CardDatabase::from_export_bytes(bytes).expect("card database"));
    let first: u64 = first.parse().expect("seed");
    let count: u64 = count.parse().expect("count");
    let start = std::time::Instant::now();
    let (mut steps, mut ended) = (0, 0);
    for seed in first..first + count {
        let game = play(&db, &pool, seed, turn_limit);
        steps += game.lines.len() - 1;
        ended += usize::from(game.ended);
        let mut hash = DefaultHasher::new();
        game.lines.hash(&mut hash);
        if out == "-" {
            println!("{seed} {} steps, {} turns, {:016x}", game.lines.len() - 1, game.turns, hash.finish());
        } else {
            let mut file = std::io::BufWriter::new(std::fs::File::create(format!("{out}/{seed}.jsonl")).expect("output file"));
            for line in &game.lines {
                writeln!(file, "{line}").expect("write");
            }
        }
    }
    eprintln!("{count} games, {ended} ended, {steps} steps in {:.1?}", start.elapsed());
}

fn main() {
    // phase's rules recurse deeply. Its own tests use this stack size.
    std::thread::Builder::new().stack_size(64 << 20).spawn(run).unwrap().join().unwrap();
}
