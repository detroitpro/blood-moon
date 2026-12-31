# Part V: mistakes without a mark

| Where | When it goes wrong | Rule |
| --- | --- | --- |
| Phase's records, and `engine/reader/words.blood`, which turns "you don't control" into `Opponent` | In a game with teams a teammate's creature is also one you don't control. 208 legal cards with these words have `Opponent` in a record that we use. The importer could read the words itself, as it already does for a mode that aims at a spell. The corrected records of part V say `NotYou`. | CR 102.3, 109.5 |
| `activation_forbidden_by` in `engine/rules/forbid.blood` | With a filter the ban only reaches permanents. "Sources with the chosen name" are also cards in a hand, a graveyard or exile, so cycling the named card has to be forbidden. Pithing Needle, Phyrexian Revoker, Petrified Hamlet, and whatever else names a source. | CR 113.6, ruling of 2005-06-01 on Pithing Needle |
| `Test.AttackingSide` with `direct: false` in `engine/rules/targets.blood` | An attacker of a battle counts as attacking the battle's protector or a planeswalker of theirs. Roar of Resistance gives +2/+0 to creatures that attack a Siege. The other cards with such words: Mangara, the Diplomat, Mirror Match, Soul Snare, Tomik, Wielder of Law. | CR 506.4c, 508.1b |
| `.Prevent` in `engine/rules/resolve.blood` | A shield against sources of a chosen colour asks its source for the colour each time. A second activation with another colour changes the first shield too. Avacyn, Guardian Angel with two activations in a turn. | CR 608.2d, 609.7b, 611.2a |
| `.RedirectDamage` to the host in `engine/rules/resolve.blood` | The Aura is destroyed while the ability waits on the stack. The damage has to go to the creature that it enchanted last, and now nothing happens. Saving Grace. | CR 608.2h |
| `ModifyCost` with a `spell_filter` of the type `Card` | The importer adds "not a token", which leaves out a copy of a card that is cast. Its additional costs aren't reduced. Fortune Teller's Talent with a kicked copy from exile. | CR 707.12 |
| Neyith of the Dire Hunt, second ability | Who didn't pay still made the creature have to be blocked. Corrected here, the mark names only the missing trigger and the duration. | CR 608.2c |
| Cloudsteel Kirin | Phase's record says that no player can lose, equipped or not. Corrected here, and the mark speaks only of the object. | CR 104.3, 702.151b |
