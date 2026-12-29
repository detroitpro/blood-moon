# Official rule examples

The examples come from the Comprehensive Rules snapshot in the Blood Moon workbench. Their numbers below record the order in that file. The tests use made-up cards and make decisions through the same game questions as players.

**Tested** links to a test file. **Partial** records what the test exercises and what is missing. **Engine gap** means a required mechanic is unavailable. **Engine error** names a rules mismatch that still needs a fix. **Format** means the example needs a variant the engine does not implement. **Illustration** means the example describes syntax or real-world procedure. **Open** marks an example that still needs investigation or a test. When one scenario exercises several examples, each example links to that scenario's file.

## Chapter 1

1. **101.2** Engine gap. Engine has additional land plays but no rule that forbids playing lands.
2. **101.4** Tested in [basics_tests.blood](../../engine/rulebook/basics_tests.blood).
3. **106.5** Tested in [mana_tests.blood](../../engine/rulebook/mana_tests.blood).
4. **106.6** Engine gap. The engine has restricted mana but no effect for doubling an existing pool.
5. **106.7** Tested in [mana_tests.blood](../../engine/rulebook/mana_tests.blood).
6. **107.1b** Tested in [basics_tests.blood](../../engine/rulebook/basics_tests.blood).
7. **107.1b** Tested in [mana_tests.blood](../../engine/rulebook/mana_tests.blood).
8. **107.1b** Tested in [mana_tests.blood](../../engine/rulebook/mana_tests.blood).
9. **107.4e** Tested in [basics_tests.blood](../../engine/rulebook/basics_tests.blood).
10. **107.4f** Tested in [basics_tests.blood](../../engine/rulebook/basics_tests.blood).
11. **110.5c** Engine gap. The engine has no flip-card status retained independently of copy effects.
12. **111.3** Tested in [basics_tests.blood](../../engine/rulebook/basics_tests.blood).
13. **111.4** Tested in [basics_tests.blood](../../engine/rulebook/basics_tests.blood).
14. **111.4** Tested in [basics_tests.blood](../../engine/rulebook/basics_tests.blood).
15. **111.4** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
16. **111.11** Engine gap. Creating tokens by name from the Oracle card catalogue is unavailable.
17. **111.12** Engine gap. Linked exile does not preserve a card association for copying the exiled card later.
18. **112.4** Engine gap. The engine does not carry a colour change from a spell to the permanent it becomes.
19. **113.2a** Illustration. Classifies a sentence as an ability. The card model stores the restriction as a keyword.
20. **113.6k** Engine gap. Haunt and triggers linked to a card in exile are unavailable.
21. **113.6m** Tested in [basics_tests.blood](../../engine/rulebook/basics_tests.blood).
22. **113.12** Engine gap. The filter model cannot select creatures with no abilities.
23. **115.1a** Tested in [basics_tests.blood](../../engine/rulebook/basics_tests.blood).
24. **115.7e** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
25. **118.11** Engine gap. Cumulative upkeep and skipping a draw as replacement for a cost are unavailable.
26. **118.12** Tested in [triggers_tests.blood](../../engine/rulebook/triggers_tests.blood).
27. **118.12** Engine gap. Entry replacement does not redirect a creature to a different controller.
28. **120.4d** Tested in [replacement_tests.blood](../../engine/rulebook/replacement_tests.blood).
29. **120.4d** Engine gap. The engine lacks a conditional floor on life from damage and prevention that turns damage into life gain.
30. **120.5** Tested in [basics_tests.blood](../../engine/rulebook/basics_tests.blood).
31. **123.6b** Engine gap. Name stickers are unavailable.
32. **123.6c** Engine gap. Name stickers are unavailable.
33. **123.6c** Engine gap. Name stickers are unavailable.
34. **123.6c** Engine gap. Name stickers are unavailable.

## Chapter 2

