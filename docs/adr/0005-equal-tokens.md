# 0005: Store equal tokens together

**Status: accepted as a direction**, 2026-12-30. Eric left the decision to the lead.

**Decision:** nothing now. When the cards are in, a prototype in `state` as described below, and it stays only if it earns its place: ordinary games not slower (the ratchet), and boards of 10,000 equal tokens at least five times faster from question to question. Until then, single slow spots on large boards are fixed one at a time, as in the [speed notes](../audit/09-engine.md#speed). They have brought more so far: 17 s to 0.05 s for 65,000 arriving tokens, 6.5 s to 0.19 s for a crew payment with 97,985 creatures.

## Evidence

The storm's token-doubling game (200791) grew to 65,343 permanents. The first run spent 699 ms on answer 2864 at 16,393 permanents and 16.85 s on answer 2946 at 65,342. In game 50192, the board reached 1,179 permanents and the engine had to handle about 400 attackers. Some of its slowest answers were earlier, when 577 triggers were ordered and put on the stack. The 148-permanent outlier in game 6779177 came from repeatedly sorting the battlefield during subtype queries. Grouping tokens would leave that work in place.

| Storm game and answer | Permanents | Unattached tokens | Candidate groups | Largest group |
| --- | ---: | ---: | ---: | ---: |
| 6779177, 5457 | 148 | 66 | 54 | 5 |
| 6781105, 3024 | 107 | 56 | 29 | 4 |
| 50192, 3106 | 1,179 | 1,155 | 16 | 577 |
| 200791, 2864 | 16,393 | 16,317 | 14 | 8,158 |
| 200791, 2946 | 65,342 | 65,265 | 15 | 32,632 |

These are upper bounds on compression. The sample groups by card, owner, controller, tapped state, damage, +1/+1 counters and control turn. It excludes attached tokens. Side tables, combat, timestamps, incarnation and references can require more rows. The sample uses the four stock seed decks and the pinned card file.

In the measured 16-bit representation, the 32-byte object rows and 2-byte battlefield entries of the 65,265 sampled tokens alone occupy about 2.22 MB in each state, before cache rows. The 15 candidate rows would take 480 bytes for their shared object fields, plus identity ranges, individual exceptions and whatever zone indices the prototype retains. This is an estimate of storage that could be shared. The prototype still has to measure the cost of preserving and enumerating identities.

With reusable buffers, copying a 10,000-token state took about 14 µs and making a fresh twin about 28 µs in the native microbenchmark. The same operations at 65,343 tokens took about 0.30 ms and 1.60 ms. The benchmark used plain tokens with no stack or combat. Copying is measurable, with most of the multi-millisecond cost in the named games coming from rules and question construction.

The fixed-deck replay of storm game 9619884 reached 196,016 permanents. After removing shifts from full staging batches and reusing printed ability sources on large boards, the answer that doubled the board to 196,015 fell from 8.416 s to 537 ms. A later answer still took 983 ms, which gives a second benchmark for a grouped representation alongside the 65,000-object game. The decks and matched answers are described in the [speed audit](../audit/09-engine.md#speed).

On Blood 0.0.27, the same deck still reached 196,016 permanents in 1,784 answers. Validating and recording a crew payment of 97,985 creatures took 6.463 s of thread CPU time at best. An ID set for the selected creatures and one for the turn's crew history reduced the best time for that answer to 187 ms. The best longest answer in two runs was 957 ms.

## Proposed representation

Keep the distinct identity of every token. A batch of eligible tokens made together starts with one row of shared object fields and a range of stable IDs, with enough information to recover each timestamp and incarnation. Keep ordinary cards and everything that already needs its own fields in the existing individual representation. Initially group only consecutive IDs from one creation batch and expand members when they first acquire individual state. Leave coalescing, arbitrary ID sets and recycling of grouped ID ranges for a later decision.

- Keep battlefield order and rules timestamps reproducible. The logical iterator yields the same IDs in the same order as today. An operation that needs only counts or visits interchangeable rows can use a group iterator with multiplicities.
- Split out an ID when it is tapped, damaged, modified, moved, given a counter, attached, or assigned a distinct combat role. Bulk operations may keep a group if all its members undergo the same change and the resulting timing and event order are equivalent.
- Treat an externally named object, an outstanding target, a delayed reference and last known information as referring to one particular incarnation. A split preserves that reference. A zone change invalidates it as today.
- Compute a characteristic once for a group only when its effects give the same result to every member. If a filter depends on the source or target's identity, attachment, chosen value, combat, counters or timestamps, prove the group uniform or fall back to individual evaluation. Keep ordered layers and leave the derived cache out of serialization.
- Distinguish a rule asking for a count from a rule asking for each object. An effect that counts creatures can sum multiplicities. A trigger for each token entering, a choice of particular blockers, and differing legal targets may still need individual events or a question with many IDs.

Start with a representation prototype in `state`. Compare its expanded order, state, questions and event order with a flat reference on random games through split, removal, reset and save/load. Benchmark the same boards, normal play, and questions that enumerate the whole board. Expand the prototype only if it improves end-to-end answer time and memory after accounting for split and expansion costs.

## What changes

The object table, zone iteration, `commit`, safe-point copies, version and cache bookkeeping, and the save format are affected. Rules that can exploit counts include amounts, state-based checks, static filters, trigger discovery and bulk token creation. Combat, replay, seat names and views still need distinct token identities. A frontend may present a pile with a count, while the options that select individual members continue to identify them. A change to that question format needs its own review.

The largest risks are changing event multiplicity or order, changing timestamps when splitting, and hiding identity differences until an effect observes them. Some large questions still have an output proportional to the number of tokens or legal attacker/blocker pairs. Grouping helps only if a hot path can operate on ranges before producing those results.

## Wider object numbers

The original 16-bit `Obj.n` used 65,535 as a sentinel, allowing 65,535 usable slots shared by cards, tokens and stack abilities. The 32-bit representation now reserves 4,294,967,295 as the sentinel. Card numbers, seats and incarnation counters use separate types.

After pruning the repeated target searches, game 200791 progressed to answer 3123. The next doubling left 130,608 entries in the battlefield list, beyond what the ID space can represent. The engine trapped with integer overflow on a subsequent move. A migration should test the allocation boundary and reject or represent every object before a narrowed ID can alias a live one.

On the measured native build, `Obj` is 2 bytes and `Object` is 32 bytes. Widening adds 2 bytes per raw zone-list entry, or about 20 kB on each 10,000-object state. The host ID in each object row gains 2 payload bytes, and padding can add more. If the row grows by 4 bytes, the extra row storage is about 40 kB per state. With the two safe-point copies, the row and zone costs together would be about 120 kB more at 10,000 objects. References in combat, questions, events and side tables have their own alignment costs. Measure those layouts in a width prototype before committing to the change.

The widening needs a save format bump and a pass over sentinel checks, array sizes, the lifetime counters for public seat names, packed answers, replay translation and UI bindings. A direct-index table still uses space proportional to its highest allocated ID. If public IDs get sparse or range beyond practical dense storage, use a bounded slot index behind them.

Keep widening independent from grouping. A larger ID space removes a correctness limit. It does not by itself make a large answer faster.

The 32-bit prototype measured 4 bytes for `Obj` and 36 for `Object`. Object rows and zone entries alone therefore use about 120 kB more across two 10,000-object states. Best interleaved `lab play 60` runs measured 707 ns per answer with 16-bit IDs and 722 ns with 32-bit IDs, a 2.1% increase. Saves advance to format 25 and use the wider object numbers.
