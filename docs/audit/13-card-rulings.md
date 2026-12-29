# Official card rulings

This audit uses Wizards rulings in the Blood Moon workbench. It starts with the 110 most repeated exact wordings and adds the next 42 most frequent wordings after punctuation and case are normalized. Related wordings are grouped by the game rule they describe. The counts are distinct Oracle cards within each group. Groups can overlap when a ruling covers several rules. The descriptions below are paraphrases.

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
| 95 | 58 | A token copying a permanent does not carry over the value chosen for X. | Partial. A token test checks that the original spell's kicker choice is omitted. The separate X case is untested. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 96 | 57 | The color identity of a double-faced Commander card uses both faces. | Tested. A back-face color indicator contributes to the front card’s identity. [Commander examples](../../engine/rulebook/commander_tests.blood) |
| 97 | 55 | Foretelling is a special action during the player's own turn. | Engine gap. Foretell is unavailable. |
| 98 | 55 | Devoid cards have a frame that can show color despite their game characteristics. | Illustration. Frame appearance is outside the engine. |
| 99 | 55 | Cycling is an activated ability and does not cast the card. | Tested. Cycling puts its ability on the stack and discards the card. [basic rules tests](../../engine/rulebook/basics_tests.blood) |
| 100 | 55 | Devotion counts colored, hybrid, and Phyrexian symbols in mana costs. | Tested. Each special symbol counts once when one or both of its colors match (CR 700.5). [mana tests](../../engine/rulebook/mana_tests.blood) |
| 101 | 54 | A manifested double-faced card enters face down and can be turned to its front creature face. | Partial. The tests cover manifest and turning a face-down card face up. The double-faced case needs a separate regression. [mechanics tests](../../engine/rules/mechanics_tests.blood) |
| 102 | 53 | Amass specifies the creature type of the Army. | Partial. The engine chooses an Army and can create a token with the supplied subtypes. Spelling out every subtype variant has no separate regression. |
| 103 | 53 | Domain counts the distinct basic land types among lands you control. | Tested. Repeated lands and other land subtypes contribute no extra types. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 104 | 53 | Choosing the same Ring-bearer again can cause a trigger. | Engine gap. The Ring can choose the same bearer again, but the engine only reports the temptation event. |
| 105 | 52 | Disguise checks the abilities the permanent would have if turned face up, including ability removal. | Open. A dedicated case is needed for the hypothetical face-up effects (CR 702.168d). |
| 106 | 52 | A double-faced card put onto the battlefield ordinarily enters front-face up and needs a legal front face. | Open. The transformed entry test covers the reverse case. [copy and transform tests](../../engine/rulebook/copies_tests.blood) |
| 107 | 52 | A Saga is sacrificed once the last chapter has left the stack and enough lore remains. | Tested. A final chapter with no legal target still leads to the Saga's sacrifice. [mechanics tests](../../engine/rules/mechanics_tests.blood) |
| 108 | 52 | A modal permanent uses the mana value of its face up, while a modal card in hand uses its front face. | Tested. The land face has mana value zero after it is played. [ruling tests](../../engine/rulebook/rulings_tests.blood) |
| 109 | 52 | The face markers on a double-faced card describe its printing. | Illustration. Frame appearance is outside the engine. |