35. **201.2b** Tested in [objects_tests.blood](../../engine/rulebook/objects_tests.blood).
36. **201.4a** Engine gap. The engine has no card-name choice checked against Oracle types from the full card catalogue.
37. **201.5a** Engine gap. A token's ability cannot refer to a specific saved source of its creation.
38. **201.5b** Engine gap. Copying all activated abilities of another permanent and rebinding their sources is unavailable.
39. **201.5b** Engine gap. Splice is unavailable.
40. **201.5b** Engine gap. A copy effect cannot use the sacrificed-cost reference. The engine preserves only numbers for that reference.
41. **202.2a** Tested in [objects_tests.blood](../../engine/rulebook/objects_tests.blood).
42. **202.3** Tested in [objects_tests.blood](../../engine/rulebook/objects_tests.blood).
43. **202.3b** Tested in [objects_tests.blood](../../engine/rulebook/objects_tests.blood).
44. **202.3b** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
45. **202.3b** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
46. **202.3f** Tested in [objects_tests.blood](../../engine/rulebook/objects_tests.blood).
47. **202.3f** Tested in [objects_tests.blood](../../engine/rulebook/objects_tests.blood).
48. **202.3g** Tested in [objects_tests.blood](../../engine/rulebook/objects_tests.blood).
49. **205.1b** Tested in [objects_tests.blood](../../engine/rulebook/objects_tests.blood).
50. **205.1b** Tested in [objects_tests.blood](../../engine/rulebook/objects_tests.blood).
51. **205.3b** Illustration. Illustrates type-line syntax. The engine receives separate type and subtype data.
52. **205.3c** Tested in [objects_tests.blood](../../engine/rulebook/objects_tests.blood).
53. **205.3e** Tested in [objects_tests.blood](../../engine/rulebook/objects_tests.blood).
54. **205.4b** Tested in [objects_tests.blood](../../engine/rulebook/objects_tests.blood).
55. **208.2a** Engine gap. Choosing an opponent on entry and binding a characteristic-defining ability to that choice are unavailable.
56. **208.3a** Engine gap. Crew is implemented, but the engine does not expose the creature-used-to-crew trigger in this example.

## Chapter 3

57. **302.3** Illustration. Illustrates multiple creature subtypes on a type line, already covered as a data distinction in 205.3b.
58. **305.5** Illustration. Illustrates a basic land subtype on a type line, already covered as a data distinction in 205.3b.

## Chapter 4

59. **400.6** Engine gap. The engine lacks loss replacement that competes with a simultaneous zone change.

## Chapter 5

60. **500.10** Engine error. Extra upkeep effects are ignored during combat because the implementation only adds them during upkeep (CR 500.10).
61. **508.1c** Engine gap. Attack requirements are available, but the engine cannot require a second attacker when declaring a particular attacker.
62. **508.1d** Engine gap. The engine cannot limit the total number of legal attackers to one.
63. **508.2a** Tested in [combat_tests.blood](../../engine/rulebook/combat_tests.blood).
64. **509.1b** Tested in [combat_tests.blood](../../engine/rulebook/combat_tests.blood).
65. **509.1c** Tested in [combat_tests.blood](../../engine/rulebook/combat_tests.blood).
66. **509.3f** Tested in [combat_tests.blood](../../engine/rulebook/combat_tests.blood).
67. **510.1c** Tested in [combat_tests.blood](../../engine/rulebook/combat_tests.blood).

## Chapter 6

