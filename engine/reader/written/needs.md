# Rules needed by written cards

The card list covers 1,876 entries, including 154 previously drafted cards and two printings of Channel. Each remaining card is listed once, under one of its concrete requirements. A card can require more than one rule. The index counts candidate uses across all sections and is a guide to investigation. The importer and a gameplay test establish whether a requirement still needs code and whether a draft is complete.

The written batches cover 212 faces, including 58 in [building.json](building.json). The remaining entries include 95 exclusions and 1,568 cards with no draft. Of those 1,568 cards, 883 have card-specific or unresolved combinations. The notes below preserve the original gaps while the drafts await independent comparison.

## Shared requirements

| Requirement | Cards |
| --- | ---: |
| [Exclude ante, stickers, Attractions and unsupported special formats](#exclude-ante-stickers-attractions-and-unsupported-special-formats) | 95 |
| [Choose and retain a name, number, color or type](#choose-and-retain-a-name-number-color-or-type) | 37 |
| [Run an action at a turn or phase deadline](#run-an-action-at-a-turn-or-phase-deadline) | 35 |
| [Apply conditional characteristics at entry](#apply-conditional-characteristics-at-entry) | 24 |
| [Loop turn-order choices or payments to completion](#loop-turn-order-choices-or-payments-to-completion) | 24 |
| [Redirect damage to a different recipient](#redirect-damage-to-a-different-recipient) | 19 |
| [Read a result set from a previous move](#read-a-result-set-from-a-previous-move) | 17 |
| [Separate a group into piles and let another player choose](#separate-a-group-into-piles-and-let-another-player-choose) | 17 |
| Capture pre-move characteristics or controllers | 15 |
| [Listen to damage or deaths within a window](#listen-to-damage-or-deaths-within-a-window) | 15 |
| [Model a draft choice or action before game setup](#model-a-draft-choice-or-action-before-game-setup) | 15 |
| [Use the top or bottom position of a named zone](#use-the-top-or-bottom-position-of-a-named-zone) | 15 |
| [Choose a group and operate on its complement](#choose-a-group-and-operate-on-its-complement) | 14 |
| [Read a prior step's actual damage or excess damage](#read-a-prior-steps-actual-damage-or-excess-damage) | 14 |
| [Use last known values when resolving damage or counters](#use-last-known-values-when-resolving-damage-or-counters) | 14 |
| [Apply a quantity to a chosen group separately per player](#apply-a-quantity-to-a-chosen-group-separately-per-player) | 13 |
| [Charge costs according to a paid cast variant](#charge-costs-according-to-a-paid-cast-variant) | 13 |
| [Choose a random member of an indicated group](#choose-a-random-member-of-an-indicated-group) | 13 |
| [Handle face-up or face-down effects and choices](#handle-face-up-or-face-down-effects-and-choices) | 13 |
| [Collect one choice for each player with correct recipients](#collect-one-choice-for-each-player-with-correct-recipients) | 12 |
| [Count a card's same-name matches in a different zone](#count-a-cards-same-name-matches-in-a-different-zone) | 12 |
| [Count actual counter placement, removal, or movement](#count-actual-counter-placement-removal-or-movement) | 12 |
| [Prevent damage by a chosen creature this turn](#prevent-damage-by-a-chosen-creature-this-turn) | 12 |
| [Apply mana spending restrictions by paid action](#apply-mana-spending-restrictions-by-paid-action) | 11 |
| [Grant a triggered ability to another object](#grant-a-triggered-ability-to-another-object) | 11 |
| [Grant an activated ability temporarily](#grant-an-activated-ability-temporarily) | 11 |
| [Grant private viewing of linked face-down exile](#grant-private-viewing-of-linked-face-down-exile) | 11 |
| [Limit or expose an action from the command zone before casting](#limit-or-expose-an-action-from-the-command-zone-before-casting) | 11 |
| [Retain a group beyond the resolving ability for a later trigger](#retain-a-group-beyond-the-resolving-ability-for-a-later-trigger) | 11 |
| [Sum counters of one or several kinds across permanents](#sum-counters-of-one-or-several-kinds-across-permanents) | 11 |
| [Record the number of uses of an ability during a turn](#record-the-number-of-uses-of-an-ability-during-a-turn) | 10 |
| [Stop a reveal or exile sequence at a match](#stop-a-reveal-or-exile-sequence-at-a-match) | 10 |
| [Count casts from a specific zone, player or type](#count-casts-from-a-specific-zone-player-or-type) | 9 |
| [Route an optional draw or discard through a particular opponent](#route-an-optional-draw-or-discard-through-a-particular-opponent) | 9 |
| [Bind a casting permission to one exiled group](#bind-a-casting-permission-to-one-exiled-group) | 8 |
| [Count creatures with distinct attacked defenders](#count-creatures-with-distinct-attacked-defenders) | 8 |
| [Count unique names or subtypes in a group](#count-unique-names-or-subtypes-in-a-group) | 8 |
| [Read maximum, sum or an aggregate from a tracked group](#read-maximum-sum-or-an-aggregate-from-a-tracked-group) | 8 |
| [Retain exact players or turns from past battlefield control](#retain-exact-players-or-turns-from-past-battlefield-control) | 8 |
| [Retarget an existing spell or ability](#retarget-an-existing-spell-or-ability) | 8 |
| [Reveal a subset of a hand before choosing among it](#reveal-a-subset-of-a-hand-before-choosing-among-it) | 8 |
| [Temporarily prevent a particular activated or casting action](#temporarily-prevent-a-particular-activated-or-casting-action) | 8 |
| [Track graveyard order and choose by relative position](#track-graveyard-order-and-choose-by-relative-position) | 8 |
| [Apply first-strike, combat or damage restrictions by a keyword family](#apply-first-strike-combat-or-damage-restrictions-by-a-keyword-family) | 7 |
| [Calculate attack or defend conditions from the chosen defender](#calculate-attack-or-defend-conditions-from-the-chosen-defender) | 7 |
| [Charge payment during attack or block declaration](#charge-payment-during-attack-or-block-declaration) | 7 |
| [Copy previous characteristics using chosen battlefield or exiled cards](#copy-previous-characteristics-using-chosen-battlefield-or-exiled-cards) | 7 |
| [Find whether a permanent blocked or was blocked earlier](#find-whether-a-permanent-blocked-or-was-blocked-earlier) | 7 |
| [Multiply or clamp a damage replacement](#multiply-or-clamp-a-damage-replacement) | 7 |
| [Read the value paid during casting or activation](#read-the-value-paid-during-casting-or-activation) | 7 |
| Schedule an effect keyed to another player's next turn | 7 |
| [Track which objects paid a cost](#track-which-objects-paid-a-cost) | 7 |
| [Allow another player to pay an optional or unless cost](#allow-another-player-to-pay-an-optional-or-unless-cost) | 6 |
| [Condition other static effects on current attachment state](#condition-other-static-effects-on-current-attachment-state) | 6 |
| [Count a particular player's hand size for a different object](#count-a-particular-players-hand-size-for-a-different-object) | 6 |
| [Grant or remove static keywords for a lasting duration](#grant-or-remove-static-keywords-for-a-lasting-duration) | 6 |
| [Read an object or player's previous counters after a move](#read-an-object-or-players-previous-counters-after-a-move) | 6 |
| [Read as individual control in nonteam games](#read-as-individual-control-in-nonteam-games) | 6 |
| [Recheck a dynamic counter threshold when it changes](#recheck-a-dynamic-counter-threshold-when-it-changes) | 6 |
| [Require an attacker to attack a particular defender](#require-an-attacker-to-attack-a-particular-defender) | 6 |
| [Trigger from costs paid or declined](#trigger-from-costs-paid-or-declined) | 6 |
| [Use an exact game or state designation in a filter](#use-an-exact-game-or-state-designation-in-a-filter) | 6 |
| [Attach or reattach when the current host leaves](#attach-or-reattach-when-the-current-host-leaves) | 5 |
| [Bind a reflexive trigger to the chosen or moved object](#bind-a-reflexive-trigger-to-the-chosen-or-moved-object) | 5 |
| [Cap a specific counter quantity](#cap-a-specific-counter-quantity) | 5 |
| [Change blocker assignments during combat](#change-blocker-assignments-during-combat) | 5 |
| [Grant a modifier to a single chosen mana producer](#grant-a-modifier-to-a-single-chosen-mana-producer) | 5 |
| [Grant an ongoing characteristic-dependent attack or block exception](#grant-an-ongoing-characteristic-dependent-attack-or-block-exception) | 5 |
| [Grant goad or an attack obligation through a defined expiry](#grant-goad-or-an-attack-obligation-through-a-defined-expiry) | 5 |
| [Keep a permanent's controller associated after an operation](#keep-a-permanents-controller-associated-after-an-operation) | 5 |
| [Observe the mana colors and totals spent casting](#observe-the-mana-colors-and-totals-spent-casting) | 5 |
| [Persist an effect until a linked card is cast](#persist-an-effect-until-a-linked-card-is-cast) | 5 |
| [Prevent entering replacement from losing a previous event](#prevent-entering-replacement-from-losing-a-previous-event) | 5 |
| [Replace mana produced by particular sources](#replace-mana-produced-by-particular-sources) | 5 |
| [Require other attackers or blockers in the same declaration](#require-other-attackers-or-blockers-in-the-same-declaration) | 5 |
| [Search several zones for all matches by name](#search-several-zones-for-all-matches-by-name) | 5 |
| [Skip or replace a step or phase](#skip-or-replace-a-step-or-phase) | 5 |
| [Track a pre-step payment window for a scheduled effect](#track-a-pre-step-payment-window-for-a-scheduled-effect) | 5 |
| [Add a cost modifier to a granted cast](#add-a-cost-modifier-to-a-granted-cast) | 4 |
| [Allow an exception to a continuous restriction by payment](#allow-an-exception-to-a-continuous-restriction-by-payment) | 4 |
| [Check whether a set shares at least one color](#check-whether-a-set-shares-at-least-one-color) | 4 |
| [Compare a player's total against every other player](#compare-a-players-total-against-every-other-player) | 4 |
| [Compare counts with relative attacking or defending players](#compare-counts-with-relative-attacking-or-defending-players) | 4 |
| [Count only the objects actually discarded](#count-only-the-objects-actually-discarded) | 4 |
| [Detect cards moving as a batch rather than once per card](#detect-cards-moving-as-a-batch-rather-than-once-per-card) | 4 |
| [Grant a restriction or effect only while the granting source is present](#grant-a-restriction-or-effect-only-while-the-granting-source-is-present) | 4 |
| [Install a death-to-exile replacement for a group](#install-a-death-to-exile-replacement-for-a-group) | 4 |
| [Let a player inspect or order another library's top cards](#let-a-player-inspect-or-order-another-librarys-top-cards) | 4 |
| [Modify transfers according to the cause of the event](#modify-transfers-according-to-the-cause-of-the-event) | 4 |
| [Prevent damage to and from the same object](#prevent-damage-to-and-from-the-same-object) | 4 |
| [Read cards that entered under a player this turn](#read-cards-that-entered-under-a-player-this-turn) | 4 |
| [Require particular mana in the variable portion of X](#require-particular-mana-in-the-variable-portion-of-x) | 4 |
| [Retain a player designated at trigger time](#retain-a-player-designated-at-trigger-time) | 4 |
| [Route a combat choice through the defending player](#route-a-combat-choice-through-the-defending-player) | 4 |
| [Store chosen colors independently of a card's current colors](#store-chosen-colors-independently-of-a-cards-current-colors) | 4 |
| [Support costs paid from zones other than the battlefield](#support-costs-paid-from-zones-other-than-the-battlefield) | 4 |
| [Use a typed or colored property of a revealed card](#use-a-typed-or-colored-property-of-a-revealed-card) | 4 |
| [Bind two choices with a common controller](#bind-two-choices-with-a-common-controller) | 3 |
| [Change a printed text word for the affected object](#change-a-printed-text-word-for-the-affected-object) | 3 |
| [Choose one item per type without reuse](#choose-one-item-per-type-without-reuse) | 3 |
| [Exchange battlefield control between two players](#exchange-battlefield-control-between-two-players) | 3 |
| [Filter damage by its controller and combat or noncombat status](#filter-damage-by-its-controller-and-combat-or-noncombat-status) | 3 |
| [Grant play or casting permission to a card's owner](#grant-play-or-casting-permission-to-a-cards-owner) | 3 |
| [Limit a permission to one use per turn](#limit-a-permission-to-one-use-per-turn) | 3 |
| [Read life loss or gain during a specified turn](#read-life-loss-or-gain-during-a-specified-turn) | 3 |
| [Retain cards drawn in one step for a later choice](#retain-cards-drawn-in-one-step-for-a-later-choice) | 3 |
| [Reveal the first draw of each turn](#reveal-the-first-draw-of-each-turn) | 3 |
| [Add one counter kind per object in a pending move](#add-one-counter-kind-per-object-in-a-pending-move) | 2 |
| [Apply a type or name filter to the source of a spell or ability](#apply-a-type-or-name-filter-to-the-source-of-a-spell-or-ability) | 2 |
| [Associate a granted spell with original and alternative costs](#associate-a-granted-spell-with-original-and-alternative-costs) | 2 |
| [Bind a copy to a particular new target](#bind-a-copy-to-a-particular-new-target) | 2 |
| [Choose a stat value using another creature's present characteristics](#choose-a-stat-value-using-another-creatures-present-characteristics) | 2 |
| [Choose the number and kinds of counters paid](#choose-the-number-and-kinds-of-counters-paid) | 2 |
| [Convert an object when a state condition becomes true](#convert-an-object-when-a-state-condition-becomes-true) | 2 |
| [Count casts by all players before the current spell](#count-casts-by-all-players-before-the-current-spell) | 2 |
| [Derive a cost from another object's printed mana cost](#derive-a-cost-from-another-objects-printed-mana-cost) | 2 |
| [Keep a spell's public targeting data available to rules](#keep-a-spells-public-targeting-data-available-to-rules) | 2 |
| [Look at a specific face-down permanent privately](#look-at-a-specific-face-down-permanent-privately) | 2 |
| [Make tokens with their own static or triggered rules](#make-tokens-with-their-own-static-or-triggered-rules) | 2 |
| [Observe an opposing spell targeting the controller](#observe-an-opposing-spell-targeting-the-controller) | 2 |
| [Preserve a mana pool or exact payment across multiple steps](#preserve-a-mana-pool-or-exact-payment-across-multiple-steps) | 2 |
| [Produce a mana pool from symbols of a specified card](#produce-a-mana-pool-from-symbols-of-a-specified-card) | 2 |
| [Reduce activation costs according to their announced target](#reduce-activation-costs-according-to-their-announced-target) | 2 |
| [Reduce costs by number of announced targets](#reduce-costs-by-number-of-announced-targets) | 2 |
| [Run a delayed action at the next main phase of the current turn](#run-a-delayed-action-at-the-next-main-phase-of-the-current-turn) | 2 |
| [Stop regeneration for the damaged group](#stop-regeneration-for-the-damaged-group) | 2 |
| [Transfer available keywords from a linked card set](#transfer-available-keywords-from-a-linked-card-set) | 2 |
| [Use an alternate loss condition triggered by card damage](#use-an-alternate-loss-condition-triggered-by-card-damage) | 2 |

## Run an action at a turn or phase deadline

- Serene Master. exchange the two blockers' live power values until end of combat
- Obeka, Brute Chronologist. offer the active player an optional immediate end of turn
- Legion's Initiative. schedule a linked mass return and a separate haste grant at the next combat
- Galvanic Relay. the permission opens on the next turn and excludes the remainder of the current turn
- Brazen Cannonade. keep the play permission through the end of combat on the controller's next turn
- Endless Whispers. grant a dies trigger to all creatures that remembers its card and chosen opponent until the next end step
- Jeska, Thrice Reborn. multiply damage dealt by a chosen creature to the granting player's opponents until their next turn
- Plasm Capture. retain the countered spell's mana value for a multicolor mana choice next turn
- Sivitri, Dragon Master. apply a per-attacker life payment on both the player and their planeswalkers until the next turn
- Ascent of the Worthy. redirect creature damage to the previously chosen creature until the source controller's next turn
- Sabertooth Cobra. schedule a poison counter for a player's next upkeep with a payment window before the step
- Cheering Fanatic. choose a card name and discount spells with that name until end of turn
- Sivvi's Valor. redirect all damage to a chosen creature to the caster until end of turn
- Chronatog Totem. skip the controller's next turn after a restricted animation pump activation
- Spatial Binding. prohibit phasing out until the controller's next upkeep
- Casey & Raph, Hotheads. choose up to two triggered modes with distinct player targets and grant free play to one target through their next end step
- Hazezon Tamar. schedule token creation at the next upkeep using that upkeep's permanent count
- Academic Probation. store a chosen-name casting restriction or a permanent action lock through the next turn
- Shield Dancer. redirect one matching source's next combat damage to itself
- Pygmy Hippo. have the defender activate mana abilities and clear their mana, then carry the cleared amount to the next main phase
- Wall of Dust. prohibit an event-associated creature from attacking during its controller's next turn
- Suppress. move a chosen player's whole hand to hidden exile and return that group at their next end step
- Glass Asp. schedule a life loss with a payment window before the recipient's next draw step
- Ertai's Familiar. prohibit phasing out until the source controller's next upkeep
- Halfdane. set source base stats from another target through the end of next upkeep
- Dwarven Sea Clan. schedule damage at end of combat for an opposing creature with a land predicate on its controller
- Fasting. replace the next draw step with optional skipping and life gain
- Living Breakthrough. restrict opponents' casting by the triggering spell's mana value through the controller's next turn
- Ral, Leyline Prodigy. install a spell-type cost reduction through the controller's next turn

## Choose and retain a name, number, color or type

- Tablet of the Guilds. retain two chosen colors, then count how many of them match the spell
- Crosis, the Purger. choose a color after payment and apply it to the combat recipient's revealed hand
- Liar's Pendulum. privately test a chosen name and a binary guess before deciding whether to reveal
- Rith, the Awakener. choose a color during resolution and count all permanents with that color
- Cabal Therapist. choose a nonland name after a reflexive sacrifice and apply it to the newly targeted player's hand
- Averna, the Chaos Bloom. choose a land from the pending cascade group before the nonland cast choice
- Creeping Renaissance. choose a permanent type and find all cards of that chosen type in one graveyard
- Teferi's Moat. keep a chosen color as an entry choice and prohibit attacks on the controller only
- Seal of the Guildpact. store two chosen colors and count both independently for each spell's cost reduction
- Hall of Gemstone. remember the active player's chosen color and replace the color axis of other land mana
- Jester's Scepter. track face-down exile, use one linked exiled card as payment, and compare its last name to the target spell
- Treva, the Renewer. choose a color during resolution and count matching permanents
- Darigaaz, the Igniter. choose a color, reveal the damaged player's hand, then count matching revealed cards for damage
- Veiling Oddity. trigger on removal of the last named counter in exile and grant temporary unblockability
- Persecute. choose a color, reveal a target's entire hand, and discard every match
- Void. choose a number and reuse it in battlefield and hand mana-value predicates
- Booby Trap. reveal draws of a chosen player and trigger on a separately chosen card name
- Psychic Allergy. count a chosen color of the step player's nontoken permanents for upkeep damage
- Shapeshifter. derive both continuous stats from a stored chosen number
- Escaped Shapeshifter. dynamically gain keywords per qualifying opposing creature while excluding a chosen name
- Barbarian Guides. choose a basic land type and grant its snow landwalk variant with a delayed return
- Apex Observatory. grant a free next cast matching the chosen type

## Loop turn-order choices or payments to completion

- Lim-Dûl's Vault. repeat a private library look and payment before ordering the retained group
- Dance with Calamity. repeat a choice loop while a running sum stays below its threshold
- Fiery Gambit. repeat a coin choice with a stop-or-lose distinction and conditional cumulative effects
- Plague of Vermin. repeat payments in table order until a full cycle passes with no payments
- Mana Clash. repeat paired random choices until both succeed in the same iteration
- Invoke Despair. repeat sacrifice, fallback loss and draw separately for successive permanent types
- Hoarder's Greed. repeat an entire life, draw, and clash sequence only when this player won
- Primal Adversary. use a repeated payment's exact count to set both counters and the cap on reflexive targets
- Old Man Willow. combine alternate sacrifice eligibility with a target chosen by a reflexive trigger
- Feather, Radiant Arbiter. repeat a mana payment once per selected legal new target before copying
- Spectral Adversary. repeat a payment and later select up to that many other permanents to phase out
- Bloodthirsty Adversary. open a reflexive trigger with target cap and free casts determined by the repeated payment
- Escape Detection. alternate payment requires returning a controlled creature satisfying a color filter
- Ruthless Radrat. support repeatable additional costs made by exiling several graveyard cards per payment
- Shrouded Lore. repeat optional payment and opponent selection from a shrinking graveyard choice group
- Dimensional Breach. recur each player's upkeep choice from a persistent exile group filtered by ownership
- Struggle for Sanity. alternate revealed hand selections between two players and move their chosen groups to different zones
- Forgotten Lore. repeat optional payment and opponent selection from a shrinking graveyard group
- Taste of Paradise. let a repeated distinct mana payment grow the life gain
- Development. repeat an opponent-permission choice three times, with token creation as the fallback for each refusal

## Apply conditional characteristics at entry

- The First Tyrannic War. use a cost symbol on a hand card to determine its counters on entry and govern later chapter effects
- Zameck Guildmage. install a creature entry replacement and pay a counter removal off a controlled creature
- Bitter Feud. choose two players on entry and double damage between either direction of the pair
- Callous Oppressor. allow an opponent's subtype choice on entry and expire the control change when this source untaps
- Tyrannical Pitlord. choose a different creature during entry and use the persisted selection as a static recipient
- Molten Sentry. flip a coin during entry and apply a different characteristic profile per result
- Clay Champion. count pairs of colored mana spent and apply the amount to entry and targeted counters
- Rescuer Sphinx. offer an optional return during entry and add counters only on success
- Living Lore. choose a card to exile from a graveyard during entry and keep the link
- Alpine Moon. choose a nonbasic land name during entry
- Council of the Absolute. choose a noncreature nonland name during entry
- Devouring Hellion. sacrifice a mixed group during entry and scale entry counters by the successful payment count
- Illusionary Terrain. choose two basic land types during entry and replace one with the other
- Sutured Ghoul. choose an arbitrary graveyard group and exile it during entry
- Frankenstein's Monster. exile X creature cards during entry or divert entry, and choose a different counter profile for each card
- Wood Elemental. sacrifice untapped Forests during entry and persist that count as characteristic stats
- Dracoplasm. sacrifice creatures during entry and set stats to their last power and toughness totals
- Sundering Titan. choose a land per basic land type and destroy the resulting group on entry or departure

## Model a draft choice or action before game setup

- Clara Oswald. choose a commander color before the game and double matching Doctor triggers
- Paliano, the High City. choose colors during draft with specific seat roles and persist the result
- Faceless One. record a commander color choice before the game and apply it to characteristics
- The Prismatic Piper. store a commander color choice before the game begins
- Aether Searcher. reveal and track the next drafted card's name during draft
- Arcane Savant. record a spell exiled before game setup from a player's drafted pool
- Cogwork Tracker. remember a player in draft and require attacks against that player
- Spire Phantasm. guess a card name during draft and check the stored result on entry
- Lore Seeker. add a booster pack during draft
- Lurking Automaton. store draft pick ordinals and use the highest same-name record as an entry amount
- Custodi Peacekeeper. store draft pick ordinals and use the highest same-name record as a target limit
- Cogwork Grinder. count removed cards during drafts and apply that count during entry
- Garbage Fire. store draft pick ordinals and use the highest same-name record as damage
- Pyretic Hunter. store draft pick ordinals and use the highest same-name record as an entry amount
- Noble Banneret. filter by the draft-noted set of card names for static bonuses

## Use the top or bottom position of a named zone

- The Fourth Doctor. grant one historic play from the library top per turn and link food to the actual play
- Nether Shadow. compare ordered graveyard positions for an off-battlefield trigger
- Soldevi Digger. move the top card from an ordered graveyard to the library bottom
- Aladdin's Lamp. replace the next draw with a variable-size look, keep one library top, and then draw
- Bone Dancer. act on an unblocked attacker, take a card from the defending player's ordered graveyard, and prevent its combat damage
- Volrath's Shapeshifter. copy rules text from the current top graveyard card while retaining an additional ability
- Temporal Aperture. keep a library top reveal and free play permission tied to the same incarnation until end of turn
- Anurid Scavenger. offer moving a selected graveyard card to library bottom instead of sacrificing
- Circling Vultures. offer a special discard from hand and refer to the top matching card in an ordered graveyard
- Krovikan Horror. observe an adjacent creature card in an ordered graveyard
- Tahngarth's Glare. let two players look at and reorder each other's library tops
- Barrow Ghoul. refer to the top matching creature in an ordered graveyard as upkeep payment
- Gurzigost. optionally assign damage as unblocked and move graveyard cards to library bottom as an upkeep payment
- Daniels, Temporal Agent. activate from graveyard with a cost that moves the source to library bottom
- Stunted Growth. let a target order an exact-size chosen hand subset on their library top

## Separate a group into piles and let another player choose

- Wand of Wonder. resolve a separate die result and optional cast group for each player's library
- Liliana of the Veil. one player separates a target player's permanents, then the target chooses a pile
- Warp World. reveal separate groups by player and put permanents in two ordered waves
- Abstract Performance. use two fixed exiled piles with different visibility, then cast only from the retained pile
- Queen Kayla bin-Kroog. select one eligible card at each separate mana value from the spell's discard group
- Do or Die. separate a targeted player's creatures and let that player choose which pile gets destroyed without regeneration
- Death or Glory. let an opponent choose which graveyard pile is exiled before returning the other group
- Bend or Break. let a different opponent choose a pile for every land owner, then destroy and tap the right groups
- Jace, Architect of Thought. separate a triggered debuff deadline, library piles, and a cast window for cards found in different libraries
- Hostile Negotiations. prepare two private piles with fixed boundaries, then reveal a selected pile
- Phyrexian Portal. separate hidden library cards into piles, choose a pile to exile, then search and shuffle the other pile into the library
- Split the Spoils. have the caster separate tracked cards into piles for an opponent to choose, then move both piles
- Stand or Fall. separate blockers into piles for each defending player and restrict blocking to their selected pile
- Camouflage. replace blocker declaration with partially random assignment of separately chosen piles

## Charge costs according to a paid cast variant

- Federation Resupply. alternate graveyard casting consumes a creature return and uses a special cast variant
- Welcome to the Fold. switch the target's required toughness based on the paid cast variant
- Open Communications. represent the beam me up cast variant
- Scotty, Miracle Worker. grant a cast variant to graveyard cards and restrict its cost components and timing
- There's Coffee in that Nebula. represent the beam me up cast variant
- Pharika's Spawn. condition entry counters and a sacrifice trigger on an escape cast
- Timeline Inquiry. test an alternate casting method before a follow-up discard
- Pattern Buffer Preservation. represent the beam me up cast variant
- Boarding Action. represent the beam me up cast variant
- Pure Energy. represent the beam me up cast variant
- Energize. represent the beam me up cast variant
- Transporter Malfunction. represent the beam me up cast variant
- Adversary by Algorithm. represent the beam me up cast variant

## Apply a quantity to a chosen group separately per player

- Desert Were-Worm. sum declared attackers' power and count qualifying attacks separately from other attacks
- Brightflame. include other creatures sharing a color with the selected one and count actual damage separately
- Blim, Comedic Genius. calculate each player's control-versus-ownership count after the transfer
- Erestor of the Council. compare each opponent's votes with the controller's choices and count the divergent opponents
- Reckless Crew. count Vehicles and Equipment separately, then attach to each created token
- Over the Top. reveal independently by each player's nonland count and keep all cards tied to that player
- Curse of Shaken Faith. count spells cast by the enchanted player separately from spell-copy events
- Melira, Sylvok Outcast. forbid player counters and permanent counters separately and remove infect from opposing creatures
- Eye of Doom. let each player choose a permanent and put a counter on their choice
- Equipoise. compare each player pair's permanent counts per type and choose the excess objects to phase out
- Searing Rays. choose a color and deal damage separately by each player's controlled creature count
- Raiding Party. each player taps a subset then chooses a proportional number of lands to protect

## Prevent damage by a chosen creature this turn

- Serene Sunset. prevent combat damage from an X-sized target group until end of turn
- Armament of Nyx. grant a host a keyword or prevent damage it deals according to the host's current types
- Soul Parry. prevent damage from a bounded set of announced creature sources
- Horn of Deafening. prevent this turn's combat damage by the selected creature
- Falling Timber. announce an extra damage-source target only when the separate sacrifice kicker is paid
- Shieldmage Elder. pay by tapping a chosen group of typed creatures, then grant source-side damage prevention
- Resistance Fighter. prevent this turn's combat damage by the selected creature
- Inquisitor's Snare. prevent damage by an attacking or blocking target and branch on that target's color for destruction
- Fend Off. prevent this turn's combat damage by the selected creature
- Lady Evangela. prevent this turn's combat damage by the selected creature
- Safeguard. prevent this turn's combat damage by the selected creature
- Subdue. combine source-side combat-damage prevention with a dynamic toughness bonus

## Redirect damage to a different recipient

- Treacherous Link. redirect damage from an Aura host to that host's controller
- Kor Dirge. choose a damage source and redirect damage between the announced creature targets
- Kor Chant. choose a damage source and redirect damage between announced creature targets
- Captain's Maneuver. redirect a bounded damage amount between two announced recipients
- Turn the Tables. redirect combat damage from a player to a selected attacker for the turn
- Glarecaster. redirect the next simultaneous damage event affecting a chosen union of object and player
- Kjeldoran Royal Guard. redirect combat damage from unblocked attackers to the source for the turn
- Flaming Gambit. give the targeted player or planeswalker controller the choice to redirect damage to a controlled creature
- Kill-Suit Cultist. replace the next matching damage event with destruction of its recipient
- Personal Incarnation. restrict an activation to source owner and redirect one damage to that owner
- Mirrorwood Treefolk. redirect only the next matching damage event from source to target
- Shimian Night Stalker. redirect all damage one chosen attacker would deal to the controller to this object

## Count actual counter placement, removal, or movement

- Churning Reservoir. check actual removal of a named counter from the controller's permanent this turn
- Goldberry, River-Daughter. move just the counter kinds absent from the recipient and test whether a counter actually moved
- Thief of Blood. remove counters from all permanents within this entry procedure and count the actual removal
- Thromok the Insatiable. set the devour counter total from the square of the actual sacrifice count
- Timecrafting. use different eligible sets for adding and removing counters, including actual suspended cards
- Magma Pummeler. bind counters removed during damage prevention to a later reflexive trigger amount
- Ice Cave. allow each noncaster to pay a spell's actual mana cost in turn for a conditional counter
- Skeleton Scavengers. attach a counter instruction to actual use of a regeneration shield under a dynamic activation cost
- Kyren Toy. let a mana activation choose the number of counters removed and add one to that amount
- Bring Low. use an instead amount when the actual target has a specified counter
- Matopi Golem. attach a counter instruction to actual use of a regeneration shield

## Handle face-up or face-down effects and choices

- Kaust, Eyes of the Glade. remember whether the exact combat damage source turned face up this turn
- Showstopping Surprise. turn a chosen creature face up if applicable, then use its updated power against every other creature
- Oblivious Bookworm. recognize either a face-down entry or a turn-face-up controlled by the player during the current turn
- Pyxis of Pandemonium. turn linked exiled cards face up, then move only the permanent cards under their owners' control
- Gift of Doom. optionally attach during the turn-face-up replacement itself
- Vesuvan Shapeshifter. copy as an entry or turn-up replacement and end the effect when the recipient turns face down
- Missy. preserve face-down reanimation characteristics and apply a separate villainous choice for each opponent
- Weaver of Lies. turn other currently face-up creatures with morph face down
- Aquamorph Entity. select characteristic profiles both during entry and on turning face up
- Karona's Zealot. turn-face-up trigger redirects damage from its source to a chosen creature through end of turn
- Maelstrom Djinn. grant an ongoing upkeep keyword alongside counters when turned face up

## Limit or expose an action from the command zone before casting

- Reyhan, Last of the Abzan. reproduce counters from last known information for a creature moved past the battlefield into the command zone
- Commander's Insight. count command-zone casts of the selected player, including multiple commanders
- Study Hall. count command-zone casts of the particular commander that received the mana
- Myth Unbound. discount only the specific commander by its own command-zone cast count
- Grizzlegom, Hurloon Hero. modify legal commander deck lands in addition to the attack effects
- Liesa, Shroud of Dusk. replace the commander tax with a life payment that scales per previous cast
- Maular, the Next Evolution. commander deck-building rule changes the color-identity constraint for selected cards
- The Everforger. modify Commander deck legality for two specified card classes
- Tolabow, Loch Rascal. extend Commander deck color identity during deck construction
- Valko Indorian. extend Commander deck color identity during deck construction
- Sahir, Visitor in Darkness. enable a command-zone upkeep trigger and count exact controlled life loss and ability resolutions

## Listen to damage or deaths within a window

- Syrix, Carrier of the Flame. bind one of the controller's Phoenixes as the damage source and test the creature-card departure history
- Impatience. bind a history predicate and damage recipient to the active player at each end step
- Final Punishment. count damage received by the target player this turn
- Arrow Storm. replace the damage amount and prohibit prevention when attack history meets the raid condition
- Trophy Hunter. trigger on a death filtered by source-specific damage history
- Tobias, Doomed Conqueror. count prior controlled nontoken creature deaths this turn
- Krovikan Vampire. find each target by death and damage history, then link returned cards to later loss of control
- Blazing Effigy. read source-specific damage history for same-name objects when calculating a death trigger
- Erg Raiders. inspect attack history and newly gained control before dealing end-step damage
- Suffocation. keep damage history including source spell color and prior source controller
- Discordant Spirit. count damage received by the controller this turn during another player's end step

## Read a prior step's actual damage or excess damage

- Aegar, the Freezing Flame. test excess damage and contributions from qualified sources earlier in the turn
- Spiteful Repossession. deal a different land-count difference to each qualifying opponent and count actual damage
- Unleash the Inferno. make the excess damage event produce a separate target with a mana-value limit
- Immortal Coil. count actual prevented damage and constrain the corresponding graveyard removal
- Jagged Poppet. discard from the damaged player's hand using the damage actually dealt
- Minion of Leshrac. track damage actually dealt after a sacrifice alternative, then tap the source only on positive damage
- Soul Burn. bound life gain by colored payment, damage actually dealt, and the recipient's prior relevant stat
- Mishra's War Machine. use actual damage dealt after a discard alternative to gate tapping the source
- Samite Ministration. bind a chosen prevention source and use the amount actually prevented for conditional life gain
- Mangara's Equity. use chosen-color damage sources and controller-or-permanent recipients to retaliate for actual damage
- Ballista Wielder. set a temporary blocking restriction only on the object actually damaged

## Retain a group beyond the resolving ability for a later trigger

- Bell Borca, Spectral Sergeant. keep the greatest mana value from all actual exiles across the current turn
- Kotose, the Silent Spider. link same-name search results across three specified zones to a single future play permission
- Kassandra, Eagle Bearer. search a single named card across three zones for a linked artifact
- March of Reckless Joy. choose at most two from the tracked exile group under a shared budget and a next-turn deadline
- Ian Malcolm, Chaotician. keep linked exile across players, with one spell per own turn drawn only from another player's cards
- Falkenrath Gorger. grant madness across nonbattlefield zones with a cost derived from each card
- Medomai's Prophecy. preserve a name across chapters and bind the reward to the first matching cast of the turn
- Candlekeep Inspiration. count an Adventure card as well as instants and sorceries across two owner-filtered zones
- Oracle en-Vec. retain a chosen creature group across a turn, require its attack, and destroy nonattacking members later
- Three Wishes. grant face-down play permissions for a tracked exile group with upkeep expiry and delayed graveyard move
- Reverse Polarity. count damage from artifact sources to the controller across this turn

## Apply mana spending restrictions by paid action

- Karfell Harbinger. restrict mana to foretell's special action and to spells of two allowed types
- Unblinking Observer. restrict mana to either a specific alternative cost or an instant or sorcery cast
- Celestial Dawn. apply color changes over several zones and widen only white mana's spending permission
- Cultivator Drone. allow alternative spend restrictions by spell color, ability source color, or payment symbol
- Qarsi Deceiver. restrict mana spending to face-down casting or a face-up special action
- Case File Auditor. grant a spell-type spending permission and trigger on a Case solve event
- Sunglasses of Urza. grant one-way color substitution as a standing payment permission
- Snowfall. let the land controller add mana in alternative amounts and restrict it to cumulative upkeep costs
- Adarkar Unicorn. restrict mana from a choice of pools to cumulative upkeep
- Harvest Mage. replace land mana with one selectable-color mana for the controller's turn

## Choose a group and operate on its complement

- Raging River. keep each defender's secret-like partition tied to the separate side chosen for every attacker
- Last One Standing. choose one creature randomly without targeting before destroying the complement
- Dimir Machinations. inspect and remove an arbitrary subset from another player's library, then reorder the complement
- Fight or Flight. separate the active opponent's creatures into two piles and restrict attacks to the chosen pile
- Centaur of Attention. store several separate die results on the permanent and replace a chosen subset on future combats
- Worldpurge. keep a chosen subset of each hand, shuffle the complements, and clear all mana
- Animal Magnetism. have an opponent choose from publicly revealed library cards, then move the chosen group and complement
- Reviving Vapors. select from a revealed group, use the chosen card's mana value, and move its complement
- Unstable Glyphbridge. choose a protected creature per player and destroy every other creature, gated by casting

## Choose a random member of an indicated group

- Grip of Chaos. reselect a target at random only for a spell or ability with exactly one target
- The Nipton Lottery. choose and remember a creature at random before a later sweep of every other creature
- Whims of the Fates. prepare three piles per player, then randomly select one of each player's piles for sacrifice
- Skyship Weatherlight. choose at random from just this object's linked exiled cards
- Elkin Lair. grant play permission to the player whose random card was exiled and add a delayed zone change for that card
- Haphazard Bombardment. select a random permanent from a filtered group only if a minimum count is maintained
- Friendly Fire. reveal a random card from a target's controller and damage both recipients with its mana value
- Blitzwing, Adaptive Assailant. randomly choose between two temporary keyword grants
- Cosmium Catalyst. randomly choose a card from a linked craft group for a free cast

## Count a card's same-name matches in a different zone

- Say Its Name. require two separate same-name cards besides the ability source and search the specified other zones
- Aven Shrine. count same-name cards in all graveyards using the triggering spell
- Brothers Yamazaki. suspend the legend rule conditional on an exact count of same-name permanents
- Legion Angel. move a same-name card from outside the game into hand
- Sheltered Valley. sacrifice other same-name permanents as an entry replacement
- Linessa, Zephyr Mage. pay by discarding a same-name card, then let one player select one controlled permanent per successive type
- Cephalid Shrine. price a triggered counter by same-name copies in every graveyard
- Cabal Shrine. count same-name cards in all graveyards for the triggering spell controller's discard
- Dwarven Shrine. calculate damage from same-name cards in all graveyards for a newly cast spell

## Read a result set from a previous move

- Demonlord Belzenlok. repeat a reveal-and-move sequence when the moved card exceeds a mana-value threshold
- Danse Macabre. add one player's previous sacrifice's toughness to the die roll and choose from the multiseat sacrifice result
- Foul Renewal. calculate toughness from the card actually returned and apply the negative value to the separate target
- Evolving Door. count the colors of the creature actually sacrificed, then find an exact match plus one
- Laboratory Drudge. count a graveyard cast and a graveyard activation as alternatives using the moved objects' original zones
- Tevesh Szat, Doom of Fools. look back at the object chosen and actually sacrificed by a previous optional instruction
- Morgue Burst. use a moved object's power for a later damage step
- Bioplasm. read the power and toughness of the top card just exiled if it was a creature
- Dubious Challenge. let an opponent take one of a tracked exiled group and put the remainder in play under the caster

## Record the number of uses of an ability during a turn

- Animal Friend. a granted trigger counts the original Aura's host's other attachments for the new token
- Intrepid Adversary. track a repeatable payment and its reflexive trigger count
- Priority Boarding. keep a die result in a once-per-turn reveal trigger and conditionally offer the revealed card
- Tainted Adversary. repeat a payment, then use the paid count and twice that count in a reflexive trigger
- Rose Room Treasurer. create a reflexive trigger only on one specific resolution count of a turn
- Kaito, Dancing Shadow. return one event contributor and increase the activation budget for this planeswalker
- Repeated Reverberation. delayed trigger listens once across alternative spell-cast and ability-activation events
- Resolute Veggiesaur. trigger on an exact ordinal die roll this turn
- Withering Wisps. cap activations per turn by a dynamic count of matching permanents

## Stop a reveal or exile sequence at a match

- Mind Funeral. stop a reveal after the fourth land and move every revealed card to the correct graveyard
- Collision of Realms. only players who actually shuffled qualifying creatures reveal until the required match
- Auspicious Starrix. stop a reveal at the Nth match and put only the matches onto the battlefield
- Divergent Transformations. preserve each creature's controller through exile and resolve a separate reveal loop for each
- Spoils of the Vault. reveal until a chosen name, exile nonmatches, and count the exiled group for life loss
- Shape Anew. let a target's controller sacrifice it and reveal from their library until a matching card
- Rally the Horde. repeatedly exile library cards in groups of three, testing the final card, and count nonlands across all groups
- Scalpelexis. repeat top exile in groups of four while a group has duplicate names
- Thought Dissector. reveal an opposing library until a matching card or X cards, move the match to play, and mill the rest

## Collect one choice for each player with correct recipients

- Consuming Tide. each player chooses a permanent, then a shared sweep preserves those choices and compares hand sizes
- Guff Rewrites History. collect per-player targets and keep each shuffled object and revealed replacement tied to that player
- Chaos Defiler. gather one choice per opponent and destroy one of the combined choices at random
- Stick Together. each player chooses a party assignment and sacrifices the rest of their creatures
- Zevlor, Elturel Exile. make a separate valid target choice per other opponent and preserve each copy's chosen target
- Fortunate Few. each player chooses an unchosen opposing permanent in turn, then destroy the complement
- Watchers of the Dead. let each opponent choose survivors in their graveyard and exile the complement
- Burning of Xinye. let each of two specific players choose and destroy a subset of their own lands

## Count creatures with distinct attacked defenders

- Apothecary White. count the distinct players being attacked, excluding planeswalkers and battles
- Commander Liara Portyr. count the players attacked and use the same value to limit exile and discount casting
- Ever-Watching Threshold. test the defenders chosen for an opponent's attack as a group
- Amber Gristle O'Maul. count distinct players being attacked only after the optional hand discard
- Pack Attack. count the distinct players attacked across the entire combat
- Custodi Soulcaller. count distinct attacked players and compare to mana value during target selection
- Astral Confrontation. discount a spell by distinct opponents currently being attacked
- Canal Courier. compare distinct players attacked by this creature and another attacker

## Retain exact players or turns from past battlefield control

- Hateful Eidolon. count attachments and their previous controllers as the creature leaves
- Halls of Mist. keep attack history from each creature controller's prior turn
- Dawn Evangel. use a dying creature's prior Aura attachments and their previous controllers
- Rocket Launcher. require continuous control since the beginning of the most recent controller turn
- Builder's Bane. count successful destroyed-target moves separately by each object's previous controller
- Arcum's Whistle. check continuous control of a target, offer its controller a mana-value payment, and enforce an attack or destruction
- Mad Dog. inspect source attack and control-acquisition history before self sacrifice
- Goblin Rock Sled. use attack history from the source controller's prior turn to block untapping

## Retarget an existing spell or ability

- Captured by the Consulate. redirect a single-target opposing spell to the Aura's host if legal
- Meddle. change a spell's single creature target to another legal creature
- Goblin Flectomancer. choose new legal targets for an existing stack object
- Quicksilver Dragon. retarget a single-target spell whose current target is this source
- Rebound. retarget a spell with a single player target to a different legal player
- Reflecting Mirror. compute activation X from a targeted spell and redirect its single player target
- Silver Wyvern. retarget an existing spell or ability with one current target of the source
- Sideswipe. allow selected target changes on an existing Arcane spell

## Route an optional draw or discard through a particular opponent

- Ennis, Debate Moderator. give a player a turn-end draw when a qualifying card left their exile during the turn
- Covenant of Minds. let an opponent choose the outcome for a revealed batch, moving the batch and drawing only on one branch
- Soldevi Sentry. attach an optional draw trigger for the chosen opponent to the specific regeneration shield
- Cabal Interrogator. let the targeted player reveal an X-sized hand subset before another player chooses a discard
- Fatal Lore. let an opponent choose a modal branch with different targeting and optional draw for that player
- Rakdos Augermage. privately track two hand reveals and let the other player choose each discard
- Malignant Growth. let another player draw an amount from source counters and use actual draws for damage
- Trade Secrets. let the same opponent repeat alternating draw instructions an arbitrary number of times

## Sum counters of one or several kinds across permanents

- Bounding Felidar. snapshot the affected group for a later life gain even when counters are prevented
- Vault 12: The Necropolis. aggregate one specific player counter kind across all players for a token count
- Hierophant Bio-Titan. remove counters across multiple creatures as part of casting and read their paid total
- Celestial Convergence. resolve ties in the highest life total only after the last omen counter leaves
- Sab-Sunen, Luxa Embodied. check parity of the total number of counters for combat and for a follow-up instruction
- Lumbering Megasloth. sum all counters across both players and permanents for a cost reduction
- Soul Echo. ask an opponent to set a temporary replacement that consumes source counters instead of damage
- Rumbling Ruin. snapshot a counter sum and prohibit blocks by opponents' creatures with power under the resulting threshold

## Use last known values when resolving damage or counters

- Anax, Hardened in the Forge. branch on the departed creature's last known power and create the corresponding number of tokens
- Jason Bright, Glowing Prophet. compare last known power with last known base power at death
- Ib Halfheart, Goblin Tactician. use the sacrificed attacker's last known damage source against its own blockers
- Avatar Destiny. keep the enchanted creature's last known power and order the mill and optional Aura movement
- Kalitas, Bloodchief of Ghet. read both last known power and toughness of the creature actually destroyed this way
- Tom, Bert, and William. use the object's last known type at death and apply a type change to a returning permanent
- Ob Nixilis of the Black Oath. copy an activated ability onto an emblem and read the last known power of a creature paid as a cost
- Word of Blasting. use a destroyed target's prior mana value and controller for a damage follow-up

## Apply first-strike, combat or damage restrictions by a keyword family

- Tolaria. remove banding and the entire bands-with-other family for the turn
- Maze's Mantle. grant the Aura host a temporary keyword when it has a matching keyword family
- Master of the Veil. turn a creature with the morph keyword family face down
- Backslide. turn a creature with the morph keyword family face down
- Coralhelm Chronicler. filter library choices by kicker keyword family
- Venerated Teacher. filter by the level-up keyword ability family for an entry counter effect
- Staff of the Ages. suppress landwalk's restriction for all creatures

## Calculate attack or defend conditions from the chosen defender

- Robber of the Rich. use the defender's hand size before exile and permit later casts on turns a Rogue attacked
- Vantress Gargoyle. read the relevant defender's graveyard and the blocker controller's hand
- Chained Throatseeker. restrict attack declaration by a defending player's counters
- Crown-Hunter Hireling. restrict attack declaration by the defending player's designation
- Arcum's Sleigh. condition activation during combat on the relevant defending player's land types
- Kjeldoran Guard. check defending player's land condition and install a linked delayed leaves trigger on a target
- Reaper of Night. test the defending player's current hand count at attack and resolution

## Copy previous characteristics using chosen battlefield or exiled cards

- Mysterious Stranger. distribute targets across populated graveyards, then offer a random copy of an exiled card
- Denry Klin, Editor in Chief. choose a counter kind as an entry replacement and copy the source's whole counter map later
- Eye of the Storm. copy linked exiled cards with the triggering caster bound separately from the enchantment controller
- Elite Arcanist. bind a free cast copy and the selectable X to the specific initially exiled card
- Leori, Sparktouched Hunter. select a planeswalker type and copy later abilities of a matching source
- Dominion Saboteur. copy a permanent's characteristics and separately snapshot the original object's counters on entry
- Soul Separator. copy an exiled card with characteristic overrides and make another token from its exiled characteristics

## Grant a triggered ability to another object

- Skyway Robber. grant the damage trigger only to a creature cast by escape
- Requiem Monolith. grant a trigger to another creature, then let its controller decide whether to cause damage
- Withercrown. grant a trigger to the enchanted creature with a choice tied to whether it is sacrificed
- Combadge. grant an attack trigger with a condition about a differently equipped creature
- Touch of Moonglove. grant a temporary death trigger restricted by a prior damage source
- Mindbender Spores. permanently grant an untap restriction and upkeep trigger to a blocked creature
- The Inner Light. attach a turn-long combat-damage draw trigger to a chosen creature with the chapter controller as recipient

## Read the value paid during casting or activation

- Font of Agonies. trigger on paid life only and read the amount paid
- Nahiri's Wrath. snapshot aggregate mana value of the cards paid as a discard cost and preserve the declared target cap
- Arcbound Wanderer. modular counter amount uses a color count from the casting payment
- Wumpus Aberration. remember that a specific symbol was spent on casting and let the chosen opponent put a creature into play
- Moonhold. test different spent mana colors to apply independent casting or land restrictions
- Glava, Five-Advents Mage. change an announced X value after casting or activation without changing the paid cost
- Drowner of Truth. test whether colorless mana was spent on the cast trigger and create mana-producing tokens

## Temporarily prevent a particular activated or casting action

- Linvala, Shield of Sea Gate. tie attack, block, and activation prohibitions to the same chosen nonland permanent and deadline
- Aurelia's Fury. tie tapping and casting restrictions to actual damage recipients, including prevention and partial damage
- Sen Triplets. bind simultaneous ability and casting restrictions, public information, and permission to use another hand
- Dovin Baan. combine a duration-scoped activation prohibition with a power modification and a separate untap-limit emblem
- Null Chamber. prohibit playing lands or spells with either persisted chosen name
- Cornered Market. restrict spells and lands by same-name nontoken permanents
- Stabilizer. prohibit cycling activations from hand

## Track which objects paid a cost

- Soulblast. sum the last known power of every creature sacrificed as part of paying for the spell
- Swallow Whole. bind a creature tapped to pay an additional cost to a later counter instruction
- Charmed Pendant. produce mana from the colored symbols of a card milled as payment
- Sword of the Ages. read power of sacrificed objects from activation payment and move those exact cards and the source afterward
- Mind Extraction. use the colors of the creature sacrificed in casting to filter a revealed hand discard
- Keldon Battlewagon. use the power of a creature tapped as activation payment
- Unerring Sling. bind the creature tapped as payment and use its power against a combat target

## Charge payment during attack or block declaration

- Rigo, Streetwise Mentor. count qualifying declarations per defender rather than all attackers together
- Leviathan. charge a sacrifice during attack declaration
- Hipparion. require defending player payment before a block against an attacker at a power threshold
- Reclamation. require land sacrifices per matching attacker at declaration
- Heat Wave. impose a life payment per qualifying declared blocker
- Exalted Dragon. charge a land sacrifice during attack declaration

## Count unique names or subtypes in a group

- Chief Montgomery Scott. count distinct land names and install separate entry counter types on the chosen card
- Ensign Pavel Chekov. use a distinct-name count and let the controller choose one matching exiled card per owner for ongoing permissions
- Pick the Brain. compare to the name of the exiled card when searching three zones, gated by graveyard type diversity
- Mask of Intolerance. count distinct basic land subtypes for the active upkeep player's damage
- Thoughtbound Primoc. give control to the unique leader by matching subtype count
- Polluted Cistern. count distinct card types across a single milled batch

## Grant an activated ability temporarily

- Iron Fist, Living Weapon. grant an activated ability based on the source's power for the rest of turn after a targeting event
- Havengul Lich. remember which specific graveyard spell gets cast, then temporarily borrow its activated abilities
- Surestrike Trident. grant the Equipment host an activated ability whose cost detaches this Equipment and whose damage source is the host
- Ninja's Kunai. grant an Equipment host an ability whose cost sacrifices the Equipment while the host deals the damage
- Blazing Torch. grant a host a damage ability that sacrifices the attaching Equipment
- Defiling Tears. temporarily grant an activated ability along with type-independent color and stat changes

## Grant or remove static keywords for a lasting duration

- Selective Adaptation. pick at most one card per keyword category while preserving the choice of the eventual permanent
- Favorable Destiny. grant an Aura host a keyword based on another permanent its controller controls
- Guardian of the Ages. permanently remove and add keywords when a creature attacks a specified defender
- Nature's Blessing. choose whether to add counters or grant one of several permanent keywords
- Flowstone Sculpture. select counters or one of several permanent keywords during resolution
- Sorin, Ravenous Neonate. permanently gain control and add a subtype, then condition a keyword counter on another qualifying permanent

## Grant private viewing of linked face-down exile

- Wonderscape Sage. inspect the paid-for land's subtype in last known information before applying discard
- Gustha's Scepter. allow private inspection and selective returns until control of the source changes
- Blightwing Bandit. bind the active opponent independently of the caster and let the controller inspect the card
- Thirsting Axe. inspect the equipped creature's prior combat damage filtered by recipient kind
- Cogwork Spy. allow private inspection of the next card drafted from the same pack
- Jacob Hauken, Inspector. put a hand choice into linked face-down exile and grant viewing before an optional paid transform

## Read as individual control in nonteam games

- Khorvath's Fury. partition players into friend or foe and use per-player hand sizes for different outcomes
- Bull-Rush Bruiser. resolve team control as own control in individual games and inspect another controlled subtype
- Aurora Champion. resolve team control as own control in individual games and check another controlled subtype
- Combo Attack. resolve team control as own control in individual games and apply two power-based damage sources
- Azra Bladeseeker. map own team to the controller in individual games and draw only for that player's successful discard
- Sickle Dancer. resolve team control as own control in individual games and check another controlled subtype

## Read maximum, sum or an aggregate from a tracked group

- Hero of Bretagard. aggregate cards exiled from hand and permanents exiled by a controlled effect without double counting
- Convert to Slime. aggregate mana values of objects actually destroyed and apply delirium afterward
- Stitcher Geralf. select from the actual mill batch, then sum the exiled cards' powers from last known information
- Alexander, Ship's Fool. find the maximum mana value among cards revealed separately by all players and aim at a random opponent
- Naya Soulbeast. aggregate mana values of one revealed card per player and use them as this spell's entry counter amount
- Heretic's Punishment. read the maximum mana value among cards just milled

## Reveal a subset of a hand before choosing among it

- Nebuchadnezzar. randomly reveal an X-sized subset of a hand and discard only chosen-name matches
- Sacellum Godspeaker. let a player reveal a matching subset of their hand and use the actual count for mana
- Arsenal Thresher. reveal a chosen matching hand subset during entry and count the revealed cards for entry counters
- Phosphorescent Feast. reveal a chosen hand subset and aggregate colored mana symbols
- Fall. reveal a random hand subset and discard only nonlands in that subset
- Invasion of Tarkir. allow revealing a chosen hand subset and use its size in a reflexive damage trigger

## Trigger from costs paid or declined

- Timeline Culler. alternative casting cost may be paid from a graveyard for a specific re-exile mechanic
- From Under the Floorboards. replace both token creation and life gain when a specific alternative cost was paid
- Katara, Seeking Revenge. test whether an extra casting cost was paid before applying the discard branch
- Shah of Naar Isle. perform optional draws per opponent when an echo cost is paid
- Heart of Bogardan. trigger on declining cumulative upkeep and share a formula between the target player and their creatures
- Balduvian Fallen. count two colors in a paid cumulative upkeep cost and use the total for a temporary bonus

## Attach or reattach when the current host leaves

- Takklemaggot. reattach a returning Aura or change its type and grant an upkeep trigger for the former host controller
- Infectious Rage. choose a random legal attachment for an Aura returning after a host dies
- Kudzu. let the prior land controller attach the same Aura to another legal land after destruction
- Steam Vines. destroy an Aura host, damage its former controller, then let that player reattach the Aura
- Grifter's Blade. choose a legal attachment during entry and enter already attached

## Bind a casting permission to one exiled group

- Chiss-Goria, Forge Tyrant. attach affinity to an artifact spell cast through a one-turn tracked exile permission
- Grimoire Thief. grant private viewing of linked exiled cards without casting permission
- Bane Alley Broker. grant private viewing of linked exiled cards without casting permission
- Flameshape. exile looked-at cards face down and gate the linked play permission on subtype presence
- The Omenkeel. grant land-only permission from an exiled group sized by actual combat damage

## Bind a reflexive trigger to the chosen or moved object

- Summon: Kujata. a reflexive trigger remembers the discarded card rather than the cards drawn after it
- Argentum Masticore. link a reflexive trigger to the discarded card's mana value, including zero
- Mount Velus Manticore. read a just-discarded card's type count in a reflexive damage trigger
- Flamethrower Sonata. use a discarded instant or sorcery's mana value in a reflexive damage trigger despite the later draw
- Megatron, Destructive Force. use sacrificed artifact's mana value in a reflexive trigger and redirect excess damage with conditional conversion

## Cap a specific counter quantity

- Rasputin Dreamweaver. cap one counter kind and preserve whether a permanent began the turn untapped
- Clockwork Steed. choose up to X subject to a per-kind counter cap
- Clockwork Beast. choose up to X counters subject to a per-kind cap during activation
- Clockwork Avian. choose up to X counters subject to a per-kind cap
- Clockwork Swarm. choose up to X counters subject to a per-kind cap

## Change blocker assignments during combat

- Tuvok, Chief Tactical Officer. change a declared attacker's defender without changing its attack history
- Sorrow's Path. swap two blockers' assignments only if both complete replacement assignments are legal
- False Orders. remove a blocker, revert sole-blocker assignments, and allow a legal new assignment
- Balduvian Warlord. reassign a blocker and undo blocked state on previously sole-blocked creatures
- General Jarkeld. swap only exclusive blockers between two attackers after testing legality

## Count casts from a specific zone, player or type

- Yidris, Maelstrom Wielder. grant cascade only to spells cast from a specific zone during the turn
- Sandstalker Moloch. filter opponents' cast history by spell color and use it as an intervening condition
- Mercadian Atlas. test whether the controller played a land this turn
- Predatory Advantage. filter cast history by creature type and bind it to each opponent's end step
- Grim Reminder. compare a searched card's name with opponents' spells cast this turn

## Grant an ongoing characteristic-dependent attack or block exception

- Dynaheir, Invoker Adept. waive summoning sickness for activation only and bind a later ability copy to a minimal paid cost
- Karsus Depthguard. exempt an attacker from defender if its current power meets a threshold
- Dragon Hunter. ignore flying's blocking restriction for a specified attacker subtype
- Pipsqueak, Rebel Strongarm. prohibit attacking alone unless the attacker has the named counter
- Chaos Lord. waive summoning sickness unless the source entered this turn, and condition upkeep control on board-count parity

## Multiply or clamp a damage replacement

- Impact Resonance. find the greatest single source-recipient damage amount in turn history before allocating divided damage
- Ajani Steadfast. cap damage to the emblem controller or their planeswalkers separately for each source
- Equal Treatment. replace any positive damage event with a fixed amount this turn
- Hazduhr the Abbot. redirect a bounded amount of a selected creature's damage to the source
- Ward of Piety. redirect a bounded amount of damage away from the Aura host to a chosen target

## Persist an effect until a linked card is cast

- Glamorous Outlaw. grant a land an activated mana ability until the specifically exiled card is cast
- Shattered Seraph. grant a land a mana ability until a tracked exiled card is cast
- Rakish Revelers. grant a land a mana ability until a tracked exiled card is cast
- Masked Bandits. grant a land a mana ability until a tracked exiled card is cast
- Spara's Adjudicators. grant a land a mana ability until a tracked exiled card is cast

## Read an object or player's previous counters after a move

- Vastwood Hydra. choose recipients and a division without targeting during resolution, using the creature's previous counters
- Shadow Urchin. look up the outgoing creature's last known total counter count for an exile permission
- Ochre Jelly. delay a copy using the departed object's last known counter count and copiable values
- Tawnos's Coffin. track Aura attachments and all counter kinds across a linked exile and return
- Vampiric Embrace. trigger from prior damage by the Aura host and award the counter to that host

## Recheck a dynamic counter threshold when it changes

- Bomb Squad. trigger on the first crossing of the fuse threshold for the same creature, then remove counters and destroy
- Evolved Spinoderm. select complementary continuous keywords using a source counter threshold
- Glyph of Delusion. filter targets by linked past block and grant permanent counter-dependent abilities
- Homarid. condition static stats on an exact source counter count
- Tidal Influence. condition a global color-based stat adjustment on an exact counter count

## Require other attackers or blockers in the same declaration

- Okk. require a stronger participant in the same attack or block declaration
- Orcish Conscripts. impose a minimum count of other combat participants in the same declaration
- Ekundu Cyclops. require a specific creature to attack if any other controlled creature attacks
- Scarred Puma. require other attackers of a specified color group
- Viashino Bey. require the whole controlled creature group to attack if this creature attacks

## Search several zones for all matches by name

- Invasive Surgery. search three zones for cards matching a spell's name, gated by graveyard type diversity
- Lost Legacy. choose a constrained name, exile matches in three zones, and draw based only on moves from hand
- Dispossess. choose an artifact name and exile all selected matches from three zones
- Lobotomy. choose a nonbasic card in a hand and search three zones for same-name cards to exile
- Reap Intellect. exile up to X hand choices and search three zones for each chosen card's name

## Use an exact game or state designation in a filter

- Donna Noble. share a damage trigger between paired creatures and preserve the damaged player
- Scion of Halaster. grant a commander creature a first-draw replacement that privately sorts and then draws
- Goblin Glory Chaser. use the renowned designation instead of treating it as a counter
- Polis Crusher. filter a combat damage trigger by monstrous designation and the target player's control
- No Quarter. compare paired creatures' power in both block directions and destroy the weaker counterpart

## Allow an exception to a continuous restriction by payment

- Leonin Arbiter. allow a player to pay for an exemption from a continuous restriction
- Damping Engine. restrict the unique leader by permanent count, with a payable exception for the rest of turn
- Volrath's Curse. allow a permanent's controller to buy a turn-long exception to an Aura restriction
- Lost in Thought. allow a permanent controller to buy a turn-long exception to an Aura restriction

## Allow another player to pay an optional or unless cost

- Infernal Offering. make two independent opponent choices and pay off only players who actually sacrificed in the first clause
- Chisei, Heart of Oceans. offer a choice of any permitted permanent and counter kind as upkeep payment
- Tidal Flats. offer payments separately for each nonflying attacker and grant keywords to that creature's corresponding blockers
- Rhystic Syphon. offer payment to the target player, otherwise make that player lose life and the caster gain life

## Check whether a set shares at least one color

- Well-Laid Plans. compare distinct creature source and recipient for a shared color before prevention
- Guard Dogs. choose a controlled permanent and prevent a target's combat damage while the two share a color
- Dead Ringers. compare two targets' complete color sets before a grouped destruction
- Common Cause. detect a shared color across a collection of nonartifact creatures

## Compare counts with relative attacking or defending players

- Goblin Goon. compare creature counts with attacking or defending players when evaluating combat declarations
- Hooded Horror. compare defending player's creature count with the table maximum, allowing ties
- Mogg Toady. compare creature counts with attacking or defending players for combat restrictions
- Monstrous Hound. compare land counts with attacking or defending players for combat restrictions

## Condition other static effects on current attachment state

- Bride's Gown. condition an Equipment bonus on a named Equipment attached to a controlled creature
- Groom's Finery. condition an Equipment bonus on a named Equipment attached to a controlled creature
- So Tiny. apply alternative Aura modifiers based on the host controller's graveyard count
- Predator's Gambit. grant an Aura host a keyword if its controller has no other creature

## Count a particular player's hand size for a different object

- Teachings of the Archaics. compare opponents' hand sizes with the controller's and select exactly one draw amount
- Ms. Marvel, Kamala Khan. bind the count to the targeted spell and update base power as the turn's hand size changes
- Bargaining Table. derive X activation payment from one selected opponent's hand size
- Pulse of the Dross. let a target reveal a hand subset for selection, then compare remaining hand sizes for self return

## Count only the objects actually discarded

- Azula, Ruthless Firebender. count players who actually discarded in the attack's effect
- Skull Raid. subtract the actual discard count from the requested count and draw the difference
- Forget. draw the number of cards the same target actually discarded during the prior step
- Tainted Specter. offer a chosen player topdecking as a discard alternative and branch on actual discard

## Detect cards moving as a batch rather than once per card

- Indominus Rex, Alpha. choose a private discard batch on entry and derive multiple counter kinds from it
- Storyweave. attach an extra entry counter rider to every member of a single subsequent entering batch
- Stonebinder's Familiar. batch exile moves during the controller's turn and limit the trigger to once per turn
- Dennick, Pious Apparition. batch creature-card moves into graveyards from every zone and limit the trigger to once per turn

## Find whether a permanent blocked or was blocked earlier

- Time to Reflect. filter targets by past block relationships and opposing subtype
- Glyph of Reincarnation. use historical block pairs and controllers to choose separate returns for creatures destroyed this way
- Fyndhorn Druid. test death trigger source's prior blocked state this turn
- Sea Troll. allow regeneration only using past block pair and opponent creature color

## Grant a restriction or effect only while the granting source is present

- Hot Pursuit. persist a goad only while an enchantment remains and test the number of players who lost
- Exchange of Words. exchange text boxes while the same enchantment stays on the battlefield
- Blade of Shared Souls. copy the creature while the same Equipment remains attached to the copy's recipient
- Scarwood Bandits. offer any opponent a payment window before a source-lifetime control effect

## Grant goad or an attack obligation through a defined expiry

- Jon Irenicus, Shattered One. give another player a permanent with lasting goad and a sacrifice prohibition
- Serene Sleuth. count goaded creatures and clear their goad designations
- Balefang the Unslayable. create a named token under an opponent and goad that tracked token with unrestricted expiry
- Kang, Suspicious Captain. apply goad to two objects with expiry tied to controller and incarnation

## Install a death-to-exile replacement for a group

- Unnatural Aggression. install a temporary death replacement on the second fight target
- Malicious Malfunction. combine a global stat reduction with a turn-long death-to-exile replacement
- Flaying Tendrils. combine a global stat reduction with a turn-long death-to-exile replacement
- Jetsam. offer a free graveyard cast separately per opponent and mark future graveyard moves for exile instead

## Modify transfers according to the cause of the event

- Verity Circle. tap triggers distinguish declaring an attacker from other tap events
- Psychogenic Probe. report who shuffled and distinguish shuffles caused by spells and abilities
- Widespread Panic. trigger on shuffles caused by the shuffling player's own spells or abilities
- Urza's Miter. trigger on a move to graveyard while excluding sacrifices from the action cause

## Prevent damage to and from the same object

- Kiora, the Crashing Wave. prevent both damage channels for the same selected permanent through the next-turn deadline
- Dovin, Hand of Control. prevent damage both from and to the same opponent-controlled object until next turn
- Azorius Ploy. apply two combat damage preventions with the target bound as source and as recipient
- Soratami Cloud Chariot. apply source and recipient combat-damage prevention for the same target

## Read cards that entered under a player this turn

- Arboria. qualify a defender from both casting and entry history during that player's last turn
- Ephara, God of the Polis. check another creature's entry under a particular controller during the previous turn
- Flying Drone. discount an activation using another qualifying creature's entry history
- Shaile, Dean of Radiance. filter battlefield creatures by their zone-change and controller history this turn

## Replace mana produced by particular sources

- Damping Sphere. replace the entire mana output of a land only when that activation produces at least a given amount
- Chaos Moon. branch on board-count parity and install temporary stat and mana-production rules
- Pale Moon. replace mana produced by nonbasic lands for the turn
- Deep Water. replace mana from lands the controller taps for the turn

## Require an attacker to attack a particular defender

- Public Enemy. compel attacks on the Aura host's controller without changing legality
- Nahiri, the Unforgiving. apply an until-next-turn required attack to a particular creature without including planeswalkers as eligible defenders
- Walking Desecration. require attacks by creatures of a type chosen during resolution
- Gideon, Battle-Forged. require a chosen attacker to attack this planeswalker on its controller's following turn

## Require particular mana in the variable portion of X

- Drain Life. limit the variable mana payment to black and cap life gain using the damage recipient's prior characteristic
- Crypt Rats. restrict only the variable component of an activation payment to black mana
- Atalya, Samite Master. require a specific color for the variable part of a modal cost
- Crimson Hellkite. constrain a variable activation payment to one mana color

## Retain a player designated at trigger time

- Vendilion Clique. reveal an optionally chosen card from a previously inspected hand and retain the targeted player for the draw
- Stalking Leonin. retain a secret player choice, then reveal it as a once-only activation cost
- Garland, Royal Kidnapper. retain control only while a specific other player stays monarch
- Fire Giant's Fury. retain the damaged player and grant tracked exile permissions with the next-turn deadline

## Route a combat choice through the defending player

- Drana, the Last Bloodchief. let the defender choose from the attacker's graveyard without making that creature card a target
- The Celestial Toymaker. build two distinct private piles and let the defending player choose which destination each pile takes
- Erithizon. let the defending player choose a triggered ability's target
- O-Kagachi Made Manifest. let a defending player choose a graveyard card and read its mana value after returning it

## Use a typed or colored property of a revealed card

- Gandalf, Westward Voyager. compare every revealed card's types with the triggering spell, then copy once for any match
- Swindler's Scheme. compare a revealed card's types to the triggering spell and let the original caster cast it if matching
- Cerebral Eruption. read a revealed card's mana value and types, then damage one opponent and that opponent's creatures
- Check for Traps. branch on properties of a just-exiled card and choose the correct player for loss

## Add a cost modifier to a granted cast

- Ethereal Valkyrie. create foretell permission on the specific card exiled privately from hand and adjust its cost
- Invasion of Gobakhan. grant an opponent play permission with an additional spell cost for the exiled card
- Uvilda, Dean of Perfection. grant two triggers to a linked exiled card and add a discounted cast permission after its final counter removal

## Change a printed text word for the affected object

- New Blood. replace the chosen creature type in the rules text and type line of a stolen permanent
- Swirl the Mists. override every color word in each affected object's rules
- Balduvian Shaman. replace a text color word and grant cumulative upkeep to that permanent

## Choose one item per type without reuse

- Revival Experiment. choose one card per permanent type, with types assigned distinctly, then count successful returns
- Noxious Vapors. each player keeps one card per color with distinct assignment and discards other nonlands
- Throne of the Grim Captain. require distinct craft materials of four subtypes

## Compare a player's total against every other player

- Battle Angels of Tyr. compare the player struck with each other player by hand size, lands and life
- Gor Muldrak, Amphinologist. compare all players for a minimum even with ties and give tokens only to the tied players
- Greener Pastures. compare the step player's permanent count with all other players and give that player the result

## Exchange battlefield control between two players

- Cultural Exchange. exchange control of two equal-size chosen groups with separately targeted controllers
- Twist Allegiance. swap two players' creature groups temporarily, then untap and grant haste to both tracked groups
- Juxtapose. each player chooses among tied greatest-value permanents, then exchange control per type

## Filter damage by its controller and combat or noncombat status

- Grisly Sigil. branch on noncombat damage history for a chosen permanent
- Oracle's Attendants. select and filter one damage source and redirect that object's damage to this permanent
- Marchesa, Resolute Monarch. inspect controller's combat damage history since their previous turn

## Grant play or casting permission to a card's owner

- The Aesir Escape Valhalla. link the exact exiled card across saga chapters and recover its mana value and owner
- Zero, Incorporeal Sensate. grant the owner play permission with an additional casting cost for the exiled card
- Prowl, Stoic Strategist. grant linked play permission to the owner of an optionally exiled tapped target

## Keep a permanent's controller associated after an operation

- Underdark Rift. use a die result as a variable insertion depth in the former controller's library
- Soul of Emancipation. remember the prior controllers of the destroyed targets and create a token per permanent for those controllers
- Codespell Cleric. retain the source spell's position in its controller's cast sequence until its entry

## Limit a permission to one use per turn

- Share the Spoils. one play per active player from a shared linked exile pool, with a follow-up when played
- Raul, Trouble Shooter. once-per-own-turn permission filtered by precisely which cards were milled this turn
- Hauken's Insight. grant one free play per controller's turn from owned linked face-down exile

## Observe the mana colors and totals spent casting

- Clockwork Servant. count the maximum amount paid in any one color and gate an entry trigger on it
- Bladecoil Serpent. count paid colored pairs independently for entry effects
- Henge Walker. condition entry counters on a minimum payment in one mana color

## Read life loss or gain during a specified turn

- Papalymo Totolymo. iterate only opponents who lost life this turn and act on each one's highest-power creature
- Regna, the Redeemer. check whether any member of the controller's team gained life this turn
- Shanna, Purifying Blade. cap a variable resolution-time payment by the controller's life gain this turn

## Retain cards drawn in one step for a later choice

- Casting of Bones. constrain the discard choice to cards drawn earlier in the same ability
- Krovikan Sorcerer. constrain the discard choice to the cards drawn earlier in the same ability
- Soldevi Sage. constrain the discard choice to the cards drawn earlier in the ability

## Reveal the first draw of each turn

- Keranos, God of Storms. make the first drawn card public during the draw and trigger on which class of card was revealed
- Rowen. reveal each turn's first draw and trigger when that revealed card matches
- Primitive Etchings. reveal each turn's first draw and trigger when the revealed card matches

## Skip or replace a step or phase

- Elfhame Sanctuary. skip a future step based on whether a search was chosen rather than whether it found a card
- Fatespinner. player selects a phase or step category and skips all its occurrences that turn
- Time Vault. optionally replace the beginning of a turn with a skipped turn and untap the source

## Store chosen colors independently of a card's current colors

- Circle of Affliction. use a persisted chosen color to filter a damage trigger with optional payment
- Chromatic Armor. choose and replace a persistently stored color with a counter-sized activation cost
- Alloy Golem. make a stored chosen color a continuous characteristic

## Add one counter kind per object in a pending move

- Arwen, Mortal Queen. place multiple different counter kinds on different permanents within one instruction
- Blue, Loyal Raptor. apply a vector of distinct counter kinds from one object's state during entry

## Apply a type or name filter to the source of a spell or ability

- Skophos Maze-Warden. filter a targeting trigger by the controller and name of the source of an ability
- Kai Winn, Faithless Leader. filter activation events by the stored chosen name of the ability source

## Associate a granted spell with original and alternative costs

- Ninja Teen. class level grants a special alternate casting cost and graveyard access
- Scourge of Nel Toth. alternate graveyard casting pays both colored mana and a sacrifice cost

## Bind a copy to a particular new target

- Frontline Heroism. copy the original spell and bind its target to the specific token just made
- Beamsplitter Mage. copy a spell with a forced different legal target chosen before copying

## Bind two choices with a common controller

- Barrin's Spite. have the common controller of two targets choose one to sacrifice and bounce the other
- Retribution. let the common opposing controller choose one target to sacrifice and give the other a counter

## Choose a stat value using another creature's present characteristics

- Unruly Krasis. compute a targeted creature's base stats from the attacking source's power
- Sworn Defender. set temporary base stats using a paired combat creature's current stats

## Convert an object when a state condition becomes true

- Garruk Relentless. create a state trigger when the source reaches a loyalty threshold and transform it
- Student of Elements. trigger on a current keyword becoming true and flip the source

## Count casts by all players before the current spell

- Magus of the Mind. count spells cast by everyone this turn and give free play permission for the exiled batch
- Erayo, Soratami Ascendant. trigger on the turn's exact ordinal spell across all players and flip the permanent

## Derive a cost from another object's printed mana cost

- Araumi of the Dead Tide. grant encore at the specific graveyard card's printed mana cost
- Merseine. let the Aura host's controller activate its ability with a cost equal to the host's mana cost

## Let a player inspect or order another library's top cards

- Coral Fighters. let the controller look at the defending player's top card and optionally move it to bottom
- Vexing Arcanix. let a target player choose a name and branch on whether their revealed top card matches

## Look at a specific face-down permanent privately

- Aven Soulgazer. grant a player private access to a selected face-down permanent
- Smoke Teller. grant a player private viewing of a selected face-down permanent

## Make tokens with their own static or triggered rules

- Tarmogoyf Nest. grant a land an ability that creates a named token with a baked-in characteristic ability
- Nivea, Beloved Battlemage. create a named legendary token with a defined set of static and keyword abilities

## Observe an opposing spell targeting the controller

- Rayne, Academy Chancellor. trigger on opposing targeting of the controller or their permanents, with two optional draw instructions
- Dormant Gomazoa. trigger when the controller is targeted by a spell

## Prevent entering replacement from losing a previous event

- Spiny Starfish. count actual regenerations of this same permanent during its current incarnation
- Otherworldly Escort. return the same card with entry counters and attach ongoing subtype and ability changes to its new incarnation

## Produce a mana pool from symbols of a specified card

- Elemental Resonance. produce a mana pool matching the mana symbols of an Aura's host
- Sanity Grinding. count colored mana symbols across a group of revealed cards

## Reduce activation costs according to their announced target

- Belt of Giant Strength. compute an equip discount from its declared creature target before paying
- Ghostfire Blade. reduce an equip activation cost according to the announced target's color

## Reduce costs by number of announced targets

- Hinata, Dawn-Crowned. charge or reduce for declared target slots on both sides of casting
- Phyrexian Purge. derive additional life payment from the number of announced targets

## Run a delayed action at the next main phase of the current turn

- Conduit of Emrakul. schedule mana production at the next main phase of the same turn
- Conduit of Storms. schedule mana production at the next main phase of the same turn

## Stop regeneration for the damaged group

- Eye of Singularity. compare entering permanent's name to other permanents and suppress regeneration
- Consuming Ferocity. use a threshold of newly counted counters to cause host-sourced damage and suppress regeneration

## Support costs paid from zones other than the battlefield

- Niko Defies Destiny. generate mana usable only for the foretell special action or spells with foretell
- Paladin of Prahv. forecast from hand and install a temporary damage trigger for the selected creature

## Track a pre-step payment window for a scheduled effect

- Nafs Asp. schedule delayed damage or life loss unless a payment is made before a particular step
- Quenchable Fire. delayed damage to a previously chosen recipient unless its player pays earlier

## Track graveyard order and choose by relative position

- Search for Survivors. shuffle the graveyard order, choose a random card there, and branch on its type
- Phyrexian Grimoire. let an opponent choose one of the top two graveyard cards and send the other to hand

## Transfer available keywords from a linked card set

- Rayami, First of the Fallen. gain selected keywords from corresponding creature cards in a marked exile set
- Death-Mask Duplicant. dynamically gain the supported keywords and parameters from the linked exiled set

## Use an alternate loss condition triggered by card damage

- Ogre Enforcer. retain marked damage by source and require one source to meet lethal threshold
- Vessel of the All-Consuming. accumulate a creature's dealt damage separately per opponent to test a game-loss threshold

## Choose the number and kinds of counters paid

- Ion Storm. pay for an activation by removing either kind of counter from a chosen permanent

## Grant a modifier to a single chosen mana producer

- Quarum Trench Gnomes. permanently substitute mana output for white mana from one targeted Plains

## Keep a spell's public targeting data available to rules

- Bane's Contingency. inspect the targeted spell's existing targets before resolving the counter-and-bonus branch

## Preserve a mana pool or exact payment across multiple steps

- Ice Cauldron. save the exact types and quantities of an activation payment with the exiled card and restore it with restricted spending

## Exclude ante, stickers, Attractions and unsupported special formats

- Ichor Elixir. planar dice and ignoring one result from a planar roll are outside the supported formats
- "Lifetime" Pass Holder. opening an Attraction and rolling to visit it are outside the supported formats
- Myra the Magnificent. Attraction openings and their cast-linked outlets are excluded
- Soul Swindler. Attraction visits and openings are excluded
- Squirrel Squatters. Attraction openings and quotas are excluded
- The Most Dangerous Gamer. Attraction prizes and openings are excluded
- Wicker Picker. sticker kicker is outside the supported formats
- Clandestine Chameleon. stickers are excluded
- Motion Sickness. Attractions are excluded
- Ambassador Blorpityblorpboop. stickers are excluded
- _____ _____ Rocketship. stickers are excluded
- A Good Day to Pie. stickers are excluded
- Croakid Amphibonaut. stickers are excluded
- Unlawful Entry. stickers are excluded
- Grabby Tabby. stickers are excluded
- Make a _____ Splash. stickers are excluded
- Goblin Airbrusher. stickers are excluded
- Tusk and Whiskers. stickers are excluded
- Wee Champion. stickers are excluded
- Sword-Swallowing Seraph. stickers are excluded
- _____ Balls of Fire. stickers are excluded
- Roxi, Publicist to the Stars. stickers are excluded
- Scared Stiff. stickers are excluded
- Big Winner. stickers are excluded
- Sanguine Sipper. stickers are excluded
- Balloon Stand. Attractions are excluded
- Storybook Ride. Attractions are excluded
- Pick-a-Beeble. Attractions are excluded
- Advantageous Proclamation. conspiracies are excluded
- Amulet of Quoz. ante is unsupported
- Ancestral Hot Dog Minotaur. stickers are excluded
- Backup Plan. conspiracies are excluded
- Bronze Tablet. ante is unsupported
- Carnival Elephant Meteor. stickers are excluded
- Chaos Orb. physical dexterity effects are unsupported
- Contortionist Otter Storm. stickers are excluded
- Contract from Below. ante is unsupported
- Cool Fluffy Loxodon. stickers are excluded
- Cursed Firebreathing Yogurt. stickers are excluded
- Darkpact. ante is unsupported
- Deep-Fried Plague Myr. stickers are excluded
- Demonic Attorney. ante is unsupported
- Demonic Tourist Laser. stickers are excluded
- Eldrazi Guacamole Tightrope. stickers are excluded
- Elemental Time Flamingo. stickers are excluded
- Emissary's Ploy. conspiracies are excluded
- Eternal Acrobat Toast. stickers are excluded
- Falling Star. physical dexterity effects are unsupported
- Familiar Beeble Mascot. stickers are excluded
- Geek Lotus Warrior. stickers are excluded
- Giant Mana Cake. stickers are excluded
- Goblin Coward Parade. stickers are excluded
- Happy Dead Squirrel. stickers are excluded
- Jetpack Death Seltzer. stickers are excluded
- Jeweled Bird. ante is unsupported
- Misunderstood Trapeze Elf. stickers are excluded
- Muzzio's Preparations. conspiracies are excluded
- Mystic Doom Sandwich. stickers are excluded
- Narrow-Minded Baloney Fireworks. stickers are excluded
- Night Brushwagg Ringmaster. stickers are excluded
- Notorious Sliver War. stickers are excluded
- Phyrexian Midway Bamboozle. stickers are excluded
- Playable Delusionary Hydra. stickers are excluded
- Power Play. conspiracies are excluded
- Primal Elder Kitty. stickers are excluded
- Rebirth. ante is unsupported
- Sassy Gremlin Blood. stickers are excluded
- Slimy Burrito Illusion. stickers are excluded
- Snazzy Aether Homunculus. stickers are excluded
- Sovereign's Realm. conspiracies are excluded
- Space Fungus Snickerdoodle. stickers are excluded
- Spooky Clown Mox. stickers are excluded
- Squid Fire Knight. stickers are excluded
- Squishy Sphinx Ninja. stickers are excluded
- Sticky Kavu Daredevil. stickers are excluded
- Tempest Efreet. ante is unsupported
- Timmerian Fiends. ante is unsupported
- Trained Blessed Mind. stickers are excluded
- Trendy Circus Pirate. stickers are excluded
- Unassuming Gelatinous Serpent. stickers are excluded
- Unexpected Potential. conspiracies are excluded
- Unglued Pea-Brained Dinosaur. stickers are excluded
- Unhinged Beast Hunt. stickers are excluded
- Unique Charmed Pants. stickers are excluded
- Unsanctioned Ancient Juggler. stickers are excluded
- Unstable Robot Dragon. stickers are excluded
- Urza's Dark Cannonball. stickers are excluded
- Vampire Champion Fury. stickers are excluded
- Weird Angel Flame. stickers are excluded
- Werewolf Lightning Mage. stickers are excluded
- Wild Ogre Bupkis. stickers are excluded
- Worldknit. conspiracies are excluded
- Wrinkly Monkey Shenanigans. stickers are excluded
- Yawgmoth Merfolk Soul. stickers are excluded
- Zombie Cheese Magician. stickers are excluded

## Card-specific or unresolved combinations

- Sting, the Glinting Dagger. continuous ability checks the other creature currently blocking or blocked by its recipient
- Hope of Ghirapur. restrict eligible player targets using the source's combat damage this turn
- Karmic Justice. a destruction trigger identifies the spell or ability responsible and its controller
- Chaos Dragon. opponents roll and attackers must avoid the highest rollers when another defender is legal
- Norn's Decree. check the poison count of players attacked in a given declaration
- Ugin's Mastery. sum the power of creatures in one attack declaration
- Nelly Borca, Impulsive Accuser. draw for the trigger controller and attacker controller in turn order
- Shredder, Shadow Master. copy an attacking creature for each other opponent and direct each token at its own opponent
- War's Toll. declaring any attacker requires the rest of that same player's able creatures to attack
- Master Warcraft. grant one player the attack and block decisions while leaving defender selection with the active player
- Ramses, Assassin Lord. test whether the eliminated player was attacked by an Assassin controlled by the trigger controller
- Firkraag, Cunning Instigator. preserve a declaration's mandatory attack status when its creature later deals damage
- Marcus, Mutant Mayor. evaluate whether the particular combat-damage source already has the named counter
- Jin Sakai, Ghost of Tsushima. check that the attacker is alone against its defender and bind modal effects to that attacker
- Brutal Hordechief. grant another player blocking decisions for opponents' creatures that must block
- Botanical Brawler. detect the first placement of a particular counter kind on each separate permanent this turn
- Iron Mastiff. reduce a die roll per attacked player to a single highest result while retaining the defensive context
- Feast of the Victorious Dead. use the death count as both the life gain and the shared counter budget
- Razorfield Ripper. keep which of the Equipment and its host actually attacked for a later bonus
- Spry and Mighty. snapshot and compare the two chosen creatures' powers before applying the same nonnegative difference
- Confounding Conundrum. count prior land entries for the entering land's controller, independent of the current board
- Frenzied Saddlebrute. let all creatures ignore summoning sickness only against permitted defenders
- Angel's Trumpet. count the creatures actually tapped by this effect and damage their controller
- O-Kagachi, Vengeful Kami. consult the damaged player's attacks against the controller during that player's last turn
- Adrestia. remember which creatures crewed the Vehicle this turn
- Crown of Doom. apply a combat bonus only to creatures actually attacking the defended player or their planeswalker
- Geth's Summons. qualify each opponent at casting and associate each graveyard choice with that opponent
- Sentinel Tower. count qualifying earlier cast events relative to the triggering spell, excluding copies
- Curse of Surveillance. count only Curses attached to the enchanted player for each chosen other player
- Ravener. make a chosen creature attack a chosen opponent rather than any legal defender
- You Cannot Pass!. test whether a creature blocked or was blocked by a legendary creature this turn
- Galadriel, Elven-Queen. check the controller's Elf arrivals before a vote, then resolve the correct tally branch
- Rhoda, Geist Avenger. distinguish tapping from declaration as an attacker
- Sengir, the Dark Baron. read an eliminated player's life at the beginning of the turn
- Windshaper Planetar. allow individual attack reselections during the current declare attackers step
- Loot Dispute. track the initiative holder for attacks and identify the controller's completed dungeon
- Power Surge. snapshot a particular player's untapped lands when their turn begins
- Kami of Transience. detect a prior enchantment departure into the controller's graveyard, even if the card left again
- Masako the Humorless. permit tapped creatures to block without untapping them or changing other restrictions
- Liege of the Tangle. animate only the lands that received an awakening counter, for the duration of that counter
- Overclocked Electromancer. require that the damaged creature actually died from the combat result
- Firesong and Sunspeaker. trace life gained to a white instant or sorcery spell rather than to the controller alone
- The Brothers' War. make two chosen players' creatures attack the other chosen player if able
- Evin, Waterdeep Opportunist. group simultaneous player sacrifices and make a single trigger
- Knights of the Black Rose. evaluate whether the controller held the monarch designation at turn start
- Overburden. identify the player who put the nontoken creature onto the battlefield even if its controller differs
- Cait, Cage Brawler. compare the two simultaneously discarded cards before awarding the counters
- Helm of Kaldra. require three specifically named Equipment and attach all of them to the new token
- Undercellar Sweep. trigger if the controller or one of the attacked players holds the initiative
- Aradesh, the Founder. grant a bonus only to an attacker that enlisted this combat
- Mirkwood Trapper. different combat triggers distinguish attacking the controller from attacking elsewhere
- Ludevic, Necro-Alchemist. allow the active player's optional draw based on life lost by anyone except the source controller
- Portal Manipulator. reselect defenders for a declared group without declaring new attacks
- Aegis of the Legion. a trigger remembers which creature got the counter from mentor
- Orator of Ojutai. retain both the cast-time reveal and whether the caster controlled a Dragon at that point
- Seeker of Slaanesh. require each opponent to send at least one attacker without requiring all able creatures
- Gimli, Mournful Avenger. count actual resolutions of the same ability during the current turn before scheduling its reflexive trigger
- Eriette, the Beguiler. compare a newly attached Aura's mana value to its recipient and keep control only during that attachment
- Portent Tracker. determine who protects a battle at resolution to decide the sign of the counter change
- Gorm the Great. require blocks, then require at least two blockers when a legal assignment can meet both conditions
- Predatory Focus. allow the player to choose an alternative damage assignment independently for affected creatures
- Desolation. track each player that tapped a land for mana and which of them later sacrificed a Plains
- Tahngarth, First Mate. accept control from the attacker and make the temporarily transferred creature join that attack
- Ian the Reckless. check modified status and direct one optional source to both the controller and a legal target
- Outmaneuver. grant a damage assignment permission only to the selected creatures already blocked
- Trove of Temptation. require one attacker per opponent against the controller or a controlled planeswalker
- Dimir Strandcatcher. use historical graveyard movements excluding battlefield origins and count opponents currently attacked
- Nihiloor. let each tapped creature determine the legal target of its own reflexive trigger
- Winter's Chill. enforce a cast-time cap from snow lands, then give each attacker a separate payment and consequence
- Melira, the Living Cure. change the first poison placement and suppress later placements for that player during the turn
- Dulcet Sirens. compel a specific attack without requiring attack at a different defender
- Infinite Reflection. combine a mass copy of the Aura's host and a continuous copy replacement for subsequent entries
- Crimson Honor Guard. assess the active player's own commander control before dealing damage
- Rhuk, Hexgold Nabber. use the equipment attachments of the same creature at both attack and departure
- Korvold, Gleeful Glutton. read sacrificed cards' different types for cost and derive later combat results from that history
- Freelance Muscle. snapshot the maximum across two characteristics and other creatures only
- Nemesis Phoenix. return a specific graveyard card only while the controller is attacking at least two opponents
- Voracious Dragon. count Goblins among actual devour sacrifices, including when other creatures were also devoured
- Starfleet Communicator. share the actual attack draw count with a distinct optional land placement instruction
- Savior of Ollenbock. preserve the choice of movement origin and recover the linked cards on departure
- Mana Maze. compare cast permissions against the most recent actual cast's color, including colorless spells
- Tunnel Ignus. query earlier land entries under the same opponent independently of the current board
- The Madcap Jester. grant a spell-controller specific exile permission at the event that the spell caused
- Woolly Razorback. use ice counters to govern a defender ability and the exact combat-damage prevention scope
- Awesome Presence. charge the defending player for each blocker before committing a legal block
- Sentinel's Mark. remember that the Aura was cast during the caster's own main phase
- Chira, All In. aggregate several different randomness event families while preserving each event's actual occurrence
- Sulu, Heroic Helmsman. multiply only the contribution of one creature to crew and station costs
- Bronze Cudgels. count times the same activated ability resolved and snapshot that number for its grant
- Alex Wilder, Runaway. distinguish a cast from a nonhand zone and check the actual entering spell
- Decorated Champion. recognize teammate-controlled arrivals without accepting opponents' creatures
- Tibalt's Trickery. choose a random bound, then offer the matching card to a player other than the ability controller
- Call the Coppercoats. count objects jointly controlled by the spell's legal player targets
- Open the Way. limit a cast-time X by a live count, without treating the limit as a target
- Odric, Master Tactician. one player makes legal blocking assignments for other players
- Teferi, Temporal Pilgrim. each player secretly chooses one permanent before the remaining objects are shuffled by owner
- Reckless Endeavor. pick a value from paired dice, then use the unchosen result in a separate instruction
- Necromantic Selection. choose exactly one of the cards destroyed in this resolution and return it under new control
- Sower of Discord. link two selected players and transfer each one's damage outcome to the other player
- Prisoner's Dilemma. collect simultaneous secret choices, then apply separate consequences by choice
- Selvala's Stampede. resolve votes as a counted set of alternating reveal and hand-placement instructions
- Sokrates, Athenian Teacher. compute both player draws from one prevented combat damage event in player order
- Sin, Unending Cataclysm. choose a recipient, remove counters by kind and distribute the removed quantity
- Olórin's Searing Light. each player remembers the power of their own exiled object for a later instruction
- Great Unclean One. count only opponents with strictly lower life after the preceding loss
- Chef's Kiss. randomize targets separately for a spell and its copy, with excluded subjects and legal fallback
- Ivy, Gleeful Spellthief. force the resulting copy's target to the copying creature, including Aura legality
- Rakdos, the Showstopper. flip independently per eligible creature, then destroy the tails group together
- Kynaios and Tiro of Meletis. remember which opponents declined or could not put a land onto the battlefield
- Whirlwind Denial. offer a separate payment for each affected spell or ability on the stack
- Profane Transfusion. snapshot two players' total difference for a token at the exchange
- Sudden Substitution. exchange a stack object's controller with a permanent's controller before the new controller may retarget
- Mythos of Snapdax. group each player's choices by type, optionally change the chooser, and then sacrifice the rest
- Ashiok, Nightmare Muse. choose up to three face-up cards from opponents' exile and open a free cast window
- Change of Plans. allow a subset of the original legal conniving recipients to phase out
- Havoc Eater. choose at most one creature per opponent and sum the power of the creatures actually goaded
- Scriv, the Obligator. create a granted trigger that distinguishes attacks on the token controller's opponents
- Game of Chaos. repeat an escalating coin contest and switch the player who decides whether to continue
- Mob Verdict. tally a secret vote per recipient and use each tally for distinct damage and draw instructions
- Sigurd, Jarl of Ravensthorpe. choose between adding and removing a counter on the same preselected target
- Split Decision. resolve vote outcomes including a tie as a distinct copy branch
- Berserker's Frenzy. low rolls impose blocking requirements while high rolls transfer who declares blocks
- Pia's Revolution. offer a targeted opponent a choice between two different effects at resolution
- Starving Revenant. count cards kept on top by the immediately preceding surveil, excluding those put into the graveyard
- Urdnan, Dromoka Warrior. choose one of two keyword grants based on the targeted attacker's current counter count
- Éowyn, Lady of Rohan. use the same target for a choice of one keyword or both when it is equipped
- Discerning Financier. allow a non-targeted recipient choice before transferring a targeted Treasure
- Confusion in the Ranks. require a shared card type with one event object and make its controller choose the other
- Eumidian Wastewaker. collect a choice from two specific players and count only lands that actually reached a graveyard
- Kamiz, Obscura Oculus. after connive, choose a different attacker using the first attacker's updated power
- Círdan the Shipwright. secretly collect votes by player, then let players without votes make a different choice
- Trap the Trespassers. keep a secret tally keyed by the selected creature and place the corresponding counters
- Officious Interrogation. derive cost from the number of target players and sum their current creature counts
- Amzu, Swarm's Hunger. aggregate the mana value of all cards that left in the same event and retain the created token
- Ravenous Rotbelly. let a variable sacrifice choice create a reflexive trigger with the exact paid count
- Matter Reshaper. branch from the identity of a looked-at card and distinguish permission declined from failed eligibility
- Surveyor's Scope. count opponents meeting a land threshold relative to the controller for an optional search
- Mordenkainen. exchange hand and library and grant an emblem that removes the hand-size limit
- Rampaging Aetherhood. pay a chosen positive number of energy counters then read exactly that payment
- Ebony Fly. use a die result as both base characteristics in an optional animation
- Illusion of Choice. override every player's later vote choices for the turn
- Wayta, Trainer Prodigy. the source-specific damage-trigger doubler also requires a target-dependent activation discount
- Krydle of Baldur's Gate. declare one target for a triggered optional payment and bind the evasion to that target
- Plasma Caster. resolve a coin outcome against the same blocker as the announced target
- Revivify. read a battlefield-to-graveyard subset to modify a die roll and then move that same set
- Localized Destruction. snapshot the optional energy amount for comparisons that precede a board wipe
- Ertha Jo, Frontier Mentor. copy an activated ability only if at least one of its targets is a creature or player
- Sigarda's Vanguard. choose a group whose members all have different power values
- Grave Endeavor. choose one die for reanimation and use the other die for life changes
- Extract Brain. an opponent selects an X-card subset of their hand for a private look and cast choice
- Netherese Puzzle-Ward. remember both the die result and the die's own maximum for different triggers
- Night Shift of the Living Dead. adjust a die result after rolling, with a once-per-turn budget and a signed choice
- Model of Unity. compare each opponent's vote with every choice the controller voted for
- Squee's Revenge. choose an iteration count and track whether every coin flip succeeded
- Master of Predicaments. opponent guesses a predicate over a privately chosen card before a free cast choice
- Six-Sided Die. a die result branches six ways, always maintaining the original target
- Urborg. choose one of two distinct keyword removals on the declared target
- Niv-Mizzet Reborn. choose up to one exact match for each color pair from the same revealed group
- Archfiend of Spite. offer a damage-scaled sacrifice payment to the damaging source's controller
- Vaevictis Asmadi, the Dire. each player contributes a target, then only those that made the matching sacrifice reveal
- Ursine Monstrosity. choose an opponent randomly and bind the required attack to that player
- Power Sink. if the controller declines payment, drain their mana and tap only mana-producing lands
- Thieves' Auction. draft a shared exiled group one permanent at a time in turn order until empty
- Gale's Redirection. add a particular exiled spell's mana value to a die roll before choosing a permission branch
- Fateful Handoff. bind a specific permanent and then let the controller choose its new opponent controller
- Elrond of the White Council. collect secret votes and transfer control of the chosen creatures before applying the tally
- Baba Lysaga, Night Witch. count the distinct card types of the actual sacrificed group rather than all eligible permanents
- Anowon, the Ruin Thief. count creatures in the actual milling result after a combat-damage-scaled mill
- Sivriss, Nightmare Speaker. let each opponent pay to suppress return of the particular card milled for that opponent
- Bronze Bombshell. distinguish the nonowner controller who actually sacrifices the object before it deals damage
- Lucy MacLean, Positively Armed. choose a new token controller other than the original controller, then test who created the copy
- Volo, Itinerant Scholar. remember distinct creature types noted by a generated legendary token
- Become Anonymous. shuffle a mixed set of hidden cards before cloaking it and setting their entry tapped
- Enchanter's Bane. let the controller of the threatened object choose between sacrificing it or taking its damage
- Talent of the Telepath. choose one or two spells from another player's revealed batch without changing the destination of the rest
- Arcane Endeavor. choose one die for the draw and use the unchosen die as the cast limit
- Mages' Contest. conduct turn-order life bidding against a spell's current controller
- Cryptic Spires. choose deck-construction colors for a permanent's own mana production
- Whispering Specter. use the combat-damage recipient's poison count after the source is sacrificed
- Druidic Satchel. reuse a single revealed card for three mutually exclusive outcomes
- Rip, Spawn Hunter. choose a variable subset with unique powers from a mixed creature and Vehicle reveal
- Leyline of Combustion. group simultaneous targets and handle the opening-hand effect
- Valiant Changeling. count different creature subtypes but cap the generic reduction at the printed amount
- Radiant Performer. enumerate all other legal targets for copies, including abilities
- Goldwardens' Gambit. offer a separate attachment choice for each generated Equipment recipient
- The Wedding of River Song. keep two players' distinct optionally exiled cards and grant suspend with separate mana values
- Bruna, Light of Alabaster. attach Auras drawn from the battlefield, hand, and graveyard, checking actual enchant legality
- Niv-Mizzet, Guildpact. compute a single count of distinct color pairs for multiple announced targets and a life gain
- Stardew Valley. after the draw let a different chosen player optionally take the originally targeted permanent
- Avacyn's Judgment. switch the divided damage total when madness was paid, before targets and allocations are chosen
- Territorial Aetherkite. permit an arbitrary positive energy payment and use it in the separate reflexive trigger
- Ecstatic Beauty. place time counters only on the cards with suspend from this particular exile batch
- Dark Sphere. choose a source and prevent a rounded fraction of its next damage event
- Verrak, Warped Sengir. read life actually paid for an activation and offer the same cost before copying it
- Vault 112: Sadistic Simulation. pay any amount of energy and bind the amount to a reflexive trigger with a control effect
- Illicit Auction. bid life for control of a selected permanent in turn order
- Saruman of Many Colors. a reflexive trigger filters any graveyard by the greatest mana value in the actual mill batch
- Valiant Endeavor. choose one die result for destruction and use the unchosen result for token count
- Gluttonous Hellkite. count sacrifices by all players from the cast trigger and apply them to the resolving permanent
- Pair o' Dice Lost. add two random results and constrain a selected set by its combined mana value
- Hollow Marauder. count exactly which of the targeted opponents failed to discard a qualifying card
- Burn at the Stake. count creatures tapped as an additional cost and multiply that count for damage
- Goblin Assassin. run a separate coin flip and conditional sacrifice for each player
- Ingenious Mastery. branch on the specific alternative cost, then grant an opponent both token creation and scry
- Urza Assembles the Titans. keep results of a private scry separate from a subsequent reveal and apply chapter-specific planeswalker rules
- See the Unwritten. vary the number of optional selections without exposing any cards that should remain hidden
- Ecological Appreciation. choose from two zones with distinct names, then let an opponent partition the result
- The Beamtown Bullies. the active opponent takes control of a specific graveyard target with linked haste, goad, and exile
- Grudge Keeper. compare vote choices with the controller's choices per opponent
- Vault 11: Voter's Dilemma. secretly vote for a creature or abstain and apply the proper consequence to each tally
- Academy Loremaster. allow the affected player to draw and then tax only that player's spells for the rest of the turn
- Mortarion, Daemon Primarch. allow an optional variable mana payment on resolution with an upper bound from turn history
- Precursor Golem. copy the spell for all other legal Golem targets
- Guided Passage. reveal the whole library and allow the opponent separate selections by category
- Pia Nalaar, Chief Mechanic. choose a positive energy payment and use its amount for both token characteristics
- Chandra, Bold Pyromancer. deal the same damage to the targeted player and both classes of permanent they control
- Helm of Obedience. repeat individual mills until the first qualifying card or the paid maximum, then find the actual creature milled
- Vislor Turlough. choose an opponent during resolution, then retain goad only while that opponent controls the creature
- Agrus Kos, Eternal Soldier. attach spell copies to every other eligible creature target after the optional payment succeeds
- Pain's Reward. conduct turn-order life bidding with a card-draw prize
- Ghired, Conclave Exile. populate a token and have the new copy enter tapped and attacking
- Turtles Forever. require four distinct legendary names across library and outside-game sources, then let an opponent partition them
- Goblin Game. collect concealed quantities and handle ties in the smallest result after simultaneous losses
- Travel Through Caradhras. count each council vote, repeat the matching action, and shuffle only once if a search occurred
- Cruel Entertainment. apply two reciprocal next-turn player-control changes with independent deadlines
- Huatli, Warrior Poet. track player damage from divided damage and prevent only those players' blockers this turn
- Custodi Squire. vote for specific graveyard cards and return every card whose vote count reaches the maximum
- Chandra, Pyromaster. bind a secondary creature target to the primary target's controller
- Survivor's Med Kit. modal choices must remain unavailable after each mode has been chosen
- Concord with the Kami. support several simultaneous modal picks with conditions on individual modes
- Hew the Entwood. use a variable sacrifice result to bound the reveal and distribute land and nonland choices to different zones
- Explosion of Riches. create a reflexive damage trigger for each draw and assign a random opposing target to each
- Hypergenesis. keep cycling voluntary placements through every player until no one places a card
- Malik, Grim Manipulator. collect secret choices from two specified players over the same opponent's creatures
- Fateful Tempest. multiply the vote-dependent outcomes while retaining the exact milling batch and its total mana value
- Rhystic Tutor. offer multiple players a chance to pay for a single prevention decision
- Scythe Specter. select every discarded card tied for greatest mana value and associate the resulting loss with its discarder
- Invasion Plans. transfer the blocking decision to whoever is attacking that combat
- Psychic Surgery. private look and optional exile from the library that just finished shuffling
- Rowan Kenrith. combine a targeted required attack with an emblem that copies that player's loyalty abilities
- Ashnod the Uncaring. inspect sacrifice components of a particular activation before offering a copy
- Delif's Cone. bind an optional life gain to a chosen creature's later unblocked attack and suppress its combat damage
- Multiple Choice. combine independent X thresholds, an optional player choice, their creature selection, and the non-hand bounce for high X
- Radiate. create exactly one copy for every other legal permanent or player target
- Porcuparrot. base damage on the number of mutations of the fused object
- Deliver Unto Evil. choose the opponents' exclusion from a chosen return group and have two different destination branches
- Page, Loose Leaf. pay grandeur by discarding another card with the source's name before a bounded reveal
- Tide of War. use a shared coin result to choose between whole blocked and blocking creature groups
- Xenosquirrels. optionally pay a counter to adjust a die in either direction
- Rushblade Commander. grant haste to Warriors across all members of the controller's team
- Tunnel Vision. preserve all revealed cards when there was no name match, but keep the matching card on top otherwise
- Wurmquake. use a mana-spent-based token's characteristics for multiple copies restricted by separate players' poison counters
- C.A.M.P.. compare the exact produced mana color with the targeted creature's colors
- Jolly Gerbils. trigger when a promised gift is actually given, independent of the kind of gift
- Creeping Dread. compare cards discarded in the same event with the controller's discarded card and process simultaneous reveals
- General Tazri. count distinct mana colors of controlled Allies for the group pump
- Smelting Vat. choose a set of up to two revealed artifacts under a combined bound from the paid-for object
- Crooked Scales. repeat a coin loop only if the player pays after the losing result, using the original selected pieces
- Exterminator Magmarch. choose an alternate opponent's permanent only if the copied spell could legally target it
- Worzel, the Protector. discard and loyalty activations refer to a specific generated activated ability and independent look limits
- Sculpted Sunburst. allow each opponent a resolution choice under the first creature's power bound
- Djinn of Infinite Deceits. disallow an otherwise ordinary exchange during every step of combat
- Messenger Jays. record each vote and count qualifying discards from just the cards drawn by the quill votes
- Capricious Hellraiser. choose one eligible card from a random graveyard sample and cast only its copy
- Vazi, Keen Negotiator. count the controller's Treasure creations this turn and identify when Treasure mana pays for a cast or activation
- Bamboozling Beeble. roll one additional die only for the next roll and give the ignore decision to a different player
- Discerning Taste. aggregate only the creature cards actually placed into the graveyard by the look
- Chandra, Flame's Fury. apply damage to the chosen player's creatures as well as the player without declaring extra targets
- Mana Short. clear the affected player's mana pool after tapping their lands
- Goliath Hatchery. count poison counters of the most poisoned opponent while maintaining the controller's selected creature
- Wild Endeavor. keep two die results and use the chosen one for token count and the unchosen one for a search count
- Cabal Therapy. name a nonland card and discard every matching card from the specific revealed hand
- Sigardian Zealot. choose creatures with pairwise different powers before applying a shared current-source bonus
- Legerdemain. require the second target to share an actual artifact or creature type with the first target
- Wild Shape. a fixed modal choice sets creature type, characteristics, and granted keyword for the same target
- Psychic Battle. compare simultaneous reveals, suppress the retargeting opportunity for a greatest-value tie, and preserve all original target slots
- Doom Foretold. use the active player's inability to sacrifice as the branch point before applying the controller's rewards
- Beastie Beatdown. preserve two targets, then add delirium counters before resolving the fight
- Splinter, Aging Champion. draw for two distinct players in turn order from a leaves-field trigger
- Lieutenants of the Guard. count two distinct public vote choices and apply their totals to separate effects
- Vedalken Squirrel-Whacker. bind two die outcomes to entering characteristics and enable a later exchange of one stored value
- Volcano Hellion. use a life-total-derived echo payment and distribute the selected damage from the unchanged source
- Drain Power. force the selected player to activate each land's mana ability, then transfer every type of unspent mana
- Auratouched Mage. choose an Aura legal for this creature and recover it to hand if the creature is gone
- Simulacrum. read damage dealt to the spell controller during the turn for two separate effects
- Dust of Moments. apply counter changes to both battlefield permanents and suspended cards with distinct eligibility
- The Three Seasons. make independent choices per graveyard and shuffle only the cards chosen from it
- Selenia, the Cursed Heart. create a named Aura with its own linked enchant-player target and granted rules
- Incite Rebellion. calculate one creature count for each player and deal that much both to that player and their creatures
- Devouring Greed. add to the life loss for each Spirit actually paid and gain the same life as the resulting loss
- Neyam Shai Murad. let the damaged player choose whether to return a targeted card and then choose from a different graveyard
- Fiery Encore. remember a nonland discard through a later draw for a reflexive target and damage amount
- Order of Succession. select a table direction and resolve the corresponding sequence of control choices
- The Muckslinger Gang. give a bonus in selected nonbattlefield zones separately from the living creature's combat gate
- Psychotic Episode. reveal cards in two different hidden zones and let the caster choose one for a library move
- Infernal Kirin. compare the revealed hand's mana values with the particular cast spell's value
- Song of Inspiration. use both chosen cards' mana values in a die modifier and again after returning them
- All Suns' Dawn. accept at most one graveyard target per color without treating a multicolored card as multiple objects
- Getaway Barrel. choose a random eligible creature from the revealed batch and randomize the rest
- Sway of the Stars. shuffle a per-owner combined set from three zones before drawing and resetting all life totals
- Exotic Pets. enumerate distinct counter kinds over a group and let the caster allocate one of each to either new token
- Angrath, Minotaur Pirate. associate mass damage with the defender of either a player target or a planeswalker target
- Tetsuo, Imperial Champion. read attached Equipment's maximum mana value for both modal effects
- Not Forgotten. offer a library-position choice for the original targeted card and create the token even after a bottom choice
- Eureka. repeat optional permanent placement around the table until an entire cycle declines
- The Weaver King. reveal a specific player's mill result, then choose independently from the opposing graveyards
- Goblin Festival. select a new controller only if the activation's coin result is a loss
- Expert-Level Safe. compare two private number choices and condition movement of the linked exiled cards on equality
- Alhammarret, High Arbiter. reveal all opponent hands and choose only a nonland name actually revealed this way
- Dr. McCoy, Surly Surgeon. preserve the precise protected creature and remove every matching counter and all its marked damage
- Conjured Currency. target a permanent both unowned and uncontrolled, then perform the simultaneous exchange only if both objects qualify
- Ink-Treader Nephilim. produce one distinct legal target per copy of the original spell
- Archangel of Strife. preserve a choice for every entering player and apply the correct benefit to each player's creatures
- Captain Rex Nebula. use a target's mana value as both characteristic values and attach a temporary granted Vehicle ability
- Rogues' Gallery. cap optional targets at one per color without counting a multicolored card twice
- Necromantic Summons. choose an entry-counter branch by the caster's spell mastery on the same move
- Honored Hierarch. grant mana production and vigilance only once the source is renowned
- Hans Eriksson. reveal one card, put a qualifying one into the correct combat, and link the resulting fight
- Thomil, the Destroyer. build a named token with its own full reported abilities
- Sekki, Seasons' Guide. prevent damage, then use the prescribed amount to remove counters and create tokens
- Sudden Salvation. return the exact legal group and count distinct opposing controllers only after the move
- Vigor Mortis. put a counter on the returned creature as it enters only if the spell's payment included green
- Feroz, Ulgrotha's Warden. preserve the token's linked activated abilities and characteristics from its specification
- Ulamog's Despoiler. replace entering counters after a choice involving two specific opposing-owned cards in exile
- Light Up the Night. compute a target-type damage bonus and retain a shared X paid using loyalty counters for flashback
- Word of Command. temporarily take over a player's resolution decisions and limit which mana abilities are usable
- Celestial Judgment. choose a survivor for each distinct power across the battlefield before destroying all others
- Mana-Charged Dragon. allow a table-order collective mana payment and snapshot the total for the boost
- Baru, Fist of Krosa. derive the Grandeur token's size from the controller's land count
- Chandra's Flame Wave. bind both damage populations to the targeted player and search for a named card across zones
- Distended Mindbender. select two mutually exclusive mana-value categories from the same revealed hand
- Dragon's Disciple. let the entering source's optional reveal contribute to an entry replacement without simulating it as a trigger
- Vision Charm. choose two concrete land types and change all matching lands until the same cleanup
- Obscura Interceptor. connect a reflexive cast-stack target choice to actually conniving rather than to a nonland discard
- Grip of Amnesia. allow exiling the entire current graveyard to prevent the counter before resolving the draw
- Odric, Blood-Cursed. count distinct kinds of abilities across all controlled creatures rather than counting their occurrences
- Blackmail. let the targeted player choose a qualifying hand subset for reveal, then allow the caster to choose from it
- Corpse Cobble. derive new token characteristics from the actual total sacrificed power as a cost
- Nantuko Shrine. match a spell's effective name against cards in all graveyards and give its caster the correct token group
- Hibernation's End. use the current number of age counters after payment as the search mana-value test
- Biomantic Mastery. count the controlled creatures of two distinctly targeted players in sequence
- Become Brutes. create and attach one distinct role per legal recipient, without attaching to the wrong target
- Call to the Void. collect two secret choices from each player, then destroy the resulting group simultaneously
- Necromancy. link an entering Aura to a reanimated object and sacrifice the object when the Aura leaves
- Goblin Welder. exchange two zone changes only if both objects can make the exchange
- Glimpse the Impossible. delayed trigger checks whether its tracked group is still in exile and counts only cards moved by it
- Nine-Lives Familiar. entry replacement distinguishes a spell cast by its controller from a permanent put directly onto the battlefield
- Aminatou's Augury. offer distinct exiled cards one per nonland card type and let the player choose the order
- Duplicant. derive selected characteristics from a linked object in exile
- Lavinia, Azorius Renegade. compare an attempted noncreature spell's mana value with the caster's land count
- Serra Paragon. allow a single qualifying cast or land play from a graveyard each turn and mark the resulting permanent
- Rise and Shine. track only artifacts actually animated by this instruction, including when the target is replaced by overload
- Reins of Power. swap control of two groups simultaneously and remember which creatures actually changed controller
- Urabrask, Heretic Praetor. replace a particular player's next draw and grant that player permission to play the exiled card
- Sunken Palace. mana rider can copy either a spell or an activated ability it helped pay for
- Shadow of Mortality. reduce mana cost by the positive difference from a player's own starting life total
- Gale, Waterdeep Prodigy. cast the other spell type from a graveyard and exile that spell if it would go back there
- Squee, Dubious Monarch. alternative graveyard cost combines mana and exiling four other cards
- Abstruse Appropriation. color concessions apply to colorless mana only for the tracked spell
- Green Sun's Twilight. look and choose by separate card types, with a conditional alternative destination
- Black Cat, Cunning Thief. private selection of two opponent-owned cards, with face-down exile and continuing access
- Oath of Nissa. mana color concession is restricted by the spell being cast
- Herigast, Erupting Nullkite. grant emerge with a different derived cost for every eligible spell
- Anrakyr the Traveller. cast from either zone with a life payment derived from the chosen spell
- Unexplained Absence. preserve the controller of each exiled permanent as the player who cloaks
- Soul Partition. modify the cost only for an opponent casting one of the cards granted to its owner
- Irencrag Feat. a restriction limits the number of additional spells rather than forbidding all casting
- Zero Point Ballad. choose only a card from the destroy result that actually arrived in a graveyard
- Grolnok, the Omnivore. allow cards with a named counter to be played by their owner from exile
- Marvo, Deep Operative. respond to winning a clash and offer a free cast bounded by mana value
- Karn Liberated. restart the game with an explicit exception for linked exiled cards
- Nissa, Steward of Elements. put the looked-at card onto the battlefield only when its type and calculated bound match
- Salvation Colossus. pay a player counter as an unearth cost while applying unearth's normal exile rider
- Coram, the Undertaker. a land and one spell per turn from the turn's library-to-graveyard movements
- Intellect Devourer. link hand cards from multiple players and provide unrestricted timing permissions with a mana concession
- Narset Transcendent. grant rebound to the next qualifying spell cast from hand and preserve its behavior through exile
- Plague Reaver. schedule a return on the selected opponent's upkeep and under their control
- Brokkos, Apex of Forever. allow mutate specifically as a graveyard casting variant
- Final-Word Phantom. a flash permission applies only during another player's end step
- God-Eternal Kefnet. offer a copy of an optionally revealed first drawn card with a modifier to that copy's cost
- Visions of Phyrexia. test whether the controller played any card from exile, including a land
- The Ur-Sphinx. offer one free cast per milling player from that player's actual milled cards
- Eater of Virtue. map each linked card's current abilities onto a recipient, including exact protection qualities
- Dead Man's Chest. use the departed enchanted creature's power and owner's library, then grant a cast-only permission
- Critical Hit. a natural highest die result returns the specific card from its graveyard
- Disa the Restless. either recognize the predefined token or combine its mana cost, type, and characteristic powers
- Savage Summoning. selectively modify the next applicable spell across timing, counterability, and its eventual entry
- Aluren. compose timing and alternate cost permissions for each player using the same mana-value bound
- Nethergoyf. paid escape selection checks distinct card types across the chosen subset
- The Eleventh Doctor. exile from hand with counters based on the exiled card and grant suspend
- Monk Class. attach a qualifying condition to a casting permission that outlives the Level 3 trigger
- Dauntless Bodyguard. remember a creature chosen on entry so a later sacrifice ability can use it
- Watcher of Hours. a source in exile triggers on the specific controller removing its time counter
- Rex, Cyber-Hound. grant all relevant activated abilities from cards currently bearing a chosen counter in exile
- Forger's Foundry. bind a mana payment to exiling the paid-for spell as it resolves, then offer later free casts
- Mistbind Clique. trigger when a qualifying card becomes this source's championed card
- Radiant Scrollwielder. grant a free cast window and attach a replacement specifically to that spell's future movement
- Flickerform. associate exiled Auras with the returned object and check legal attachment on return
- Heirloom Epic. allow convoke-style payment for an activated ability without imposing mana-ability restrictions
- Myr Superion. restrict spell payment to mana produced by creatures
- Thran Turbine. generate optional upkeep mana whose restriction forbids spending it on any spell
- Mavinda, Students' Advocate. tax a granted graveyard cast according to the spell's actual targets and replace its later graveyard movement
- Axebane Ferox. pay a ward cost using a selected graveyard group with a total mana value threshold
- Primeval Spawn. combine a cast-origin-entry replacement with a later exile cast window and shared mana value budget
- Arcade Gannon. grant a single graveyard cast per own turn with a bound from the current counter count
- Draugr Necromancer. keep the death replacement's exiled cards marked and grant restricted mana substitution
- Sanwell, Avenger Ace. finish the cast choice before returning the other cards from the same library batch
- Marshland Bloodcaster. give the next spell an alternate life cost based on its mana value
- Eye of Duskmantle. permit only this turn's surveilled graveyard cards and charge cast life instead of mana
- Pit Automaton. listen for the next qualifying exhaust activation and copy only that activation
- Tomik, Distinguished Advokist. protect lands in different zones and separately forbid opponent land plays from one zone
- Apple of Eden, Isu Relic. retain the actual exiled hand for play permissions and monitor use of its lands and spells
- Obsidian Charmaw. discount for lands which have a current option to produce colorless mana
- Haldan, Avid Arcanist. permit cards that the player exiled and which still have a fetch counter
- Magar of the Magic Strings. attach a privately noted card name to a face-down creature and allow the named copy to be cast later
- Spellweaver Helix. identify one linked imprint match and optionally copy the other specific linked card
- Guile. replace the counter action and offer a free cast of the very spell exiled in its place
- Intet, the Dreamer. retain face-down look permission and condition free casting on the same source remaining
- Panglacial Wurm. cast a card from a library during an in-progress search
- Thought Lash. distinguish failure to pay cumulative upkeep from other reasons to leave and choose the affected library
- Dream Halls. pay a spell's cost by discarding a card whose color overlaps with that spell
- The Eighth Doctor. allow one historic graveyard play per turn, then bind a departure replacement to the resulting permanent
- Soulfire Grand Master. replace the next qualifying spell's own move to a graveyard after a cast from hand
- Rescue from the Underworld. retain both the sacrificed cost object and a separate target through the delayed return
- Cosmos Charger. foretell at additional times and apply a hand-specific reduction
- Brilliant Ultimatum. an opponent partitions an exiled group and the caster keeps a play permission for only the selected pile
- Coffin Queen. retain one returning object until either an untap event or a control change ends the interval
- Arbiter of the Ideal. put a revealed card into play with a counter and maintain a type change linked to that counter
- Boreal Outrider. check the color of the spell against one of the snow mana payments and add an entry counter only on a match
- Phyrexian Ingester. retain the imprinted creature's power and toughness in opposing exile
- Scheming Fence. grant only nonloyalty abilities from a chosen permanent while preventing its activations
- Scout's Warning. grant flash to only the next applicable creature spell this turn
- Caravan Vigil. choose a replacement search destination only when the death condition already holds
- Dermotaxi. make a temporary copy of an imprinted card with an additional Vehicle type
- Abandoned Sarcophagus. allow casting from the graveyard using a cycling predicate and replace uncycled entries to the owner's graveyard
- Alaundo the Seer. give individual exiled cards a counter-removal casting trigger rather than suspend's upkeep behavior
- Vengeful Pharaoh. a graveyard trigger listens for combat damage to the owner or their planeswalker
- Weftwalking. offer a zero alternative mana cost for each player's first cast on their own turn
- Inquisitor Eisenhorn. optionally reveal the first card as it is drawn, before later trigger handling
- Mimeoplasm, Revered One. retain exiled choices from entry and preserve abilities through a later linked copy effect
- Morality Shift. exchange library and graveyard atomically before shuffling
- Nathan Drake, Treasure Hunter. distinguish payment for a spell not owned from activation of a controlled permanent not owned
- Extract Power. casting and playing from the face-down group uses different kinds of permission, including a free cast
- Meticulous Excavation. check whether a target has unearth and use exile to avoid an unearth replacement if it applies
- Shared Fate. remember who exiled each card from which opponent's library and grant permission per exiler
- Long List of the Ents. note a different type each chapter and add a delayed cast trigger for that type
- Kaya, Spirits' Justice. choose from both battlefield creature departures and graveyard creature-card moves into exile
- Ashiok, Wicked Manipulator. replace a life payment by exile only if the library has sufficient cards before payment
- Thranduil's Decree. redirect only countered permanent spells to exile and grant a cast permission only for that result
- Rosheen, Roaring Prophet. reveal one or more qualifying hand cards during cost payment and restrict the reusable mana to X costs
- Chandra Ablaze. offer free casts of any number of red instant and sorcery cards from the controller's graveyard
- Old Fat Spider Can't See Me. retain different campaign choices and delayed effects across saga chapters and departures
- Phyrexian Devourer. permit an exile cost, read that card's mana value, and trigger on the source reaching a power threshold
- Nullstone Gargoyle. distinguish the first noncreature cast of the turn from the first spell overall
- Võx, Child of the Collective. track separate next-spell discounts for artifact creatures and Spacecraft
- Epochrasite. apply counters when the source was not cast from hand and maintain its individual suspend grant
- Ertai's Meddling. track a delayed counter and copy the card as originally cast when the final counter is removed
- Urborg Lhurgoyf. count the individual kicker payments for a self-entry mill operation
- Risen Executioner. offer a graveyard cast with a surcharge calculated from only the other creature cards there
- Wiretapping. combine a first-draw trigger and a linked free cast gated by the controller's hand size
- Vivien's Stampede. grant combat keywords and schedule the next-turn draw based on this specific effect
- Soulgorger Orgg. store how much life this source actually caused you to lose and recover that amount on departure
- Demonfire. distinguish the hellbent countering and prevention restrictions from the creature-death replacement
- Darigaaz Reincarnated. track egg counters in exile and return only the particular source once those counters are gone
- Journey to the Lost City. use three die ranges with different choices from the same tracked exile batch
- Smoldering Stagecoach. grant cascade to the next two qualifying spells with separate type restrictions
- Korlash, Heir to Blackblade. pay by discarding another card with the same name, then find and place the selected lands tapped
- Possibility Technician. allow a linked exiled card to be played only while the controller currently controls a Kavu
- Q, Stacking the Deck. grant an activated free-copy cast permission to the particular card in exile
- Arni Brokenbrow. snapshot other creatures' greatest power when setting the source's base power for the turn
- Mirror of Fate. maintain the selected face-up exile group while replacing the contents of the controller's library
- Undiscovered Paradise. return the same land during the next untap without enqueuing an ordinary trigger
- Can't Stay Away. attach a permanent departure replacement to the exact reanimated creature
- Skullmulcher. use the entering creature's owned devour count, independent of counters after replacements
- Unpredictable Cyclone. stop the cycling replacement only on a card sharing a type with the one cycled
- Phylactery Lich. add a counter to another permanent as a replacement entry procedure, then continuously monitor whether any remain
- Final Frontier. pay a graveyard alternate cost by returning a creature as well as mana
- Escape Velocity. combine the Aura spell's graveyard casting option with the printed compound escape cost
- Intercessor's Arrest. disable crews separately from nonmana activations and combat moves
- Tazri, Stalwart Survivor. grant sourced mana using the activating creature's colors and restrict it to creature abilities
- Combine Guildmage. move a chosen counter between declared objects without treating the entry rider as a single-use effect
- Mairsil, the Pretender. share activated abilities from all cards marked with this source's counter and track their individual activation caps
- Dreadlight Monstrosity. test whether the controller owns any card currently in exile independently of access to it
- Harness Infinity. exchange the two entire zones atomically before exiling the spell
- Seluma, Light of Aysen. allow a special deck-building exception and retain the eligible type for a trigger
- Garza's Assassin. offer a variable rounded life cost as the recover payment
- Emissary of Grudges. use a secretly chosen player's identity as a revealed cost and validate the incoming spell's targets
- Sacred Ground. detect which opponents' effects caused a controlled land's departure
- The Holodeck. once-per-turn land or spell play spans outside the game and a graveyard
- The Unluckiest Planeswalker. override commander color identity and associate chosen payment with a lasting spell rule
- Planar Genesis. one looked-at card has two different destinations depending on the type and the choice
- Delina, Wild Mage. repeated die rolls repeat token creation on selected results without rechoosing targets
- Akiri, Fearless Voyager. record the object an Equipment was detached from by an optional cost
- Deadpool, Trading Card. exchange text boxes, including the replacement that performed the exchange
- Planar Nexus. grant every nonbasic land subtype as a self characteristic
- Biomancer's Familiar. a one-use activation changes the resolution rule for the next adapt activation
- Autumn's Veil. countering and targeting prohibitions restricted to spells of selected colors
- Detection Tower. allow the resolving player's future targets to ignore opposing hexproof until cleanup
- Yes Man, Personal Securitron. reflexive draw waits for a control change, then uses the new controller
- Thran Portal. add a life payment to a permanent's mana abilities
- Katilda, Dawnhart Prime. determine the produced color from the permanent activating a granted mana ability
- Jade Orb of Dragonkind. attach counters and expiring hexproof to the specific creature spell paid for by mana
- Bloatfly Swarm. a damage-prevention rider moves counters even if the damage cannot be prevented
- Karn, Living Legacy. emblem grants an activation paid by tapping another untapped artifact
- Aether Refinery. combine an energy replacement with choosing a positive variable payment on resolution
- Serra the Benevolent. emblem clamps applicable damage to the difference from one life while a creature is controlled
- Carth the Lion. add a loyalty payment to each planeswalker loyalty activation
- Enhanced Surveillance. optionally enlarge the look for every surveil without changing the other steps
- Mighty Servant of Leuk-o. crew trigger combines the number of crew members and the first crew event of the turn
- Trickbind. use the countered ability's source to forbid further activations of that permanent this turn
- Altar of the Pantheon. increase devotion for any selected color set without increasing it per color
- Strong, the Brutish Thespian. reverse only life loss caused by the radiation procedure
- Zariel, Archduke of Avernus. emblem adds a combat only at the end of the turn's first combat
- Jace, Mirror Mage. link the drawn card to a variable loyalty removal before it loses public visibility
- Fallaji Wayfarer. attach convoke to a class of spells while separating color from color identity
- The Balrog, Durin's Bane. count all permanents sacrificed this turn as a spell cost reduction
- Fall of Cair Andros. use the excess portion of a noncombat damage event as the Army counter amount
- Grothama, All-Devouring. attribute last-turn damage to each source controller even when the damage recipient leaves
- Sigarda's Splendor. store and update a life total separately for each enchantment
- Cone of Cold. one die roll coordinates effects with two distinct deadlines
- Lily Bowen, Raging Grandma. use power to choose between doubling counters and counting the removed counters
- Dog Umbra. switch between disabling an Aura's recipient and granting the Aura a destruction replacement
- Nightkin Ambusher. block legality reads the rad counters of the relevant defender
- Nuka-Nuke Launcher. install a turn-scoped cast trigger for the defending player whose duration ends on that player's turn
- Arna Kennerüd, Skycaptain. copy each nontoken attachment with its attachment to the original attacker
- Symmetry Matrix. compare two characteristics of the same entering creature in a trigger filter
- Neerdiv, Devious Diver. trigger on either a cast or an activation out of the controller's graveyard
- Pirated Copy. copied creature needs a granted trigger matching the copy and other creatures with the same name
- Overwhelming Splendor. prevent an enchanted player's activations with two distinct exemptions
- Capricopian. bind activation and a defender change to the creature's current defending player
- Azra Oddsmaker. choose a creature after paying and create a delayed damage trigger on that exact creature
- Deification. replace lethal loyalty removal only for chosen planeswalker types and when a creature is controlled
- Omarthis, Ghostfire Initiate. manifest a number based on all counters on the departed permanent, regardless of counter kind
- Curie, Emergent Intelligence. copy a chosen artifact and preserve an ability which reads base power rather than adjusted power
- Pollywog Symbiote. test a spell's mutate capability both during costing and when triggered by the cast
- Insatiable Hemophage. count the source's entire merged object's mutation history
- Quakebringer. one upkeep trigger contextualizes two source zones and guards the graveyard case with a board condition
- Archipelagore. retain the total mutation count and use it as an optional target cap for a timed untap restriction
- Thrasta, Tempest's Roar. apply a self characteristic gate only for the turn this creature entered
- Hammerheim. remove a family of landwalk abilities, regardless of the land type or quality
- Daxos the Returned. a token's characteristic power and toughness both derive from its controller's experience counters
- Chancellor of the Annex. opening-hand reveal schedules a first-spell tax for each opponent
- Kalamax, the Stormsire. distinguish spell-copy events from spell casts for an independent counter trigger
- Ria Ivor, Bane of Bladehold. one prevention instance handles combat damage dealt to multiple players and counts the actual prevented total
- Smoke Spirits' Aid. create an Aura token per legal recipient and bind its granted death trigger to its own attachment
- Gideon of the Trials. combine self animation, damage prevention, and an emblem that changes losing conditions
- Island Sanctuary. replace a draw during a particular step with a timed blocker on attacks against the controller
- Apocalypse Hydra. use a single entry counter amount that doubles X above the threshold
- Kasmina, Enigma Sage. give other planeswalkers the source's loyalty abilities across the applicable layers
- Judgment of Alexander. prevent incoming damage and have each commander hit the particular prevented creature source
- Trailblazer's Torch. determine the exact creatures currently blocking an equipped permanent
- Kianne, Corrupted Memory. branch continuous cast timing permissions by the current parity of a creature's power
- Chronomantic Escape. install a prohibition that lasts through the next-turn boundary and exile with time counters
- Fumble. remember which Auras and Equipment were attached to the returned creature and attach them to a new object
- Concerted Effort. share all currently present abilities in several keyword families, retaining qualities
- Cairn Wanderer. derive a similar keyword-family set from creature cards in all graveyards
- Artificial Evolution. change the creature-type text of a spell or permanent with a forbidden replacement type
- Three Dog, Galaxy News DJ. attach copies of a paid-for Aura to several specific attackers as the reflexive trigger resolves
- Lwaxana Troi, Charming Guest. double one creature's triggered abilities for as long as a different source remains tapped
- Terrifying Presence. prevent combat damage from every creature except the chosen single target
- Ranar the Ever-Watchful. distinguish a card exiled from hand from a battlefield permanent exiled by a controlled effect
- Brago's Representative. modify the controller's voting budget while a vote is in progress
- Consuming Blob. token characteristic power and toughness must continue to follow graveyard types after creation
- Sylvia Brightspear. grant a continuous keyword by team membership
- Will Kenrith. combine base characteristic and ability removal for multiple creatures, plus a grant restricted to a selected player's later casts
- Huntmaster Liger. evaluate the mutable object's total merge history for a group bonus
- Karn's Sylex. prohibit paying life for casts and nonmana activations without preventing life payments elsewhere
- Quicksilver Fountain. retain an Island change as long as a particular flood counter remains, with a separate all-Islands cleanup condition
- Battlefield Thaumaturge. compute spell cost from the number of declared creature targets
- Monument to Perfection. check for several different land subtypes before applying the artifact's self-animation
- Jared Carthalion, True Heir. temporarily prevent the controller becoming monarch and convert damage while the controller is monarch
- Happily Ever After. test multiple independent win thresholds spanning colors, combined-zone types and life
- Kosei, Penitent Warlord. conjunct three continuous conditions before granting a damage-triggered ability
- Wheel of Sun and Moon. replace entry into the enchanted player's graveyard from any origin and reveal the card first
- Gibbering Descent. skip only the controller's upkeep when the controller's hand is empty
- Spirit of Resistance. require a permanent of every color before preventing damage to the controller
- Outmuscle. condition a bonus on the actual mana that paid for a single spell before the fight
- Elvish Refueler. temporarily allow additional exhaust activations with a gate based on this turn's first exhaust action
- Dance of Many. link the copy-token identity in both leave-field directions and the separate upkeep condition
- Brad Boimler, Eager Ensign. install a timed replacement that increments every counter kind in each placement event
- Hyperion, Supreme Hero. cap incoming damage to the controlled player or specified subtype separately for each source
- Thrill-Kill Disciple. pay a compound additional cost repeatedly and preserve the death-trigger token rider
- Shackles of Treachery. grant a triggered Equipment-destruction effect to a target creature and preserve which creature is the source
- Cephalid Illusionist. prevent combat damage involving the selected creature as either source or recipient
- Space Beleren. maintain player-selected sectors and enforce combat restrictions within each sector
- Forcefield. choose an unblocked damage source and cap only its next qualifying damage event
- Thrasher Brute. trigger on a team's Warrior entries while targeting a different team
- Khorvath Brightflame. grant keywords to Knights controlled by teammates
- Mesmeric Sliver. give each Sliver its own optional opponent-library look and bottom choice
- Ray of Command. schedule tapping when the resolved control effect actually ends
- Blood of the Martyr. optionally replace the damage recipient for each incoming creature damage event
- Blinding Powder. grant an ability to the equipped creature with a cost referring to the original Equipment
- Divine Intervention. distinguish the last intervention counter and end the game in a draw
- Kaya, Bane of the Dead. ignore opposing hexproof only for the source controller's targeting
- Floodgate. sacrifice on a state condition and use a rounded Island-based blast when the creature leaves
- Well of Knowledge. allow all players to activate a source ability only during their own draw step
- Heartseeker. grant a targeted destroy ability to the equipped creature with detachment as part of payment
- Saproling Burst. give each generated token dynamic characteristics based on the source's remaining counters
- Mana Cache. permit an any-player mana activation restricted to the activator's own upkeep
- Hold for Ransom. move a granted ability's effect from the creature to the Aura itself
- Plagiarize. replace each draw for a specific player with a draw for the effect controller until cleanup
- Fractured Powerstone. planar die and Planechase special action are outside the paper formats handled here
- Celebr-8000. die table distinguishes individual results from doubles and uses both in one resolution
- Tax Collector. combine lasting opponent cost modifiers and detain in a modal triggered ability
- Monitor Monitor. opening Attractions and changing future dice rolls combine an excluded game element with a timing rule
- Shivan Sand-Mage. name which permanents and suspended cards may receive or lose time counters in each mode
- Marath, Will of the Wild. restrict the same paid X across counter removal, damage, and multiple optional counter targets
- Gather Specimens. replace the controller of entering creatures for the remainder of the turn
- Black Hole. counts visits to Attractions, an excluded mechanic
- Gideon, Martial Paragon. prevent damage to the planeswalker for the duration of its self-animation
- Arzakon. a Vanguard-related record needs format eligibility and life-reset rules
- Dragonlord's Prerogative. persist a revealed card or controlled subtype as a casting-time counter restriction
- Kami of Jealous Thirst. reduce activation cost after the controller's third draw each turn
- Guild Feud. track creatures from two players' top-library selections and fight if both entered
- Dreams of Steel and Oil. choose from one player's hand and graveyard, then exile both choices together
- Lullmage's Domination. reduce spell cost according to the announced target controller's graveyard size
- Arcanum Wings. exchange an Aura on the battlefield with a legal Aura card from hand
- Keen-Eared Sentry. limit each opponent's ventures per turn
- Darksteel Garrison. attach a Fortification to land and use that host in static and tapped-event filters
- Write into Being. select a card from a looked-at group to manifest and choose a position for the remaining card
- Gladewalker Ritualist. match the source's current name on other creatures in an entry trigger
- Sharkey, Tyrant of the Shire. grant activated abilities from matching opposing lands, omitting mana abilities, with a payment permission
- Piracy. grant mana activations of opposing lands with spell-only spending
- Suncleanser. offer modal creature or player choices with counter removal and a matching prevention effect
- Velukan Dragon. derive a temporary power bonus from a die result minus one
- Artificer's Hex. follow an Aura host's attachment to its second host and recheck at upkeep resolution
- Magnetic Web. require all creatures with the counter to attack when one such creature attacks
- Defensive Formation. let a different player assign damage and bypass ordinary blocker assignment requirements
- Sphere of Annihilation. read source counters once and exile the source and all qualifying objects in multiple zones together
- Overlaid Terrain. pay a mandatory sacrifice while applying an entry replacement
- Lantern Flare. carry one calculated creature count through damage and life gain with alternate-cost behavior
- Miss Highwater. offer a damage recipient a conditional hand reset and track that player's controlled objects when they leave the game
- Encircling Fissure. apply a temporary prevention to opposing combat sources and preserve Awaken as a separate cast choice
- Blood Lust. choose between two power and toughness modifications and use a target's current toughness to compute one branch
- All Hallow's Eve. run a counter-removing upkeep trigger from exile and use newly remaining counters to decide the next action
- Mangara's Tome. replace the next draw with movement from a linked ordered exile group
- Circle of the Moon Druid. change base stats and subtype during the controller's turn
- Lava Burst. disable prevention and redirection for damage from this spell when the recipient is a creature
- Kaervek's Torch. tax spells whose announced targets include this spell
- Grinning Totem. search and shuffle an opponent's library and grant play permission that expires in upkeep with a delayed zone change
- Sands of Time. toggle tapped state for one set simultaneously, including all listed permanent types
- Dancing Sword. on a host death, optionally animate the Equipment with extra keywords and remove its Equipment subtype
- The Space Family Goblinson. use the controller's die roll count as a continuous condition
- Disciple of Caelus Nin. prohibit the phase-in state transition
- Death's Approach. derive a temporary stat value from cards in the affected creature controller's graveyard
- Primitive Justice. support separate divisible multikicker choices, targets, and per-choice life gain
- Polymorphous Rush. choose a nontargeted copy source for an arbitrary group of targeted recipients
- Meletis Charlatan. copy a spell under its controller and let that player choose new targets
- Skoa, Embermage. pay a cost by discarding another card sharing the source name
- Lurebound Scarecrow. trigger on absence of permanents of a color chosen earlier
- Turf War. choose one matching land per player and bind later control gain and untap to a damaged player
- Loxodon Peacekeeper. choose among players tied for minimum life and give control to the chosen player
- Talon of Pain. use a damage source filter that includes nonpermanents the controller controls
- Volition Reins. untap the Aura host on entry if it is tapped at trigger and resolution
- Laccolith Rig. attribute damage to the blocked creature and suppress its remaining combat damage after an optional action
- Weight of Spires. count matching lands controlled by a targeted creature's controller
- Manor Gargoyle. read one keyword to conditionally grant another
- Bewitching Leechcraft. grant an Aura host an untap replacement with a conditional counter payment
- Master Symmetrist. compare a prospective creature's power to its own toughness at the attack event
- Rampaging Geoderm. apply an alternative effect when the targeted attacker attacks a battle
- Overgrown Pest. accept double-faced cards in a library choice filter
- Phyrexian Splicer. decide a keyword while paying the activation cost, select legal source and recipient, and transfer it temporarily
- Might Makes Right. require control of every tied creature at the global maximum power
- Psychic Intrusion. choose from either the revealed hand or graveyard of a target and grant permission for the exiled result
- Psychic Pickpocket. form a reflexive trigger from connive completion with a new optional target
- Mindstorm Crown. use a turn-start hand-size snapshot when resolving either upkeep branch
- Advice from the Fae. vary the number of cards taken from a looked-at group by comparisons with each opponent
- Magus of the Unseen. trigger when control of the affected artifact is lost after a temporary gain
- Breaking Wave. toggle the tapped state of a whole snapshot of creatures simultaneously
- Standard Bearer. require legal announced target assignments to include a member of a mandatory class when possible
- Harsh Justice. install a temporary damage trigger that redirects a matching amount back to the attacker's controller
- Musician. permanently grant an ability to the selected creature only when absent
- To the Slaughter. let the target player choose across creature and planeswalker card types
- Spiritualize. grant a temporary trigger that observes a chosen creature's dealt damage and awards life to the spell controller
- Bill Potts. observe an activated ability targeting only the source and copy the ability with new targets allowed
- Prairie Dog. give a turn-long counter replacement a controller and creature filter
- Cry of the Carnarium. find creature cards moved to graveyards from the battlefield this turn, then set a prospective death replacement
- Realm Razer. return cards linked to a departing source tapped under their owners' control
- Mishra's Domination. grant either an Aura-host bonus or a blocking restriction based on host control
- Display of Dominance. install a temporary targeting restriction based on controller, target group, and opposing spell colors
- Dream Leash. enforce a target restriction only when casting the Aura
- Leonin Bola. grant an ability with unattachment as a cost for the host
- Descendant of Soramaro. reorder a looked-at library group sized by current hand size
- Imaginary Threats. require an opposing creature set to attack and prohibit untapping at the player's next untap
- Guardian Archon. disclose a previously secret player choice as an activation cost and grant protection from that player
- Goblin Lyre. branch on a coin flip and use creature counts of different players including a planeswalker's controller
- Mark of Eviction. move the Aura host and all its attachments simultaneously
- Flooded Woodlands. charge a land sacrifice for each attacker in the matching group
- Nature's Wrath. bind the entering permanent's controller to its required sacrifice with type-or-color matching
- Shuriken. grant an unattachment-cost ability that also observes the departing host's subtype
- Tariff. use the selected highest-value creature's mana cost as a separate payment option for each player
- Tresserhorn's Lord, Returned. combine optional sacrifices, life payment, and a chosen opponent drawing as one entry obligation
- Phyrexian Totem. choose a damage-sized sacrifice group if the damage recipient is still a creature
- Planeswalker's Mischief. randomly reveal from another hand, condition free exile casting, then return the uncast card at end step
- Arcades Sabboth. continuously filter creatures by untapped and nonattacking status
- Etched Host Doombringer. branch on which side protects a target battle and add or remove its defense counters
- Concussive Bolt. apply an attacking restriction to all creatures of a damaged target's controller
- Imaginary Pet. gate an upkeep self bounce on current hand size
- Coalition Flag. require at least one target in a mandatory class when a legal assignment exists
- Inspired Idea. permanently adjust a player's maximum hand size
- Stronghold Gambit. get simultaneous hidden hand choices, reveal them, and play all matching lowest-value creature choices
- Aura Barbs. attribute each of two damage batches to the originating enchantment and its controller or attachment
- Venser, Visionary Traveler. add entry counters for objects not cast from the hand while excluding tokens
- Turtle Tracks. let a chosen set of targets search, put into play, and shuffle independently
- Greensleeves. create a named token with an ability
- Ballroom Brawlers. select a keyword at resolution and grant it to the source and an optional target
- Sentinel. set base toughness using paired blocking or blocked creature power
- Urza's Engine. use band membership as a combat filter
- Deathforge Shaman. read a card's persisted multikicker payments on entry
- Clarion Ultimatum. choose five permanents and search for one same-name card per choice before a final shuffle
- Hollow Specter. pass a variable payment to a damaged player's reveal-subset choice and a controller's discard selection
- Illusionary Mask. constrain a free face-down cast by the tracked mana payment and give its permanent a face-up replacement
- Essence of the Wild. replace entering controlled creatures with copies of an existing source
- Gauntlets of Chaos. exchange two same-type targets and destroy their attachments if the exchange succeeded
- Oriss, Samite Guardian. pay by discarding another card sharing the source name and restrict the target player's spells and attacks
- T'Pring, Never Parted. track creatures that actually fought and register a temporary death trigger for that group
- Tar Fiend. count sacrifices to devour as the discard amount of an entry trigger
- Sarkhan's Whelp. observe activation of an ability from a named planeswalker subtype
- Flames of the Blood Hand. prohibit prevention of this spell's damage and install life-gain denial for the damaged entity's player
- Camel. prevent damage from a specified source subtype to an attacker and members of its band
- Death Spark. bind an upkeep trigger in graveyard to the directly adjacent card
- Ashen Ghoul. filter a graveyard activation by card ordering relative to its source
- Demonic Hordes. allow an opponent to choose which land is sacrificed if the upkeep payment is declined
- Matoc, Lavamancer. trigger from exact per-recipient damage totals of a controlled source and grant next-turn play permission
- Quarry Colossus. insert a card beneath a dynamic number of cards in its owner's library
- Saproling Infestation. trigger when a spell is announced with kicker payment
- Mist of Stagnation. choose a distinct group to untap whose size equals the active player's graveyard count
- Shape of the Wiitigo. evaluate a host's attack or block history since the prior upkeep
- Enthralling Hold. enforce an Aura's tapped-target restriction only at casting
- Antagonism. test whether any opponent of the step player received damage this turn
- Johan. optionally grant an attack restriction and a conditional vigilance-like rule through combat
- Marrow Chomper. count sacrifices to devour as an entry trigger amount
- Rampaging Soulrager. count unlocked Room doors among controlled permanents
- Old Man of the Sea. keep control only while both source tap state and a relational power predicate stay true
- Rivalry. compare any step player's land count to all others
- Remove Enchantments. move a union of type, ownership, control and attachment relationships, then destroy remaining matching groups
- Void Stalker. move source and target to their owners' libraries and shuffle each affected library
- Shaman's Trance. grant access to other players' graveyards and restrict their graveyard play for the turn
- Mindblaze. choose a name and a number, reveal a target's library, and test the exact match count
- Scorching Lava. grant kicker-gated death replacement and regeneration prohibition on the damage recipient
- Creepy Puppeteer. bind a temporary base-stat change to the sole other creature in an attack declaration
- Retriever Phoenix. replace learning with an optional return of the source from graveyard
- Howling Galefang. filter the owner's exile by card keyword ability and use it in a continuous rule
- Rohgahh of Kher Keep. on declined payment, tap a named group and give that group to a chosen opponent
- Monstrous War-Leech. mill while applying entry replacement conditioned on cast option
- Rite of Ruin. choose an order of types and use it for sequential sacrifice rounds of different sizes
- Titania, Rugged Rumbler. let an opposing caster choose between two distinct ward costs
- Whipkeeper. read damage previously received by a target creature this turn
- Coalition Honor Guard. require legal announced targeting to include the mandatory class when possible
- Cytoshape. choose an untargeted nonlegendary copy source for one targeted recipient
- Wall of Caltrops. filter all creatures blocking one attacker by subtype before granting banding
- Erebos's Titan. trigger from graveyard when any creature leaves an opponent's graveyard and allow a discard cost
- Perilous Predicament. choose and sacrifice two filtered groups with distinct type criteria
- Emblazoned Golem. enforce at most one mana of each color in the constrained portion of a cost
- Imperiosaur. restrict payment to mana produced by basic lands
- Shimatsu the Bloodcloaked. choose sacrifices while entering and use the count for entry counters
- Snowblind. compute Aura stats from snow lands controlled by an attacking host's defender or by its own controller
- Carry Away. unattach the Equipment that is itself an Aura's host
- Cyclone. count wind counters after adding one and use the count for both payment and damage
- Kemba's Legion. calculate additional block capacity from live Equipment attachments
- Roiling Horror. set characteristic stats to the controller's life minus the highest opponent life
- Gruesome Discovery. replace a target discard with chosen revealed hand discards if a creature died this turn
- Hakim, Loreweaver. return an Aura to play already attached subject to an activation restriction
- Peace Talks. prohibit attacking and targeting for the current and following turns
- Tahngarth's Rage. use opposite static bonuses depending on the Aura host's attacking status
- Heightened Awareness. discard the controller's hand during replacement of entry
- Vizier of the Anointed. trigger on activation of specified keyword abilities from a graveyard
- Time and Tide. simultaneously phase in existing phased-out creatures and phase out a different group
- Leeches. remove all of the target player's poison and use the exact removed count for damage
- Elephant Resurgence. each player creates a token with live stats based on that token controller's graveyard
- Trap Runner. mark an already attacking creature blocked without adding a blocker
- Soulquake. simultaneously return creatures from battlefield and graveyards to their owners' hands
- Even the Odds. impose a cast restriction comparing controlled creature counts with each opponent
- Razor Boomerang. grant an ability whose payment unattaches the Equipment and whose later steps use the prior host
- Insubordination. schedule according to an Aura host's controller and test the host's attack history
- Tenacious Hunter. use presence of any creature with a specified kind of counter for static keywords
- Grenzo's Rebuttal. run choices for each player from the next seat's permanents, then destroy the selected group
- Impelled Giant. bind the chosen permanent tapped as payment and use its power for the stat bonus
- Rock Hydra. replace damage pointwise with counter removal up to the number available
- Drought. charge a land sacrifice for each black symbol in spell and activation costs
- Cloak of Confusion. suppress host combat damage after an optional unblocked trigger and make defender discard randomly
- Ydwen Efreet. branch on a coin flip to remove a blocker and clear sole blocked state
- Tourach's Chant. bind an entering land controller to a damage alternative paid with a negative counter
- Delif's Cube. set a temporary unblocked trigger for a target and suppress damage while rewarding counters to the spell source
- Lightning Surge. modify damage and bypass prevention when the graveyard threshold condition is met
- Bloodfire Enforcers. condition static keywords on separate instant and sorcery presence in graveyard
- Veiled Serpent. permanently animate a dormant enchantment with a defender-dependent attack restriction
- Windwright Mage. condition a static keyword on graveyard card type presence
- Psychic Theft. grant a cast permission for a hand-exiled card with a conditional next-end-step return
- Candles of Leng. compare a revealed card's name with graveyard cards and either mill it or draw it
- Thoughtcutter Agent. reveal a chosen player's entire hand after that player loses life
- Foul Emissary. trigger only on a sacrifice paid for an emerge spell and bind that sacrificed source
- False Dawn. replace colored mana the controller produces with white and grant a color-substitution permission
- Tek. compose independent land-presence static bonuses and keywords
- Spoils of War. fix a cast-time X by a chosen opponent's matching graveyard card count
- Absolving Lammasu. choose and suspect an optional opposing target alongside unconditional life gain
- Pure Intentions. trigger on discard caused by opposition and track cards for an immediate or delayed return
- Structural Collapse. choose different permanent types for one player's sacrifices, then damage that player
- Vengeful Firebrand. condition a static keyword on a matching graveyard subtype
- Backdraft. choose a previously cast sorcery and read the damage it dealt this turn
- Inventive Wingsmith. track whether the controller cast from hand this turn and grant a persistent keyword counter
- Veteran's Voice. tap an Aura host as cost and exclude that host from targets
- Touch of the Eternal. snapshot permanents at resolution and set life total to the count
- Voodoo Doll. bind X to the current counters on the source before paying a doubled activation cost
- Scrounge. have the target opponent select their own graveyard card, then give its battlefield object to the caster
- Swimmer in Nightmares. check whether any one graveyard reaches a count threshold
- Eye of Yawgmoth. size a revealed library group by the sacrificed creature's power
- Acidic Dagger. attach temporary damage and leaves-the-battlefield triggers to a selected creature
- Joven and Chandler. use the mana value of a departed artifact to award permanent counters
- Chain of Silence. offer a land sacrifice and spell copy to the controller of the effect's target
- Firestorm Phoenix. replace a death with revealed hand return and a short-lived play prohibition for that card
- Butcher Orgg. alter combat damage recipients to include any creatures controlled by the defender
- Cyclopean Tomb. link duration to the presence of counters added by this source and run recurring cleanup after source death
- Scaleguard Sentinels. bind a reveal-or-control casting check to entry counters
- Curse Artifact. route the upkeep trigger, sacrifice option, and damage through the Aura host's controller
- Ring of Ma'rûf. replace the next draw with a card selection from outside the game
- Farrel's Mantle. put an unblocked trigger and optional damage choice on the host controller and suppress its later combat damage
- Urborg Stalker. filter a step player's permanents and deal damage to that player
- Call to Arms. keep a player and color choice and compute a strict color-mode comparison over their nontoken permanents
- Spiritual Focus. trigger on cards discarded due to opposing spells or abilities
- Wand of Ith. randomly reveal from a hand and offer a dynamic life payment instead of discarding the shown card
- Melee. let another player make the defender's blocker choices
- Spectral Cloak. condition Aura-host shroud on the host's current untapped state
- Tropical Storm. aggregate distinct damage amounts for overlapping filters into one damage event per recipient
- Sealed Fate. let one player look at another's top X, exile one, and order the remainder on top
- Thelon's Chant. bind an entering land controller to a damage alternative paid with a negative counter
- Flash Conscription. grant a temporary combat-damage life trigger if white mana was paid in casting
- Giant Albatross. find each source that damaged a departed creature this turn and let their controllers pay separately
- City in a Bottle. restrict and remove objects by where their names were first printed
- Autumn Willow. grant a chosen player an exception to the source's shroud
- Instill Furor. grant an Aura host an end-step trigger testing its own attack history
- Floodtide Serpent. charge a return-to-hand cost when declaring an attack
- Stromgald Spy. grant ongoing public hand visibility and suppress combat damage on the chosen branch
- War Historian. test attack history specifically against battles for a continuous keyword
- Pyramids. replace a land's next destruction with clearing marked damage
- Venarian Glimmer. constrain a choice from a revealed hand by dynamic X mana value
- Runesword. grant linked death and damage-history effects using a targeted attacking creature as source
- Fungal Shambler. use the damaged opponent as the discard player while the source controller draws
- Cocoon. when the counter-removal step fails, sacrifice the Aura and apply permanent changes to the former host
- Wiitigo. remember block relationships since the controller's last upkeep
- Spiritual Sanctuary. evaluate the active upkeep player's land subtype and give that player life
- Search the City. compare played card names against linked exile and grant an extra turn after exhausting the group
- Elder Spawn. offer an upkeep sacrifice payment and otherwise sacrifice the source and deal damage from it
- Goblin Flotilla. condition temporary combat-pair triggers on declined beginning-of-combat payment
- Torrent of Lava. grant all creatures a temporary prevention ability while the spell is on the stack
- Rumbling Aftershocks. use the triggering spell's multikicker count in a damage amount
- Superior Numbers. use difference between two players' controlled creature counts in damage
- Mungha Wurm. limit land untaps during the untap turn-based action to one choice
- Wojek Apothecary. calculate a prevention recipient group from a target and every other creature sharing its colors
- Fiery Bombardment. count red symbols in a sacrificed creature's mana cost
- Krovikan Plague. tap an Aura host as an activation cost and put a counter on that same creature
- Minamo's Meddling. compare revealed hand card names to a countered spell's splice payment choices
- Legions of Lim-Dûl. implement snow variants of landwalk blocking restrictions
- Wild Mammoth. give control to the unique leader in creature count at upkeep
- Tangle Kelp. inspect Aura host's prior-turn attack history when untapping
- Shelkin Brownie. remove a family of banding abilities for a limited duration
- Disorder. create a damage batch covering matched creatures and their distinct controllers
- Ghostly Flame. make damage have a replacement color identity without changing its source's colors
- Rime Dryad. implement snow variants of landwalk blocking restrictions
- Golgothian Sylex. filter nontoken permanents by the first printing of their names
- Psychic Transfer. exchange life totals conditionally on the absolute difference
- Silhouette. prevent damage to a marked target only from a spell or ability that targeted it
- Regicide. record three seats' draft color choices and use them in targeting
- Warden of the Beyond. check whether an opponent owns any card in exile for a continuous bonus
- North Star. allow color and type substitution for one spell this turn
- Moratorium Stone. match a graveyard target's name against other graveyard cards and permanents for exile
- Flowering Lumberknot. use soulbond pairing as a combat declaration condition
- Cunning Giant. allow a different combat damage recipient for an unblocked attacker
- Caller of the Untamed. exile a drafted creature during setup and use its mana value for a copy-token activation
- Hollow Warrior. require tapping a nonparticipant creature at attack or block declaration
- Hint of Insanity. reveal a hand and discard all duplicate-name nonlands
- Stonewise Fortifier. prevent only damage from a selected creature to this source for the turn
- Volatile Chimera. exile drafted cards before game and randomly copy one while retaining an ability
- Brutal Suppression. add a sacrifice requirement to matching activated abilities
- Exiled Doomsayer. tax the morph turn-up special action
- Tribal Golem. compose separate subtype-based conditional keywords and an activated ability
- Sheltering Prayers. give basic lands shroud separately by each controller's land count
- Bone Shaman. grant a turn-long prevention of regeneration keyed to creatures damaged by the source
- Bound. use the colors of a sacrificed creature to bound a follow-up graveyard selection
- Channel. temporarily grant an activation that trades a life payment for mana
- Dinosaur Headdress. choose from linked craft exile on attachment and continuously copy that card onto the host
- Elbrus, the Binding Blade. unattach the triggering Equipment before transforming it
- Enduring Angel. replace a life total reduction with a transformation and life reset, and lose if transformation fails
- Expensive Taste. exile the top cards of an opponent's library face down and grant viewing and play permissions
- Eye of Ojer Taq. select a craft pair sharing a card type
- Flesh. use the power of a just-exiled graveyard card to place counters on a different target
- Hadana's Climb. check a target's counter total after adding one and transform the source if high enough
- Holy Frazzle-Cannon. use the equipped attacker and creatures sharing any of its subtypes as counter recipients
- Invasion of Arcavios. select one spell card across library, graveyard or outside the game with a conditional shuffle
- Kaldring, the Rimestaff. grant a turn-long play permission for a graveyard card with tapped entry
- Metzali, Tower of Triumph. choose randomly from attacking history for a destruction step
- Misty Salon. count unlocked Room doors to calculate token stats on unlock
- Path of Mettle. count declared attackers having any qualifying keyword before transforming
- Revel in Silence. prohibit both casting and opposing loyalty activations for a turn
- Rise. choose and move targets from two distinct zones to their owners' hands
- Shahrazad. run a subgame with library decks and propagate its result to players' life totals
- Suppression Ray. track creatures that actually became tapped and scale a later selection by the variable energy payment
- The Enigma Jewel. select a variable-size craft group filtered by presence of activated abilities
- The Great Synthesis. allow any number of free casts from hand before flickering a double-faced Saga
- The Great Work. deal one amount to a target opponent and the creatures that player controls
- Toralf's Hammer. grant an ability with mana, host tap and unattachment costs, host-sourced damage, and Equipment recovery
- Toralf, God of Fury. bind excess noncombat damage and exclude the initial recipient from the reflexive target
- Turntimber Symbiosis. apply extra entry counters to a selected looked-at creature according to its mana value
- Wretched Bonemass. grant each keyword for which a linked craft material currently has that keyword
