# Official card rulings

This audit uses Wizards rulings in the Blood Moon workbench. It starts with the 110 most repeated exact wordings and adds the next 42 most frequent wordings after punctuation and case are normalized. Related wordings are grouped by the game rule they describe. The third pass reviews 150 further recurring rules in order of the frequency of their normalized wording. The counts are distinct Oracle cards within each group. Groups can overlap when a ruling covers several rules. The descriptions below are paraphrases.

Tested groups link to a scenario for the general rule. Partial groups record the part that was exercised. The other entries name a missing mechanic, a format limitation, a superseded ruling, or advice that has no game effect.

| Rank | Cards | Ruling | Result |
| ---: | ---: | --- | --- |
| 1 | 688 | Calculate total cost using additions and reductions. Mana value comes from the mana cost. | Tested. Cost modifiers and mana value. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 2 | 438 | Cost choices are exclusive, and compatible additional costs or payment methods can still apply. | Tested. Free casts, mandatory additional costs and convoke with an alternative cost. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 3 | 263 | An alternative spell name may be chosen when its face meets the name restrictions. | Engine gap. There is no card-name choice over the catalogue and its alternative faces. |
| 4 | 252 | Food and Clue are artifact subtypes even on artifacts with other card types. | Tested. Both subtypes and the creature-type catalogue. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 5 | 244 | A kicker cost is paid at most once for each instance. Paying it makes the spell kicked. | Tested. One kicker payment and a kicked entry trigger. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 6 | 236 | A copy of a kicked spell is kicked, including the permanent token it may become. | Tested. A permanent spell's copy becomes a kicked token. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 7 | 235 | Putting an uncast permanent onto the battlefield cannot pay its kicker. | Tested. Putting a creature onto the battlefield offers no kicker. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 8 | 235 | Copying a permanent does not carry over the original spell's kicker payment. | Tested. Copying an existing permanent leaves its casting choice behind. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 9 | 225 | The same permanent cannot be sacrificed to pay two costs. | Tested. One artifact cannot pay two sacrifice costs. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 10 | 220 | Flashback supplies a graveyard cast and exiles the spell whenever it leaves the stack. | Tested. Resolution, a counterspell and a change to library destination. [ruling tests](../../engine/rulebook/rulings_tests.blood), [action tests](../../engine/rulebook/actions_tests.blood) |
| 11 | 219 | A card can be cast with flashback as soon as normal priority and timing permit after it reaches the graveyard. | Tested. Casting a freshly milled spell at the next priority. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 12 | 218 | Flashback still obeys the spell's timing restrictions. | Tested. A sorcery still needs a main phase and an empty stack. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 13 | 181 | A spell or ability with no remaining legal targets provides none of its rewards and takes none of its resolution payments. | Tested. No energy or payment after the only target becomes illegal. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 14 | 174 | Either of two commanders can satisfy a condition that checks whether you control a commander. | Tested. A commander condition succeeds with only the second commander on the battlefield. [Commander examples](../../engine/rulebook/commander_tests.blood) |
| 15 | 165 | Casting a spell for free sets a mana-cost X to zero. | Tested. A free cast records zero for X. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 16 | 165 | Using suspend puts the card into face-up exile without using the stack. | Engine gap. Suspend is unavailable. |
| 17 | 160 | Landfall sees lands played and lands entering by other means. | Tested. Both playing and putting a land onto the battlefield. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 18 | 160 | A permanent gaining the land type does not cause landfall. | Tested. An effect adding the land type causes no entry trigger. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 19 | 150 | Both commanders begin in the command zone and each uses a deck slot. | Tested. Each player starts with a pair in the command zone and a 98-card deck. [Commander setup tests](../../engine/bots/commander_tests.blood) |
| 20 | 149 | A joke about eating cards has no game effect. | Illustration. Physical advice. |
| 21 | 149 | An instruction that acts on one of two commanders lets the player choose at the time. | Engine gap. An effect cannot choose among a player's commanders in the command zone. |
| 22 | 145 | Turning an existing permanent face up does not cause an entry trigger. | Tested. Turning a creature face up leaves its entry trigger idle. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 23 | 144 | Changing face-up status leaves the same permanent and preserves legal targets and attachments. | Tested. A targeted creature keeps its attachment and receives the effect after it turns face up. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 24 | 138 | A deck with two commanders uses their combined color identities. | Tested. A deck can use both colors from its commander pair. [Commander examples](../../engine/rulebook/commander_tests.blood) |
| 25 | 137 | A copy can have an Adventure as a copiable characteristic and loses that copy status in a new zone. | Tested. The Adventure is copied and reverts to the original card when bounced. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 26 | 128 | An Adventure uses the alternative spell's characteristics on the stack. | Tested. The spell uses its alternative face and resumes its normal face in exile. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 27 | 125 | Exiling an Adventure elsewhere does not give permission to cast the permanent. | Tested. Exile from another source grants no permission. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 28 | 123 | Lifetime use and combat damage are tracked separately for two commanders. | Tested. Tax and combat damage are tracked for each designated card. [Commander setup tests](../../engine/bots/commander_tests.blood), [Commander rules tests](../../engine/rules/commander_tests.blood) |
| 29 | 122 | Energy is counted on players, who can pay only the energy they have. | Tested. Energy belongs to the player and a third unaffordable payment is skipped. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 30 | 122 | Energy persists between steps and phases and is separate from mana. | Tested. Energy remains after a phase change and the mana pool is empty. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 31 | 117 | The status of two designated commanders is independent of color and later text changes. | Tested. Matching color identities are permitted, and changing face or copy identity preserves designation. [Commander setup tests](../../engine/bots/commander_tests.blood), [Commander examples](../../engine/rulebook/commander_tests.blood) |
| 32 | 117 | The partner and Background abilities have distinct requirements for using two commanders. | Tested. A Background pairs only with the matching designation ability. [Commander examples](../../engine/rulebook/commander_tests.blood) |
| 33 | 115 | A reflexive trigger lets players respond after the payment. An ordinary instruction continues resolving. | Tested. The ordinary reward resolves immediately and the reflexive one waits on the stack. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 34 | 115 | A single optional energy payment cannot be made repeatedly. | Tested. Each offered energy payment is made at most once. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 35 | 115 | Having an Adventure refers to the alternative characteristics, including when the object uses them. | Superseded in part. The current rule includes spells cast as an Adventure (CR 716.2a). A filter for having an Adventure is unavailable. |
| 36 | 114 | A player chooses the stack order of their simultaneous landfall triggers. | Tested. The last landfall ability placed on the stack resolves first. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 37 | 110 | Convoke pays the total cost after modifiers without changing mana value. | Partial. Convoke pays the modified cost. The same mana-value logic is tested with a non-convoke spell. [mana tests](../../engine/rulebook/mana_tests.blood), [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 38 | 110 | A creature spent on a mana ability cannot also pay through convoke if it was tapped or sacrificed. | Partial. The test rejects both using a creature for tap mana and tapping it to convoke. Payment by sacrificing it for mana has no separate regression. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 39 | 109 | Turning a permanent face up or down does not change its tapped status. | Tested. A tapped creature stays tapped when turned face up. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 40 | 108 | A newly controlled untapped creature can help pay through convoke. | Tested. A creature with summoning sickness can convoke. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 41 | 108 | An Adventure grants permission to play the card only when the spell resolves and exiles itself. | Tested. Resolution grants permission and a countered Adventure goes to the graveyard. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 42 | 106 | Playtest symbol variations are interpreted as the standard symbols. | Format gap. The workbench playtest cards are outside supported play. |
| 43 | 106 | Playtest card tournament eligibility depends on format. | Format. Tournament eligibility is outside the engine. |
| 44 | 106 | Playtest cards can need special rules outside ordinary play. | Format gap. Playtest card exceptions are unavailable. |
| 45 | 105 | Tapping to convoke does not take a creature out of combat. | Tested. A creature tapped to convoke remains in combat and deals combat damage. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 46 | 103 | Advice for recording energy with physical accessories has no game effect. | Illustration. Physical advice. |
| 47 | 103 | An exiled token cannot return to the battlefield. | Tested. An exiled token is unable to return even during the same resolution. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 48 | 99 | A copied Adventure spell cannot be cast as the permanent after it leaves the stack. | Tested. A copied Adventure goes to exile before it ceases to exist. [spell copy tests](../../engine/rules/copies_tests.blood) |
| 49 | 99 | A permanent played after casting its Adventure still obeys its usual timing. | Tested. The permanent cannot be cast from exile during combat. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 50 | 92 | A multicolored creature can convoke for one of its colors or for one generic mana. | Tested. A multicolored creature offers each of its colors and generic. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 51 | 91 | An animated permanent's ability to attack and use tap symbols depends on how long it has been controlled. | Tested. An animated permanent can attack or pay a tap cost only if controlled long enough. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 52 | 89 | Devoid gives the object no color in every zone. | Partial. The importer records the characteristic as colorless while retaining its colored mana cost. The test does not move it through zones. [import test](../../engine/import/import_tests.blood) |
| 53 | 89 | Devoid sets the base color. Losing the ability or changing color in another layer does not add the mana cost's colors. | Partial. The test checks that a colored mana cost does not contribute color to a card with devoid. [import test](../../engine/import/import_tests.blood) |
| 54 | 88 | A subtype can include nontoken permanents as well as tokens. | Tested. A nontoken artifact meets a subtype restriction. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 55 | 87 | Nameless face-down permanents do not share a name. | Partial. A nameless permanent contributes no distinct name. [object tests](../../engine/rulebook/objects_tests.blood) |
| 56 | 86 | A choice made during proliferation cannot be responded to separately. | Tested. Players can respond to the spell before resolution. The choice itself gives no priority. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 57 | 86 | Creature bonuses from multiple sources apply together. | Partial. Two bonuses add together. Duplicate instances of a keyword have no separate regression. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 58 | 85 | A face-down card is revealed when it leaves the battlefield or leaves the stack for another zone, and when its owner leaves or the game ends. | Partial. The regressions cover leaving the battlefield or stack and the end of a game. A player leaving while the game continues needs a separate case. [ruling tests](../../engine/rulebook/rulings_tests.blood), [view tests](../../engine/bots/view_tests.blood) |
| 59 | 85 | Only the controller may look at a face-down object without separate permission. | Tested. The controller can see the card and the other view gets only its face-down identity. [view tests](../../engine/bots/view_tests.blood) |
| 60 | 84 | Removing the final suspend counter produces a triggered opportunity to cast the card without its mana cost. | Engine gap. Suspend is unavailable. |
| 61 | 84 | Countering the final suspend trigger leaves the card exiled without the option to cast it through suspend. | Engine gap. Suspend is unavailable. |
| 62 | 84 | Countering an upkeep suspend trigger leaves the time counter in place. | Engine gap. Suspend is unavailable. |
| 63 | 84 | A suspended card is an exiled card with suspend and a time counter. | Engine gap. Suspend is unavailable. |
| 64 | 83 | Targets for a suspended spell are chosen when it is cast. | Engine gap. Suspend is unavailable. |
| 65 | 82 | Starting suspend uses the spell's timing permissions and does not require legal targets. | Engine gap. Suspend is unavailable. |
| 66 | 79 | Proliferation gives one more of every chosen object's or player's existing counter types. | Tested. A chosen creature with two counter types gets one of each. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 67 | 78 | A permission to play a modal card can include its land face. A cast permission cannot. | Tested. Playing and casting permissions differ for the land face. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 68 | 73 | After a permanent loses a creature type, its subtype-based ability can still grant a bonus to other matching creatures. | Tested. The source loses both bonuses and the other creature keeps both. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 69 | 72 | A modal card cannot transform. | Superseded. The current rules allow modal permanents to transform and modal cards to enter transformed (CR 701.27, 712.3, 712.11a). The current behavior is tested. [copy and transform tests](../../engine/rulebook/copies_tests.blood) |
| 70 | 70 | Kindred counts as its own card type. | Tested. A kindred instant counts as having two card types. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 71 | 69 | A prepared spell copy can exist in exile. | Engine gap. Prepare is unavailable. |
| 72 | 69 | A prepared spell is cast by its current controller. | Engine gap. Prepare is unavailable. |
| 73 | 69 | Clearing preparation removes its associated spell copy. | Engine gap. Prepare is unavailable. |
| 74 | 69 | Preparation persists through changes to type or text. | Engine gap. Prepare is unavailable. |
| 75 | 69 | A failed or countered prepare spell leaves the source unprepared. | Engine gap. Prepare is unavailable. |
| 76 | 69 | Preparation is not copied. | Engine gap. Prepare is unavailable. |
| 77 | 69 | Only an object with a prepare spell can create the exiled copy when it becomes prepared. | Engine gap. Prepare is unavailable. |
| 78 | 68 | The chosen Army is remembered even if it gets no counters. | Engine gap. Amass chooses an Army but does not keep it for a later instruction. |
| 79 | 68 | Proliferation allows selecting no objects and only reaches permanents and players. | Tested. A player can choose nothing, and cards outside the battlefield are excluded. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 80 | 66 | Simultaneous chapter abilities are ordered and aimed before any resolve. | Tested. Both chapters choose targets after ordering and before either resolves. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 81 | 66 | A sacrifice trigger recognizes Clues sacrificed for any reason. | Tested. A Clue sacrificed to an unrelated spell fires the trigger. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 82 | 66 | A chapter triggers when the number of lore counters rises past its threshold. | Tested. Adding two lore counters at once triggers both chapters. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 83 | 66 | A chapter on the stack survives its source leaving the battlefield. | Tested. Bouncing the Saga leaves its chapter on the stack. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 84 | 64 | A madness trigger is put on the stack after the action that caused the discard, above a spell it paid for. | Engine gap. Madness is unavailable. |
| 85 | 64 | Proliferating can trigger abilities even when the player chooses nothing. | Engine gap. Proliferation has no event for a trigger to observe. |
| 86 | 64 | Madness still counts as discarding and works regardless of why the card was discarded. | Engine gap. Madness is unavailable. |
| 87 | 64 | Only moving cards from hand can count as discarding. | Tested. Milling causes no discard trigger and discarding from hand does. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 88 | 63 | Declining the madness cast sends its card to the graveyard. | Engine gap. Madness is unavailable. |
| 89 | 63 | A spell cast with madness behaves like a normal spell on the stack. | Engine gap. Madness is unavailable. |
| 90 | 63 | A library search with a stated quality can find nothing. | Tested. An empty answer is accepted even with a qualifying card in the library. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 91 | 62 | +1/+1 and -1/-1 counters cancel in equal pairs. | Tested. One kind of counter remains after pairs cancel. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 92 | 61 | Madness can cast the spell while its trigger resolves even outside ordinary timing. | Engine gap. Madness is unavailable. |
| 93 | 60 | A Background that is a commander only meets a creature restriction while it is a creature. | Tested. Changing its type changes whether it meets a commander creature filter. [Commander examples](../../engine/rulebook/commander_tests.blood) |
| 94 | 59 | A noncreature kindred card can have a creature type. | Tested. A kindred instant in a graveyard matches its creature type. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 95 | 58 | A token copying a permanent does not carry over the value chosen for X. | Tested. A token copying a permanent starts with zero for X. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 96 | 57 | The color identity of a double-faced Commander card uses both faces. | Tested. A back-face color indicator contributes to the front card’s identity. [Commander examples](../../engine/rulebook/commander_tests.blood) |
| 97 | 55 | Foretelling is a special action during the player's own turn. | Engine gap. Foretell is unavailable. |
| 98 | 55 | Devoid cards have a frame that can show color despite their game characteristics. | Illustration. Frame appearance is outside the engine. |
| 99 | 55 | Cycling is an activated ability and does not cast the card. | Tested. Cycling puts its ability on the stack and discards the card. [basic rules tests](../../engine/rulebook/basics_tests.blood) |
| 100 | 55 | Devotion counts colored, hybrid, and Phyrexian symbols in mana costs. | Tested. Each special symbol counts once when one or both of its colors match (CR 700.5). [mana tests](../../engine/rulebook/mana_tests.blood) |
| 101 | 54 | A manifested double-faced card enters face down and can be turned to its front creature face. | Tested. Turning a manifested double-faced creature up restores its front face. [interaction tests](../../engine/rulebook/interactions_tests.blood) |
| 102 | 53 | Amass specifies the creature type of the Army. | Partial. The engine chooses an Army and can create a token with the supplied subtypes. Spelling out every subtype variant has no separate regression. |
| 103 | 53 | Domain counts the distinct basic land types among lands you control. | Tested. Repeated lands and other land subtypes contribute no extra types. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 104 | 53 | Choosing the same Ring-bearer again can cause a trigger. | Engine gap. The Ring can choose the same bearer again, but the engine only reports the temptation event. |
| 105 | 52 | Disguise checks the abilities the permanent would have if turned face up, including ability removal. | Open. A dedicated case is needed for the hypothetical face-up effects (CR 702.168d). |
| 106 | 52 | A double-faced card put onto the battlefield ordinarily enters front-face up and needs a legal front face. | Partial. Exiling and returning a transformed card restores its front face. The illegal front-face case needs a regression. [interaction tests](../../engine/rulebook/interactions_tests.blood) |
| 107 | 52 | A Saga is sacrificed once the last chapter has left the stack and enough lore remains. | Tested. A final chapter with no legal target still leads to the Saga's sacrifice. [mechanics tests](../../engine/rules/mechanics_tests.blood) |
| 108 | 52 | A modal permanent uses the mana value of its face up, while a modal card in hand uses its front face. | Tested. The land face has mana value zero after it is played. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 109 | 52 | The face markers on a double-faced card describe its printing. | Illustration. Frame appearance is outside the engine. |
| 110 | 52 | Face-down objects must remain distinguishable and their order of entry must remain clear. | Partial. Views retain separate object identities and hide the card. Entry order as seen by players needs a regression. [test file](../../engine/bots/view_tests.blood) |
| 111 | 51 | A player with ten poison counters loses as a state-based action. | Tested. Combat poison eliminates a player still above zero life. [test file](../../engine/rulebook/interactions_tests.blood) |
| 112 | 51 | A colon separates an activated ability's cost from its effect. | Illustration. This describes printed syntax. The card model receives the cost and effect separately. |
| 113 | 51 | Foretell is an alternative cost that allows applicable additional costs. | Engine gap. Foretell is unavailable. |
| 114 | 51 | Kindred is the current name for the former tribal card type. | Tested. It counts as a distinct card type. [test file](../../engine/rulebook/rulings_tests.blood) |
| 115 | 50 | An adventurer uses the permanent characteristics in its graveyard. | Tested. The alternative spell does not determine targets there. [test file](../../engine/rulebook/rulings_tests.blood) |
| 116 | 50 | A cascade ability goes above its own spell, and the spell it casts goes above the original. | Tested. The ruling is exercised even when the original is countered. [test file](../../engine/rulebook/interactions_tests.blood) |
| 117 | 50 | A counter replacement can change the number of poison counters from toxic. | Tested. Doubling poison leaves the combat damage unchanged. [player counter tests](../../engine/rulebook/player_counters_tests.blood) |
| 118 | 50 | Changing toxic combat damage does not change its poison count. | Tested. Doubling damage changes life lost and gained while leaving poison unchanged. [test file](../../engine/rulebook/interactions_tests.blood) |
| 119 | 50 | A split card has two names and only one may be named at a time. | Engine gap. There is no Oracle card-name choice. |
| 120 | 50 | Toxic applies only to combat damage dealt to a player. | Partial. The positive combat case is tested. The creature, planeswalker and noncombat cases need coverage. [test file](../../engine/rulebook/interactions_tests.blood) |
| 121 | 50 | A cascade ability survives the original spell being countered. | Tested. A card can still be cast after the original spell reaches the graveyard. [test file](../../engine/rulebook/interactions_tests.blood) |
| 122 | 50 | Devotion is computed as each dependent ability resolves. | Partial. The different mana symbols are covered. A test with battlefield changes before resolution is needed. [test file](../../engine/rulebook/mana_tests.blood) |
| 123 | 50 | An Adventure uses the alternative characteristics that meet the casting permission. | Partial. The alternative characteristics and temporary cast permissions have tests. Permissions from the top of the library are unavailable. [test file](../../engine/rulebook/rulings_tests.blood) |
| 124 | 50 | Only the cast half of a split card contributes its characteristics on the stack. | Tested. The stack spell has the chosen half's color and mana value. [test file](../../engine/rulebook/actions_tests.blood) |
| 125 | 50 | A land that gains creature types retains existing types and intrinsic mana abilities. | Partial. Keeping types and subtypes is tested. The intrinsic mana ability needs a separate assertion. [test file](../../engine/rulebook/objects_tests.blood) |
| 126 | 50 | The Ring can tempt a player with no creature and its temptation can trigger abilities. | Partial. The Ring progresses without a bearer. The temptation trigger in the same case needs a regression. [test file](../../engine/rules/players_tests.blood) |
| 127 | 49 | Lifelink and other normal damage consequences still apply when damage causes toxic poison. | Tested. The same hit causes poison, life loss and life gain. [test file](../../engine/rulebook/interactions_tests.blood) |
| 128 | 49 | Temptation creates the Ring if needed, advances it, and permits retaining the same bearer. | Partial. Bearer selection and progression to level four are covered. A separate repeat-choice test is needed. [test file](../../engine/rules/players_tests.blood) |
| 129 | 49 | Each player can have only one Ring and one bearer. | Partial. Existing tests exercise one Ring over multiple temptations and loss of the bearer designation on a control change. [test file](../../engine/rules/players_tests.blood) |
| 130 | 49 | A player must choose a Ring-bearer if they control a creature. | Tested. A Ring choice among two creatures is required before its spell can finish. [test file](../../engine/rulebook/interactions_tests.blood) |
| 131 | 49 | Exploring with no card to reveal still gives a counter. | Tested. Exploring an empty library gives the creature a counter and does not count as a draw. [test file](../../engine/rulebook/interactions_tests.blood) |
| 132 | 49 | An instant manifested on the battlefield is revealed by a turn-up effect but stays face down. | Tested. The reveal leaves the face-down status and does not trigger a turn-up listener. [test file](../../engine/rulebook/interactions_tests.blood) |
| 133 | 49 | Multiple toxic abilities add together. | Engine gap. The printed toxic value cannot be increased with another granted instance. |
| 134 | 49 | Players cannot interrupt the steps of exploring. | Tested. The only intervening decision arranges the publicly revealed card. Both explore instructions finish without opening priority. [interaction tests](../../engine/rulebook/interactions_tests.blood) |
| 135 | 49 | A spell whose targets all became illegal does not cause the Ring to tempt. | Tested. Removing the target keeps the Ring at level zero. [test file](../../engine/rulebook/interactions_tests.blood) |
| 136 | 49 | The Ring acquires its abilities in order and retains them for the game. | Partial. The fourth ability and retention after a control change have tests. Separate coverage of the second and third abilities is still needed. [test file](../../engine/rules/players_tests.blood) |
| 137 | 49 | Cascade exiles cards as required even when casting the hit is declined. | Partial. Required exiling and the random return of misses are covered when the spell is cast. [test file](../../engine/rules/exile_and_cast_tests.blood) |
| 138 | 47 | Casting a foretold spell obeys the normal timing for its type. | Engine gap. Foretell is unavailable. |
| 139 | 47 | Cascade checks both the exiled card and the result of casting it against its strict limit. | Tested. The cast offer excludes an expensive reverse face of a qualifying modal card. [test file](../../engine/rulebook/interactions_tests.blood) |
| 140 | 47 | A permanent that left the battlefield can still explore using last known information. | Tested. Its last controller gets the revealed land, and a creature-filtered listener sees the explorer's last battlefield type. [library test](../../engine/rulebook/interactions_tests.blood), [trigger test](../../engine/rulebook/choice_order_tests.blood) |
| 141 | 47 | Exploring a land puts it into hand. With a nonland card the counter precedes the choice of destination. | Tested. Revealing a land moves it to hand. Revealing a nonland gives a counter before choosing where the card goes. [test file](../../engine/rulebook/interactions_tests.blood) |
| 142 | 47 | Snow does not add a card type or confer a game action. | Tested. Snow and basic are independent of a land's types. [test file](../../engine/rulebook/objects_tests.blood) |
| 143 | 47 | A copy can retain its original targets while choosing legal replacements for others. | Tested. A divided spell's copy keeps one target, changes the other, and deals the original shares. [test file](../../engine/rulebook/copies_tests.blood) |
| 144 | 46 | A creature cannot be prepared a second time while already prepared. | Engine gap. Preparation is unavailable. |
| 145 | 46 | A preparation card uses its creature characteristics outside the stack. | Engine gap. Preparation is unavailable. |
| 146 | 46 | Copy exceptions on a prepared creature do not change its copied prepare spell. | Engine gap. Preparation is unavailable. |
| 147 | 46 | Failing all targets prevents the scry instruction. | Tested. No arrange question follows the failed spell and its library stays in order. [test file](../../engine/rulebook/interactions_tests.blood) |
| 148 | 46 | Permission to treat mana as any type does not make it snow mana. | Partial. Paying the snow cost requires a snow source. A separate as-any-type permission is needed in this test. [test file](../../engine/rules/mana_rules_tests.blood) |
| 149 | 46 | A spell that checks snow mana spent can still be cast without any snow spent. | Open. Snow mana payment and spent-mana queries are tested separately. [test file](../../engine/rules/mana_rules_tests.blood) |
| 150 | 46 | A generic cost reduction cannot reduce snow symbols. | Open. The existing payment test enforces the remaining snow cost without first applying a reduction. [test file](../../engine/rules/mana_rules_tests.blood) |
| 151 | 46 | A snow symbol can be paid by mana of any color from a snow source. | Tested. Snow payment distinguishes the source separately from the mana color. [test file](../../engine/rules/mana_rules_tests.blood) |
| 152 | 46 | Scry permits any split between the top and bottom of the library. | Tested. A player splits the cards and draws the chosen top card afterward. [test file](../../engine/rulebook/interactions_tests.blood) |
| 153 | 46 | Scry permits reordering each of the piles. | Tested. Both piles are reordered and the next draw respects that choice. [test file](../../engine/rulebook/interactions_tests.blood) |
| 154 | 46 | Scry and the instructions that follow it are applied in written order. | Tested. The draw uses the post-scry order. [test file](../../engine/rulebook/interactions_tests.blood) |
| 155 | 45 | A split card outside the stack uses the combined mana value. | Tested. The library-independent mana value filter and the stack value use different halves. [test file](../../engine/rulebook/actions_tests.blood) |
| 156 | 45 | An unassembled Contraption goes to its scrapyard immediately. | Format. Contraptions are unavailable. |
| 157 | 45 | Cranking a Contraption from the current sprocket is optional. | Format. Contraptions are unavailable. |
| 158 | 45 | The Contraption type line includes artifact. | Format. Contraptions are unavailable. |
| 159 | 45 | A Contraption deck is separate from the main deck. | Format. Contraptions are unavailable. |
| 160 | 45 | A split card counts as one discarded card. | Open. The split card has one object number. A separate discard event regression is needed. |
| 161 | 45 | Most zone changes of Contraptions use the scrapyard. | Format. Contraptions are unavailable. |
| 162 | 45 | When a cast permission filters the spell, it tests the chosen half. | Partial. Modal cascade choices and each half's stack characteristics are covered. Split flashback with a filter needs its own case. [test file](../../engine/rulebook/interactions_tests.blood) |
| 163 | 45 | A copy of one half of a split spell uses that half. | Tested. The copy and the original apply the chosen half's effect. [test file](../../engine/rulebook/interactions_tests.blood) |
| 164 | 45 | Simultaneous Contraption triggers are ordered by their controller. | Format. Contraptions are unavailable. |
| 165 | 45 | Assembling reveals the next Contraption and chooses its sprocket. | Format. Contraptions are unavailable. |
| 166 | 45 | Assembling from an empty Contraption deck does nothing. | Format. Contraptions are unavailable. |
| 167 | 45 | Constructed Contraption decks have a size and singleton restriction. | Format. Contraptions are unavailable. |
| 168 | 45 | Limited Contraption decks can use any number of eligible cards in the pool. | Format. Contraptions are unavailable. |
| 169 | 45 | Contraption games initialize the crank counter on a starting sprocket. | Format. Contraptions are unavailable. |
| 170 | 45 | A noncreature permanent can explore. | Tested. A noncreature artifact explores and receives a counter. [test file](../../engine/rulebook/permanent_rulings_tests.blood) |
| 171 | 45 | Repeated exploration can reveal the same nonland more than once. | Tested. The second explore can send the same card to the graveyard after the first leaves it on top. [test file](../../engine/rulebook/interactions_tests.blood) |
| 172 | 45 | A split card cast normally uses one half. | Partial. Casting either selected half is exercised. This does not cover fuse or other special cast permissions. [test file](../../engine/rulebook/actions_tests.blood) |
| 173 | 45 | Assembled Contraptions are permanents and their separate deck is outside the battlefield. | Format. Contraptions are unavailable. |
| 174 | 44 | Sagas enter with a lore counter and gain one at the beginning of precombat main. | Partial. A copied Saga's entry counter is tested. The precombat turn-based action needs a separate audit assertion. [test file](../../engine/rulebook/interactions_tests.blood) |
| 175 | 44 | Removing lore counters does not trigger chapters. Reaching a chapter again may trigger it. | Tested. Removing lore is silent and reaching the threshold again triggers the chapter. [test file](../../engine/rulebook/interactions_tests.blood) |
| 176 | 43 | Turning a disguised creature face up is a special action taken with priority. | Partial. Existing tests cover face-up actions and pay a morph cost from copied characteristics. Disguise-specific timing needs more coverage. [test file](../../engine/rulebook/copies_tests.blood) |
| 177 | 43 | Tapping a creature leaves its Auras untapped. | Open. Attached permanents have independent tap states. A case with an explicit tap action is needed. |
| 178 | 43 | A permanent with bestow put directly onto the battlefield is a creature. | Engine gap. Bestow is unavailable. |
| 179 | 43 | Searching uses the instructed player's library and reveals only when the instruction says to. | Partial. Search decisions and hidden cards have tests. Effects modifying searches are unavailable. [test file](../../engine/rulebook/rulings_tests.blood) |
| 180 | 43 | A disguised spell and its permanent have ward and face-down creature characteristics. | Partial. A cloaked copy and a face-down creature test check the characteristics as permanents. Disguise on the stack needs a regression. [test file](../../engine/rules/copies_tests.blood) |
| 181 | 43 | A face-down spell has mana value zero and its identity is hidden. | Tested. The opponent sees an unnamed spell and can target it with a counterspell limited to mana value zero. [Ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 182 | 42 | A Saga only triggers a chapter when its lore counters cross that chapter's number. | Tested. Adding two lore counters at once crosses two separate chapters. [test file](../../engine/rulebook/rulings_tests.blood) |
| 183 | 42 | A heroic cast trigger resolves before the spell that causes it. | Tested. The cast ability resolves while its original spell is still on the stack. [test file](../../engine/rulebook/interactions_tests.blood) |
| 184 | 42 | Heroic triggers once even when a cast targets its creature more than once. | Tested. The spell has two targets and causes one trigger. [test file](../../engine/rulebook/interactions_tests.blood) |
| 185 | 42 | Copying a spell or changing its targets does not trigger heroic. | Partial. The copied spell causes no additional trigger. Changing targets on the existing spell needs a separate case. [test file](../../engine/rulebook/interactions_tests.blood) |
| 186 | 41 | Equipment can make a creature modified even if an opponent controls the Equipment. | Tested. The Equipment controller does not affect whether a creature is modified. [test file](../../engine/rules/look_tests.blood) |
| 187 | 41 | Any kind of counter can make a creature modified, regardless of who put it there. | Partial. A non-size counter is tested. Adding it through an opponent's effect needs a separate regression. [test file](../../engine/rules/look_tests.blood) |
| 188 | 41 | A face-up plane turned face down becomes a new object. | Format. Planechase is unavailable. |
| 189 | 41 | The planeswalker symbol causes planeswalking through an inherent trigger. | Format. Planechase is unavailable. |
| 190 | 41 | Fully unlocking a Room triggers when its second door is unlocked. | Engine gap. Rooms are unavailable. |
| 191 | 41 | A plane's controller determines whom its abilities refer to. | Format. Planechase is unavailable. |
| 192 | 41 | The planar controller is normally the active player. | Format. Planechase is unavailable. |
| 193 | 41 | A transformed permanent normally keeps the mana value of its front face. | Tested. Mana value and face changes behave independently. [object tests](../../engine/rulebook/objects_tests.blood) |
| 194 | 41 | Cascade uses both halves to find a split card but checks the cost of the half to cast. | Partial. Split combined value and the two cascade checks are each tested. A split cascade case is needed. [test file](../../engine/rulebook/interactions_tests.blood) |
| 195 | 40 | Disguise has a face-down casting mode and a face-up special action. | Partial. Face-down casting and face-up special actions are tested, with additional disguise-specific cases still needed. [test file](../../engine/rules/mechanics_tests.blood) |
| 196 | 40 | Plotting is a special action and cannot be responded to. | Engine gap. Plot is unavailable. |
| 197 | 40 | A plotted spell cast for free has zero for a mana-cost X. | Engine gap. Plot is unavailable. A general free cast test covers zero for X. [test file](../../engine/rulebook/rulings_tests.blood) |
| 198 | 40 | Casting a plotted card uses its free alternative cost and still pays additional costs. | Engine gap. Plot is unavailable. |
| 199 | 40 | A bestow spell on the stack is an Aura or a creature, according to the casting choice. | Engine gap. Bestow is unavailable. |
| 200 | 40 | Plot requires a main phase, priority and an empty stack. | Engine gap. Plot is unavailable. |
| 201 | 40 | Raid counts a creature that attacked this turn even if it left the battlefield. | Partial. Attack history after a type change is tested. A separate departure case is needed. [test file](../../engine/rulebook/stack_tests.blood) |
| 202 | 40 | A bestow spell whose Aura target becomes illegal can resolve as a creature. | Engine gap. Bestow is unavailable. |
| 203 | 40 | A plotted card can be cast on a later turn at sorcery timing. | Engine gap. Plot is unavailable. |
| 204 | 39 | A blocker must meet all of an attacker's evasion requirements. | Tested. Flying alone does not let a creature block a flyer with shadow. [test file](../../engine/rulebook/combat_tests.blood) |
| 205 | 39 | A Blood token can have additional subtypes and still be a Blood. | Partial. The filter tests cover artifact subtypes without making them exclusive. A Blood token with additional types needs a case. [test file](../../engine/rulebook/rulings_tests.blood) |
| 206 | 39 | The monarch's existing trigger does not resolve after its controller leaves the game. | Partial. The existing loss case verifies title transfer. A distinct recipient to observe the removed trigger needs a regression. [test file](../../engine/rulebook/interactions_tests.blood) |
| 207 | 39 | When the monarch leaves play, the active player or the next remaining player takes the title. | Tested. Commander damage eliminates the monarch and the active player takes the title. [test file](../../engine/rulebook/interactions_tests.blood) |
| 208 | 39 | Raid does not depend on the defender or how many creatures attacked. | Partial. Counting attack history in a specific case is tested. A comparison across different defenders needs a case. [test file](../../engine/rulebook/stack_tests.blood) |
| 209 | 39 | A trigger can see a Blood token sacrificed for any reason. | Partial. The equivalent subtype-independent sacrifice trigger is tested for a Clue. [test file](../../engine/rulebook/rulings_tests.blood) |
| 210 | 39 | The current monarch controls the two inherent, sourceless triggers. | Partial. End-step drawing and combat transfer are tested. The trigger's controller and lack of source need assertions. [test file](../../engine/rules/players_tests.blood) |
| 211 | 39 | One Blood token cannot pay two costs. | Tested. An artifact cannot be sacrificed twice to pay two costs. [test file](../../engine/rulebook/rulings_tests.blood) |
| 212 | 38 | Historic includes artifacts, legendary objects and Sagas, each counted once. | Open. The filter accepts all three categories. A permanent with two qualifying qualities needs a test. |
| 213 | 38 | Speed four is maximum speed. | Tested. Repeated life-loss triggers raise speed and stop at four. [test file](../../engine/rules/mechanics_tests.blood) |
| 214 | 38 | An unblocked attack trigger uses the result of declaring blockers. | Partial. When an attacker becomes blocked is tested. A separate case for the absence of a blocker is needed. [test file](../../engine/rulebook/combat_tests.blood) |
| 215 | 38 | Speed is tracked separately for each player. | Open. Speed counters have a separate record for each player. The interaction needs a multiplayer regression. |
| 216 | 38 | A cast with multiple alternative permissions has to pick one permission. | Partial. Alternative cost exclusivity has tests. Competing graveyard permissions on the same card need a case. [test file](../../engine/rulebook/rulings_tests.blood) |
| 217 | 38 | A player who has not started their engines has speed zero. | Partial. The initial setting of speed is tested. An amount that reads speed zero needs a case. [test file](../../engine/rules/mechanics_tests.blood) |
| 218 | 38 | Max-speed text only grants its abilities while its controller is at maximum speed. | Open. A threshold test for gaining a particular ability requires a separate case. |
| 219 | 38 | Several instances of shadow have the same effect as one. | Open. Shadow is stored as a single keyword bit. A test that adds and removes two instances needs separate coverage. |
| 220 | 38 | Gaining shadow after blockers are declared does not undo an existing block. | Tested. Combat damage still happens between the attacker and its declared blocker. [test file](../../engine/rulebook/interactions_tests.blood) |
| 221 | 38 | Casting with escape follows the usual uninterrupted casting process. | Tested. The spell moves to the stack and asks for its additional cost before priority returns. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 222 | 38 | Starting engines when controlling the required permanent is a state-based action. | Partial. The engine test exercises the start and speed increase. The stack must be inspected separately when the permanent enters. [test file](../../engine/rules/mechanics_tests.blood) |
| 223 | 38 | Speed does not increase without an effect or the inherent opponent-life-loss trigger. | Tested. Life loss triggers speed on the player's turn and subsequent instances obey the once-per-turn limit. [test file](../../engine/rules/mechanics_tests.blood) |
| 224 | 37 | A double-faced card normally enters with its front face up. | Tested. Exiling and returning a transformed creature returns it front-face up. [test file](../../engine/rulebook/interactions_tests.blood) |
| 225 | 37 | Only battlefield objects are permanents, including tokens and lands. | Tested. An emblem in command and a permanent in play have different zones and available interactions. [test file](../../engine/rules/mechanics_tests.blood) |
| 226 | 37 | A player can have only one current dungeon. | Engine gap. Dungeons are unavailable. |
| 227 | 37 | Station is an activated ability that taps another creature and uses its power. | Tested. The tapped creature can change power in response. [test file](../../engine/rulebook/keywords_tests.blood) |
| 228 | 37 | A copy token of a transforming permanent can itself transform. | Tested. The copy and original change faces at night while a single-faced copy stays put. [test file](../../engine/rulebook/interactions_tests.blood) |
| 229 | 37 | Countering a spell leaves its triggered ability on the stack. | Tested. A cascade ability resolves after its source was countered. [test file](../../engine/rulebook/interactions_tests.blood) |
| 230 | 37 | Venture choices during resolution give players no new priority. | Engine gap. Dungeons are unavailable. |
| 231 | 37 | Dungeons are available outside the player's deck and sideboard. | Engine gap. Dungeons are unavailable. |
| 232 | 37 | Completion removes a dungeon as a state-based action. | Tested. The final ability can resolve without changing the board and the dungeon still completes. [test file](../../engine/rules/dungeons_tests.blood) |
| 233 | 37 | A transforming card uses its front characteristics outside the battlefield, subject to stack exceptions. | Tested. Returning a transformed card uses its front characteristics. [test file](../../engine/rulebook/interactions_tests.blood) |
| 234 | 37 | Station symbols divide text into groups at different thresholds. | Engine gap. Station is unavailable. |
| 235 | 37 | A station threshold gives its associated abilities while the permanent has enough counters. | Engine gap. Station is unavailable. |
| 236 | 37 | Escape does not change a spell's ordinary timing. | Tested. A sorcery can escape during the main phase and cannot during combat. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 237 | 37 | Reaching a station's final threshold does not disable its station activation. | Engine gap. Station is unavailable. |
| 238 | 37 | A stationed creature's attack eligibility depends on how long its permanent was controlled. | Engine gap. Station is unavailable. |
| 239 | 37 | A copy can have its original's printed station abilities but receives none of its counters. | Engine gap. Station is unavailable. |
| 240 | 37 | Station adds no counters if the creature has negative power. | Engine gap. Station is unavailable. |
| 241 | 37 | Venturing again can advance a dungeon whose previous room ability is still on the stack. | Engine gap. Dungeons are unavailable. |
| 242 | 37 | Entering a new dungeon room causes that room's ability to trigger. | Tested. The room trigger waits after the initiative ability resolves. [test file](../../engine/rules/dungeons_tests.blood) |
| 243 | 37 | A dungeon completes after its last pending room ability leaves the stack. | Tested. The dungeon remains until the ability leaves. A new venture can complete it early. [test file](../../engine/rules/dungeons_tests.blood) |
| 244 | 37 | A back face can use a color indicator to define its color. | Tested. Back-face color contributes to a commander's identity. [test file](../../engine/rulebook/commander_tests.blood) |
| 245 | 37 | A player with no current dungeon chooses which dungeon to enter. | Engine gap. Dungeons are unavailable. |
| 246 | 37 | A player who already has a dungeon chooses an available next room. | Engine gap. Dungeons are unavailable. |
| 247 | 37 | Station uses the tapped creature's power at resolution or its last known power. | Tested. The creature gains power after being tapped and may then leave. [test file](../../engine/rulebook/keywords_tests.blood) |
| 248 | 37 | Venture follows the dungeon's forward paths. | Engine gap. Dungeons are unavailable. |
| 249 | 36 | Roles from different players can remain attached to the same permanent. | Engine gap. Generic Auras work, but the Role-specific state-based action is unavailable. |
| 250 | 36 | A creature with two party types fills only one slot, and the party is made as large as possible. | Open. A fixture with one flexible creature and one single-type creature needs a test. |
| 251 | 36 | A player keeps only their newest Role on a given permanent. | Engine gap. The Role-specific state-based action is unavailable. |
| 252 | 36 | A printed power and toughness box on a station card does not make it a creature. | Engine gap. Station is unavailable. |
| 253 | 36 | Another effect can animate a station without enabling its station abilities. | Engine gap. Station is unavailable. |
| 254 | 36 | The threshold beside a station card's printed size makes it a creature as well as granting the associated abilities. | Engine gap. Station is unavailable. |
| 255 | 36 | Simultaneously attached Roles need a timestamp order to determine which survives. | Engine gap. The Role-specific state-based action is unavailable. |
| 256 | 36 | Escape excludes other alternative costs but allows applicable additional costs. | Tested. The player chooses escape or flashback, and a printed sacrifice cost still applies to escape. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 257 | 36 | A Role cannot be created attached to a permanent it cannot legally enchant. | Engine gap. Generic Aura entry is available. The creation of a Role already attached needs an engine case. |
| 258 | 36 | Role tokens have the Aura and Role subtypes and enchant creatures. | Illustration. This group describes the token definitions. The Role-specific state-based action is unavailable. |
| 259 | 36 | A targeted spell that fails all targets creates no Food tokens. | Partial. Target failure is tested with other effects and the Food subtype has tests. The combined case is open. [test file](../../engine/rulebook/rulings_tests.blood) |

Explore reveals the examined card to each player and uses the permanent's last controller when it leaves (CR 701.44a, 701.44c). Players order their simultaneous explorers in turn order starting with the active player. Each completed explore can trigger abilities, even when the library was empty (CR 701.44b, 701.44d).

## Rulings from newly supported cards

The fifth pass uses the 200 newly supported cards with the most copies in 9,154 recorded game headers. Recorded deck use is a proxy for play frequency. The recordings deliberately sample some sets of cards more often than others. The workbench keeps the ranked list and ruling sources. Counts in this part are distinct cards within that sample. Earlier rows cover repeated rulings on flashback, cost modifiers, kicker, convoke, landfall, and energy.

| Rank | Cards | Ruling | Result |
| ---: | ---: | --- | --- |
| 260 | 7 | A freshly milled jump-start card can be cast at the active player's next priority when timing permits. | Tested with a sorcery milled during the main phase. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 261 | 7 | A spell cast with jump-start goes to exile when it leaves the stack. | Tested on countering and normal resolution. [test file](../../engine/rulebook/casting_rulings_tests.blood), [test file](../../engine/rules/casting_ways_tests.blood) |
| 262 | 7 | A separate alternative cost can apply to jump-start and the discard is still required. | Open. The jump-start fixture requires a discard and uses the printed mana cost. |
| 263 | 7 | Jump-start keeps the timing of the spell's type. | Tested with the same sorcery in a main phase and during combat. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 264 | 6 | Retrace casts a card from the graveyard and requires discarding a land as a cost. | Tested by paying with a land and checking its destination. [test file](../../engine/rules/casting_ways_tests.blood) |
| 265 | 6 | The active player can retrace a spell again before the opponent gets priority. | Tested after a counterspell returns the retrace spell to the graveyard with an unused land in hand. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 266 | 6 | Retrace keeps the timing of the spell's type. | Tested with a sorcery offered during the main phase and unavailable during combat. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 267 | 6 | Surge checks whether the caster or a teammate has already cast a spell. | Partial. The two-player fixture distinguishes the caster from an opponent. Team games are unavailable. [test file](../../engine/rules/casting_ways_tests.blood) |
| 268 | 6 | A spell copy keeps the fact that its original was cast for surge. | Tested. The copy gets the effect that checks for the surge cost. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 269 | 6 | Surge leaves a spell's printed cost and mana value intact. | Tested. A mana-value filter can target a spell paid for with a smaller surge cost. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 270 | 6 | The earlier cast used by surge can still be on the stack or have been countered. | Tested with both outcomes for the earlier spell. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 271 | 5 | An animated permanent uses the time its controller has controlled the permanent to determine whether it can attack or tap to pay a cost. | Tested with two artifacts animated at the same time. [test file](../../engine/rulebook/rulings_tests.blood) |
| 272 | 5 | Exhaust can be used again when a permanent returns as a new object. | Tested. The same card can activate the ability again after returning from hand. [test file](../../engine/rulebook/permanent_rulings_tests.blood) |
| 273 | 5 | A trigger for activating an exhaust ability goes on the stack above that ability. | Open. An exhaust-specific trigger needs a case. |
| 274 | 5 | Retrace can be used again after the spell resolves or is countered and returns to the graveyard. | Tested for normal resolution and countering. [test file](../../engine/rulebook/casting_rulings_tests.blood), [test file](../../engine/rules/casting_ways_tests.blood) |
| 275 | 5 | An escaped nonpermanent returns to the graveyard on resolution. An escaped permanent enters the battlefield. | Partial. The nonpermanent case is tested. The permanent's later death needs a case. [test file](../../engine/rules/casting_ways_tests.blood) |
| 276 | 5 | When both flashback and escape are available, the player chooses which way to cast the card. | Tested. The two choices have different destinations after resolution. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 277 | 5 | When an escape card reaches the graveyard, the active player can cast it at the next legal opportunity. | Tested. After the sorcery is milled, the next priority belongs to the active player and the spell is offered. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 278 | 5 | Spectacle checks whether an opponent lost life, even if the opponent later gained it back. | Tested. Life loss by the caster alone fails the check. [test file](../../engine/rules/casting_ways_tests.blood) |
| 279 | 5 | Spectacle does not scale with the amount of life lost or the number of opponents that lost it. | Open. A three-player case should compare the costs offered with different loss totals. |
| 280 | 5 | An opponent who lost life before leaving the game can still satisfy spectacle. | Tested in a three-player game that continues after the opponent leaves. [test file](../../engine/rulebook/multiplayer_tests.blood) |
| 281 | 3 | Mayhem applies to an eligible card that its caster discarded this turn while it remains in the graveyard. | Tested. The fixture checks a turn change and a zone change followed by a return. [test file](../../engine/rules/casting_ways_tests.blood) |
| 282 | 3 | A copy of a spell with a chosen X keeps that value. | Tested. The game also distinguishes that copy from a new cast. [test file](../../engine/rules/copies_tests.blood) |
| 283 | 2 | Copying a modal spell keeps the chosen mode even if its targets change. | Tested. The chosen mode is carried over and a new target is legal. [test file](../../engine/rulebook/copies_tests.blood) |
| 284 | 2 | A copy can use information about the original spell's paid sacrifice without a second payment. | Tested. The copy deals damage using the sacrificed creature's power. [test file](../../engine/rulebook/copies_tests.blood) |
| 285 | 2 | A creature that phases out during combat is removed from combat. | Tested with an attacker that phases out before damage. [test file](../../engine/rulebook/permanent_rulings_tests.blood) |
| 286 | 2 | Effects that count creatures on the battlefield or destroy them omit phased-out creatures. | Tested with a draw based on the creature count and a mass destruction effect. [test file](../../engine/rulebook/keywords_tests.blood) |
| 287 | 2 | A permanent's entry choice survives phasing. | Tested with a remembered color and a counter. [test file](../../engine/rulebook/permanent_rulings_tests.blood) |
| 288 | 2 | A permanent phases in immediately before the appropriate untap and keeps its counters. | Tested. Phasing for a different player leaves the permanent out. [test file](../../engine/rules/outcomes_tests.blood) |
| 289 | 2 | An attachment phases out and back in with the permanent it is attached to. | Tested with a creature and its Equipment. [test file](../../engine/rulebook/permanent_rulings_tests.blood) |
| 290 | 2 | Phasing does not trigger battlefield departure or entry abilities. | Tested with listeners for both events. [test file](../../engine/rulebook/permanent_rulings_tests.blood) |
| 291 | 1 | Effects that allow extra blocks can cumulatively increase one creature's blocking limit. | Tested with one blocker and two effects adding a block each. [test file](../../engine/rulebook/permanent_rulings_tests.blood) |
| 292 | 1 | Removing an effect that allowed an extra block leaves the declared blocks in place. | Tested by destroying an Equipment after blocks are declared. [test file](../../engine/rulebook/permanent_rulings_tests.blood) |
| 293 | 1 | A multi-blocker's controller divides its damage among the creatures it blocks. | Tested. The game rejects giving the blocker's full power to each attacker. [test file](../../engine/rulebook/combat_tests.blood) |
| 294 | 1 | Multiple additional land permissions in a turn add together. | Tested. The permissions accumulate and later expire at cleanup. [test file](../../engine/rules/keyword_actions_tests.blood) |
| 295 | 1 | Putting a land onto the battlefield without playing it leaves the player's available land plays alone. | Tested. The game distinguishes the two actions. [test file](../../engine/rules/keyword_batch_tests.blood) |
| 296 | 1 | Mana restricted against casting nonartifact spells can still pay permitted non-spell costs. | Tested through the mana permission for artifact spells and non-spell payments. [test file](../../engine/rules/keyword_batch_tests.blood) |
| 297 | 1 | A copied permanent's intrinsic entry rules also apply to its token copy. | Tested with entry tapped and entry counters from the copied text. [test file](../../engine/rulebook/copies_tests.blood) |
| 298 | 1 | A token copy of an existing copy uses the copied characteristics. | Tested with chained copy exceptions and separate counters and boosts. [test file](../../engine/rulebook/copies_tests.blood) |
| 299 | 1 | A token can no longer return from exile even within the same effect. | Tested with an exile and return instruction. [test file](../../engine/rulebook/rulings_tests.blood) |
| 300 | 1 | An Equipment can make a creature modified even when another player controls that Equipment. | Tested with a foreign Equipment and a foreign Aura. [test file](../../engine/rules/look_tests.blood) |
| 301 | 1 | A counter can make a creature modified regardless of the counter's kind. | Partial. The fixture uses a +1/+1 counter. A non-size counter needs a case. [test file](../../engine/rules/look_tests.blood) |
| 302 | 1 | An Aura controlled by a different player does not make a creature modified. | Tested with a creature enchanted by an opponent's Aura. [test file](../../engine/rules/look_tests.blood) |
| 303 | 1 | An unrelated effect exiling an Adventure card gives no permission to cast it as a permanent. | Tested by exiling it without resolving the Adventure. [test file](../../engine/rulebook/rulings_tests.blood) |
| 304 | 1 | The copy of an Adventure goes to exile on resolution and then ceases to exist. | Tested by resolving the copy and checking state-based actions. [test file](../../engine/rules/copies_tests.blood) |
| 305 | 1 | A countered Adventure grants no permission to cast the permanent. | Tested by countering the spell and checking the graveyard and permissions. [test file](../../engine/rulebook/rulings_tests.blood) |
| 306 | 1 | An adventurer card in a graveyard has its permanent characteristics. | Tested with creature and sorcery filters. [test file](../../engine/rulebook/rulings_tests.blood) |
| 307 | 1 | An adventurer copy can have the copied Adventure until the copy changes zones. | Tested. Once the object changes zones it loses the copied Adventure. [test file](../../engine/rulebook/rulings_tests.blood) |
| 308 | 1 | Putting a card from a library into a graveyard does not discard it. | Tested with mill and discard effects and a discard listener. [test file](../../engine/rulebook/rulings_tests.blood) |
| 309 | 1 | Plot allows a free cast at sorcery timing beginning on a later turn. | Tested against the same turn, the opponent's turn, and the caster's later turn. [test file](../../engine/rules/cast_from_exile_tests.blood) |
| 310 | 1 | Using plot from hand is a special action that leaves the stack empty. | Tested. The spell is offered for a later cast. [test file](../../engine/rules/cast_from_exile_tests.blood) |
| 311 | 1 | Cleave changes which instructions and targets the spell uses. | Tested. The target and effect come from the cleaved spell. [test file](../../engine/rules/cast_from_exile_tests.blood) |
| 312 | 1 | Lifelink can offset damage that the same creature deals to its controller. | Tested with one life and simultaneous damage to both players. [test file](../../engine/rulebook/permanent_rulings_tests.blood) |
| 313 | 1 | Rebound offers the spell at the caster's next upkeep and never offers it again after it is cast. | Tested. The spell goes to the graveyard after the second cast resolves. [test file](../../engine/rules/cast_from_exile_tests.blood) |
| 314 | 1 | Declining a madness cast puts the discarded card from exile into the graveyard. | Tested with both accepting and declining the cast. [test file](../../engine/rules/cast_from_exile_tests.blood) |
| 315 | 1 | Discarding to pay a cost can trigger madness before the paid spell or ability resolves. | Tested. The madness spell resolves before the activated ability that the discard paid for. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 316 | 2 | Countering a rebound spell prevents a later cast opportunity. | Tested. The spell goes to the graveyard and no delayed ability is created. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 317 | 1 | Control exchange fails for both permanents if one becomes an illegal target. | Tested. One creature is destroyed, and the other creature's controller stays the same. [test file](../../engine/rulebook/actions_tests.blood) |
| 318 | 2 | Countering a spell that would create a delayed payment prevents the delayed ability. | Tested with an unconditional delayed ability after a counterspell. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 319 | 1 | A counterspell can fail to counter its legal target and still create its delayed payment. | Tested with an uncounterable spell. The same fixture also covers an illegal target. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 320 | 1 | A spell that divides damage as it is cast must give each chosen target a positive share. | Tested. The game refuses zero during casting. [test file](../../engine/rulebook/copies_tests.blood) |
| 321 | 1 | A spell's copy keeps the original shares of divided damage, including when one target changes. | Tested. One original target gets its old share and the new target gets the other share. [test file](../../engine/rulebook/copies_tests.blood) |
| 322 | 7 | Madness can cast a sorcery outside its usual timing. | Tested. A sorcery discarded to pay a cost during combat can be cast as the madness ability resolves. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 323 | 2 | A loss prohibition can stop losses from life, poison, or drawing from an empty library. | Tested separately for each loss. [test file](../../engine/rulebook/permanent_rulings_tests.blood) |
| 324 | 2 | A player may concede with a loss prohibition in effect. | Tested. The player leaves the game on concession. [test file](../../engine/rulebook/permanent_rulings_tests.blood) |
| 325 | 1 | Exiling a creature drops its counters and detaches its Equipment. An Aura on it goes to the graveyard. | Tested. The Equipment remains on the battlefield. [test file](../../engine/rulebook/permanent_rulings_tests.blood) |
| 326 | 1 | A token that entered tapped can have an untapped token copy. | Tested. The original remains tapped while the copy enters untapped. [test file](../../engine/rulebook/permanent_rulings_tests.blood) |
| 327 | 1 | The target of a flashback spell is chosen before any creature is sacrificed to cast it. | Tested. The creature that will be sacrificed is unavailable as a graveyard target. [test file](../../engine/rulebook/casting_rulings_tests.blood) |
| 328 | 1 | The player who creates a token owns it. | Tested. The token's creator can keep it when the player who cast the original spell leaves. [test file](../../engine/rulebook/multiplayer_tests.blood) |
| 329 | 1 | Simultaneous combat damage from several creatures causes one removal of a planeswalker's loyalty counters. | Tested. Two sources remove a combined amount and cause a single trigger. [test file](../../engine/rules/counters_tests.blood) |