68. **601.2c** Tested in [stack_tests.blood](../../engine/rulebook/stack_tests.blood).
69. **601.2h** Tested in [mana_tests.blood](../../engine/rulebook/mana_tests.blood).
70. **601.3a** Engine gap. The engine lacks a casting restriction based on odd or even mana value.
71. **601.3b** Engine gap. Bestow is unavailable.
72. **601.3e** Engine gap. The engine lacks ongoing permission based on the top card of a library.
73. **601.3e** Engine gap. The engine lacks ongoing permission based on the top card of a library.
74. **601.4** Engine gap. Kicker does not currently change the number of selectable modes.
75. **602.1a** Tested in [mana_tests.blood](../../engine/rulebook/mana_tests.blood).
76. **603.2c** Tested in [triggers_tests.blood](../../engine/rulebook/triggers_tests.blood).
77. **603.2e** Tested in [triggers_tests.blood](../../engine/rulebook/triggers_tests.blood).
78. **603.2g** Tested in [triggers_tests.blood](../../engine/rulebook/triggers_tests.blood).
79. **603.4** Tested in [triggers_tests.blood](../../engine/rulebook/triggers_tests.blood).
80. **603.6b** Tested in [triggers_tests.blood](../../engine/rulebook/triggers_tests.blood).
81. **603.7a** Engine gap. The engine supports delayed step and death triggers. It has no delayed leave trigger for an arbitrary zone.
82. **603.7a** Engine gap. The engine has no delayed untap trigger.
83. **603.7c** Tested in [triggers_tests.blood](../../engine/rulebook/triggers_tests.blood).
84. **603.8** Engine gap. The engine has event triggers but no trigger for a state that can become temporarily true during resolution.
85. **603.10a** Tested in [triggers_tests.blood](../../engine/rulebook/triggers_tests.blood).
86. **603.11** Engine gap. A static effect cannot reveal the first draw and link that reveal to its own trigger.
87. **603.12** Engine error. A reflexive trigger loses the sacrificed creature's last-known power. Reproduced with a power-four sacrifice and zero damage (CR 603.12, 608.2h).
88. **605.2** Tested in [mana_tests.blood](../../engine/rulebook/mana_tests.blood).
89. **605.4a** Tested in [mana_tests.blood](../../engine/rulebook/mana_tests.blood).
90. **606.4** Engine gap. A static effect cannot add to the loyalty paid for an activation.
91. **607.2i** Engine gap. The engine has one kicker selection. It lacks independently linked multikicker-like costs.
92. **607.4** Tested in [mana_tests.blood](../../engine/rulebook/mana_tests.blood).
93. **607.5** Engine gap. The engine cannot copy a set of activated abilities with links scoped to that set.
94. **607.5a** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
95. **607.5a** Engine error. Mana from a copied linked ability uses any colour already remembered for the object, even one chosen by a different entry ability (CR 607.5a).
96. **608.2b** Tested in [stack_tests.blood](../../engine/rulebook/stack_tests.blood).
97. **608.2b** Tested in [stack_tests.blood](../../engine/rulebook/stack_tests.blood).
98. **608.2d** Tested in [stack_tests.blood](../../engine/rulebook/stack_tests.blood).
99. **608.2f** Partial in [multiplayer_tests.blood](../../engine/rulebook/multiplayer_tests.blood). The test verifies both changes occur at the same resolution boundary. It does not observe simultaneous control-change events.
100. **608.2f** Engine gap. The model cannot repeat a multi-step effect in a chosen order over arbitrary permanent and player targets.
101. **608.2i** Tested in [mana_tests.blood](../../engine/rulebook/mana_tests.blood).
102. **608.2j** Tested in [stack_tests.blood](../../engine/rulebook/stack_tests.blood).
103. **608.2k** Partial in [triggers_tests.blood](../../engine/rulebook/triggers_tests.blood). The delayed-object test changes a type and then destroys the object at the end step. It does not model a mid-combat type removal followed by a bounce.
104. **608.3e** Engine gap. The baseline has no effect that forbids lands from entering the battlefield.
105. **609.2** Tested in [objects_tests.blood](../../engine/rulebook/objects_tests.blood).
106. **609.3** Tested in [stack_tests.blood](../../engine/rulebook/stack_tests.blood).
107. **609.4a** Engine gap. The engine has no permission to use an opponent's graveyard as if it were your own.
108. **610.3d** Tested in [stack_tests.blood](../../engine/rulebook/stack_tests.blood).
109. **611.2b** Engine gap. The engine has host-dependent loans but cannot give a control change that depends on retaining control of the source.
110. **611.2c** Tested in [layers_tests.blood](../../engine/rulebook/layers_tests.blood).
111. **611.2c** Partial in [replacement_tests.blood](../../engine/rulebook/replacement_tests.blood). The test adds a creature after a combat prevention effect starts. A rule that distinguishes creature-source damage outside combat is unavailable.
112. **611.2e** Tested in [triggers_tests.blood](../../engine/rulebook/triggers_tests.blood).
113. **611.3b** Tested in [layers_tests.blood](../../engine/rulebook/layers_tests.blood).
114. **611.3c** Tested in [layers_tests.blood](../../engine/rulebook/layers_tests.blood).
115. **613.4d** Tested in [layers_tests.blood](../../engine/rulebook/layers_tests.blood).
116. **613.4d** Tested in [layers_tests.blood](../../engine/rulebook/layers_tests.blood).
117. **613.4d** Tested in [layers_tests.blood](../../engine/rulebook/layers_tests.blood).
118. **613.5** Tested in [layers_tests.blood](../../engine/rulebook/layers_tests.blood).
119. **613.5** Tested in [layers_tests.blood](../../engine/rulebook/layers_tests.blood).
120. **613.6** Tested in [layers_tests.blood](../../engine/rulebook/layers_tests.blood).
121. **613.6** Tested in [layers_tests.blood](../../engine/rulebook/layers_tests.blood).
122. **613.6** Engine error. The engine re-filters objects after animation and loses the base size from the same ability. Reproduced with a cross-layer static loan (CR 613.6). The effect must keep the set it affected in its first applicable layer.
123. **613.6** Tested in [layers_tests.blood](../../engine/rulebook/layers_tests.blood).
124. **613.7a** Engine gap. The engine does not track relative timestamps of several equipment abilities granted by attached sources.
125. **613.9** Tested in [layers_tests.blood](../../engine/rulebook/layers_tests.blood).
126. **613.9** Tested in [layers_tests.blood](../../engine/rulebook/layers_tests.blood).
127. **614.4** Tested in [replacement_tests.blood](../../engine/rulebook/replacement_tests.blood).
128. **614.5** Tested in [replacement_tests.blood](../../engine/rulebook/replacement_tests.blood).
129. **614.12** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
130. **614.12** Partial in [replacement_tests.blood](../../engine/rulebook/replacement_tests.blood). The test checks intrinsic tapped entry from a graveyard. Applying continuous silence to graveyard cards is unavailable.
131. **614.12** Tested in [replacement_tests.blood](../../engine/rulebook/replacement_tests.blood).
132. **614.13a** Engine gap. Entry replacement cannot exile an arbitrary chosen number of other creatures from a graveyard.
133. **614.13a** Format. Planechase provides a second devour ability in this example. The engine has no Planechase or devour.
134. **614.13b** Engine gap. Paying life by exiling cards from the library instead is unavailable.
135. **615.4** Tested in [replacement_tests.blood](../../engine/rulebook/replacement_tests.blood).
136. **615.10** Tested in [replacement_tests.blood](../../engine/rulebook/replacement_tests.blood).
137. **615.11** Tested in [replacement_tests.blood](../../engine/rulebook/replacement_tests.blood).
138. **616.1f** Engine gap. Shared move replacement supports exile but lacks a choice of shuffle into the library instead.
139. **616.1f** Engine gap. Copy-as-entry exists for the entering card. A different permanent cannot supply a continuous copy-as-entry replacement.
140. **616.1g** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
141. **616.2** Engine gap. The engine lacks both cross-event replacements used here, changing life gain into draws and draws into graveyard returns.

