# Part V: what the misread cards still need

A card with "record" has a corrected record in [misread-V-first.json](misread-V-first.json) that waits for the importer or the engine. The others can't be written with the words there are.

## For several cards

- **Abilities from a certain kind of source** (CR 113.7a). `StackAbility` needs a filter for its source, read from the source as it is now or last was: `"source": FILTER`. The Peregrine Dynamo (record), Weaver of Harmony (record that plays: it reads the source from what is printed on its card, so a permanent that became an enchantment or stopped being one is judged wrongly). "Another" and "not a commander" have no other way at all.
- **A found card that enters with counters** (CR 122.6, 614.1c). `ChangeZone` after `SearchLibrary` doesn't take `enter_with_counters`. Neoform (record), Vision Quest (record: X counters, also from the graveyard).
- **An additional cost for casting from the library** (CR 118.8, 601.2f). `TopOfLibraryCastPermission` needs `extra_cost` with the mode `Additional`, as `ExileCastPermission` has the field already. Falco Spara, Pactweaver (record: a counter of any kind from one of your creatures), Into the Pit (record: a nonland permanent is sacrificed). Until then they cast for the mana alone.
- **A target that can be in one of several zones** (CR 115.1). Endless Detour (record: a spell, a nonland permanent or a card in a graveyard), Sorceress's Schemes (record: an instant or sorcery card in the graveyard or an exiled card with flashback).

## For one card so far

- **One card for each description in a single search** (CR 701.23). `selection_constraint: MatchEachFilter` on `SearchLibrary`, as `Dig` has it. Axgard Armory (record). Krosan Verge asks for the same.
- **A keyword that can't be had until end of turn** (CR 611.2c). `CantHaveKeyword` only works as a static ability. Arcane Lighthouse (record). Without it hexproof that is given later in the turn protects the creature again.
- **A look that is divided among three places** (CR 608.2c). A second `Dig` with `source: "prior_look"` and another destination, always and not as a fallback. Moment of Truth (record). Telling Time is of the same kind.
- **A cost of cards from a single graveyard, anybody's** (CR 118.3, 602.2b). Night Soil (record with `single_graveyard`). Now it only takes cards from the graveyard of the player who pays.
- **Any number of cards with different mana values, chosen in a graveyard** (CR 608.2d). `ChooseObjectsIntoTrackedSet` only looks at the battlefield. Seasons Past (record).
- **A choice made by the opponent who was just chosen** (CR 608.2d). `target_chooser` doesn't know `ChosenPlayer`. Devastating Mastery (record). Now its caster has to return one of their own permanents, even without the other cost.
- **A delayed ability with a target of its own that also speaks of the first target** (CR 603.7c). Both would be `ParentTarget`. Swooping Pteranodon: the damage now goes to the Dinosaur that entered, and not to the creature that was taken.
- **A ban on casting for each player's own next turn** (CR 611.2a). It has to begin and end with that turn. Azor, the Lawbringer: now it begins at once and lasts until the end of the next turn of Azor's controller.
- **New targets for any number of spells and abilities** that are chosen on resolution and aren't targets themselves (CR 115.7d, 608.2d). Boltbender.
- **The next spell may be cast for free, or for its cost** (CR 118.9, 601.2b). `WithoutPayingManaCost` on `GrantNextSpellAbility` always makes it free, so X can't be more than zero. World War Hulk.
- **Hidden cards that several players choose at the same moment** (CR 101.4). `player_scope` with a card from the hand lets one player choose and move before the next one chooses. Nicol Bolas, God-Pharaoh: the second opponent sees what the first one exiled. 13 legal cards speak of each player's or opponent's cards in hand like this.
- **A ban on activating that reaches every zone** (CR 113.6, ruling on Pithing Needle of 2005-06-01). See [misread-V-more.md](misread-V-more.md). Petrified Hamlet: its record is right.
- **"Enchanted creature" after the Aura has left** (CR 608.2h). `CreateDamageReplacement` to `AttachedToSource` does nothing when the Aura is gone before the ability resolves. Saving Grace: its record is right.
- **Attackers of a battle aren't attackers of its protector** (CR 508.1b). See [misread-V-more.md](misread-V-more.md). Roar of Resistance: its record is right.