## Chapter 7

142. **700.1** Tested in [combat_tests.blood](../../engine/rulebook/combat_tests.blood).
143. **700.3c** Engine gap. The engine has top-card picks and arrangements. It lacks a split into two piles by another player.
144. **700.5a** Engine gap. Devotion is available but adding to each colour and colour pair is unavailable.
145. **700.7** Tested in [triggers_tests.blood](../../engine/rulebook/triggers_tests.blood).
146. **700.14** Engine gap. Expend and the crossing of a total mana-spent threshold are unavailable.
147. **701.12a** Engine gap. Control exchange is unavailable.
148. **701.20c** Engine gap. Reveal-to-pay and continuous revelation of another player's hand cannot be combined.
149. **701.23b** Engine gap. The engine lacks a name-based combined search with mandatory public matches and optional hidden matches.
150. **701.23c** Engine gap. The engine lacks the multi-zone, name-based search.
151. **701.23f** Engine gap. Search replacements that restrict the searched segment of a library are unavailable.
152. **701.24c** Tested in [actions_tests.blood](../../engine/rulebook/actions_tests.blood).
153. **701.24c** Tested in [actions_tests.blood](../../engine/rulebook/actions_tests.blood).
154. **701.24d** Tested in [actions_tests.blood](../../engine/rulebook/actions_tests.blood).
155. **701.24g** Engine gap. The engine lacks competing intrinsic graveyard replacements for top placement and shuffling.
156. **701.27c** Tested in [actions_tests.blood](../../engine/rulebook/actions_tests.blood).
157. **701.27d** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
158. **701.27d** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
159. **701.27j** Engine gap. A chain of daybound, copy as entry and a nonpermanent back face needs support for the combined replacements.
160. **701.42c** Engine gap. Meld is unavailable.
161. **701.67b** Engine gap. Waterbend is unavailable.
162. **702.1a** Engine gap. The engine cannot grant scavenge dynamically to cards in graveyards.
163. **702.1b** Engine gap. The engine does not support echo costs determined dynamically from life at resolution.
164. **702.1b** Engine gap. The tested snapshot cannot grant a split spell a flashback cost equal to the chosen half's own cost.
165. **702.1c** Engine gap. No rule dynamically gathers and redistributes each distinct landwalk and protection ability.
166. **702.14d** Engine gap. Basic landwalk exists, but snow-qualified landwalk is unavailable.
167. **702.15e** Tested in [combat_tests.blood](../../engine/rulebook/combat_tests.blood).
168. **702.19b** Engine error. The trample question ignores damage assigned to that blocker by another attacker. Reproduced with one blocker shared by two attackers (CR 702.19b). The same combat code also deals a multi-blocker's full power to each attacker without asking the defending player to divide it (CR 510.1d).
169. **702.19b** Tested in [combat_tests.blood](../../engine/rulebook/combat_tests.blood).
170. **702.19c** Engine gap. The engine does not support trample over planeswalkers.
171. **702.22h** Engine gap. Banding is unavailable.
172. **702.24a** Engine gap. Cumulative upkeep is unavailable.
173. **702.24a** Engine gap. Cumulative upkeep is unavailable.
174. **702.24b** Engine gap. Cumulative upkeep is unavailable.
175. **702.26b** Engine gap. Phasing is unavailable.
176. **702.26b** Engine gap. Phasing is unavailable.
177. **702.44c** Tested in [actions_tests.blood](../../engine/rulebook/actions_tests.blood).
178. **702.47a** Engine gap. Splice is unavailable.
179. **702.47c** Engine gap. Splice is unavailable.
180. **702.51b** Tested in [mana_tests.blood](../../engine/rulebook/mana_tests.blood).
181. **702.65b** Engine gap. Aura swap is unavailable.
182. **702.65b** Engine gap. Aura swap is unavailable.
183. **702.103d** Engine gap. Bestow is unavailable.
184. **702.103d** Engine gap. Bestow and ongoing top-of-library cast permissions are unavailable.
185. **702.164b** Engine gap. The engine stores printed toxic but cannot grant another instance.
186. **702.177b** Engine gap. The engine can record one-time activation. It lacks the exhaust permission to bypass that history conditionally.
187. **702.184c** Engine gap. Station is unavailable.
188. **704.4** Tested in [actions_tests.blood](../../engine/rulebook/actions_tests.blood).
189. **704.7** Engine gap. The engine has no replacement for simultaneous losses due to life and an empty library.
190. **704.8** Tested in [actions_tests.blood](../../engine/rulebook/actions_tests.blood).
191. **707.2** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
192. **707.2** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
193. **707.3** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
194. **707.3** Engine gap. Flip status and flip cards are unavailable.
195. **707.3** Engine error. Turning a face-down copy face up looks at the underlying card's ability and costs instead of the copied characteristics (CR 707.3).
196. **707.3** Engine error. The same underlying-card lookup can offer a turn-face-up action after the face-down object copied a creature with no morph (CR 707.3).
197. **707.4** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
198. **707.5** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
199. **707.5** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
200. **707.6** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
201. **707.8a** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
202. **707.8a** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
203. **707.9a** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
204. **707.9b** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
205. **707.9d** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
206. **707.9d** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
207. **707.9e** Engine error. The entry code applies at most one copy replacement. Reproduced when a creature copying a plain double never gets the second optional choice (CR 707.9e).
208. **707.9f** Engine gap. A copy-as-entry effect can add counters conditionally by type but cannot conditionally grant changeling by the copied characteristics.
209. **707.10** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
210. **707.10** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
211. **707.10** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
212. **707.10e** Engine gap. Spell copying cannot force a separate choice from the set of tokens just created.
213. **707.11** Tested in [copies_tests.blood](../../engine/rulebook/copies_tests.blood).
214. **709.4b** Tested in [actions_tests.blood](../../engine/rulebook/actions_tests.blood).
215. **709.4b** Engine gap. The engine's cost representation counts generic mana but does not keep separate generic mana symbols.
216. **710.2** Engine gap. Flip cards are unavailable.
217. **713.8** Engine gap. Meld is unavailable.
218. **713.8b** Engine gap. Meld is unavailable.
219. **713.8c** Engine gap. Meld is unavailable.
220. **713.8c** Engine gap. Meld is unavailable.
221. **713.8c** Engine gap. Meld is unavailable.
222. **713.8d** Engine gap. Meld is unavailable.
223. **723.3c** Engine gap. Preparation is unavailable.
224. **724.4** Engine gap. Controlling another player is unavailable.
225. **724.5** Engine gap. Controlling another player is unavailable.
226. **724.5** Engine gap. Controlling another player is unavailable.
227. **724.5a** Engine gap. Controlling another player is unavailable.
228. **724.5b** Illustration. Defines real-world decisions outside the engine's game actions.
229. **728.2** Engine gap. Restarting a game with cards brought in from elsewhere is unavailable.
230. **730.5** Engine gap. Subgames are unavailable.
231. **733.2a** Engine gap. Negotiated shortcuts and repetition counts are unavailable.
232. **733.2b** Engine gap. Negotiated shortcuts for passing priority are unavailable.
233. **733.3** Engine gap. The engine does not detect and break fragmented loops.
234. **733.5** Engine gap. The engine does not detect mandatory loops or give the corresponding shortcut ruling.

## Chapter 8

235. **800.4a** Tested in [multiplayer_tests.blood](../../engine/rulebook/multiplayer_tests.blood).
236. **800.4a** Tested in [multiplayer_tests.blood](../../engine/rulebook/multiplayer_tests.blood).
237. **800.4a** Engine error. A permanent that entered under the departing player's control returns to its owner. The rule requires exile when no continuing control effect accounts for that controller. Reproduced in a three-seat game (CR 800.4a).
238. **800.4a** Tested in [multiplayer_tests.blood](../../engine/rulebook/multiplayer_tests.blood).
239. **800.4d** Tested in [multiplayer_tests.blood](../../engine/rulebook/multiplayer_tests.blood).
240. **801.2a** Format. Limited range of influence.
241. **801.2a** Format. Limited range of influence.
242. **801.2c** Format. Limited range of influence and seating.
243. **801.5a** Format. Targeting within a limited range of influence.
244. **801.5b** Format. Spell copies and targeting within a limited range of influence.
245. **801.5c** Format. Emperor and limited range of influence.
246. **801.7** Format. Aura attachment within a limited range of influence.
247. **801.7a** Format. Control and triggers within a limited range of influence.
248. **801.10** Format. Area effects within a limited range of influence.
249. **801.11** Format. Static effects within a limited range of influence.
250. **801.11** Format. Static effects within a limited range of influence.
251. **801.13a** Format. Damage redirection within a limited range of influence.
252. **801.13b** Format. Prevention within a limited range of influence.
253. **801.13b** Format. Prevention within a limited range of influence.
254. **801.13b** Format. Combat prevention within a limited range of influence.
255. **802.2a** Format. Attack multiple players with different defending land types.
256. **807.4a** Format. Grand Melee turn markers.
257. **807.4j** Format. Grand Melee departures and extra turns.
258. **809.3c** Format. Emperor attack range.
259. **809.6a** Format. Emperor seating order.
260. **810.8a** Format. Two-Headed Giant shared life and loss restrictions.
261. **810.8a** Format. Two-Headed Giant team loss.
262. **810.8a** Format. Two-Headed Giant team win and loss restrictions.
263. **810.9** Format. Two-Headed Giant shared life and damage.
264. **810.9a** Format. Two-Headed Giant shared life and life doubling.
265. **810.9a** Format. Two-Headed Giant shared life and intervening conditions.
266. **810.9a** Format. Two-Headed Giant shared life and life payments.
267. **810.9c** Format. Two-Headed Giant shared life and setting a life total.
268. **810.9d** Format. Two-Headed Giant shared life and relative life totals.
269. **811.3** Format. Alternating Teams seating.

## Chapter 9

270. **902.4** Format. Vanguard starting life modifier.
271. **902.5a** Format. Vanguard starting hand modifier and mulligans.
272. **902.5b** Format. Vanguard maximum hand size modifier.
273. **903.3** Format. Commander designation independent of a face change or copy effect.
274. **903.4** Format. Commander colour identity includes rules-text symbols.
275. **903.4d** Format. Commander colour identity includes both faces.
276. **903.5c** Format. Commander deck construction with hybrid colour identity.
277. **903.5d** Format. Commander basic land restrictions.
278. **903.5e** Format. Commander deck construction exceptions from commanders.

## Card rulings

Counted exact wording of Wizards rulings once per Oracle card in the workbench file. The first two groups, about paying kicker once and recognizing a kicked spell, each appeared on 243 cards. The same tests cover both. Two groups about entering without paying kicker and copying an already kicked permanent each appeared on 235 cards. A group that says flashback exiles a spell even if it is countered appeared on 220 cards, and a normal timing reminder for flashback appeared on 198. These cases share [rulings tests](../../engine/rulebook/rulings_tests.blood).

The cost calculation reminder appeared on 240 cards, with a second wording on 200. The test pays a kicker after a cost reduction and checks the spell's mana value on the stack. [Rulings tests](../../engine/rulebook/rulings_tests.blood)

A group on copying a kicked spell on the stack appeared on 236 cards. The upstream copy suite exercises kicker and X on the original and on the copy. [Engine copy tests](../../engine/rules/copies_tests.blood)
