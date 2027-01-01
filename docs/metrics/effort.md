# How much work Blood Moon took

From the first prompt to a rules engine that plays **33,480 of the 33,517 cards a paper format allows (99.9 %)**. The other 37 stay out on purpose: 25 Conspiracies, 9 cards for ante, Chaos Orb, Falling Star and Shahrazad.

Counted on 2027-01-01, for the state [`83ebcd851`](https://github.com/detroitpro/blood-moon/commit/83ebcd851). How fast the engine is stands elsewhere: [performance.html](../performance.html).

| | |
| --- | ---: |
| Time from start to end | **3 days, 7 hours** |
| Agents | **52**, up to 15 at the same time |
| Work of all agents together | **484 hours**, or 20 days without a break |
| Commits on `main` | **3,872** (2,767 without merges) |
| Tokens | **31.3 billion** (63.5 million of them written) |
| Tests run | **about 1.25 million** |
| Test games played | **about 7.3 million** |
| Blood code today | **239,697 lines**, 209,208 of them the engine with its tests |
| Messages from a person | **54**, about 2,300 words |

![Cards that play, and agents at work, over time](effort.svg)

## When what happened

US Eastern time. Time counts from the first prompt.

| When | After | What |
| --- | ---: | --- |
| 28 Dec, 23:01 | | The first prompt: rewrite phase in Blood. Four agents study phase and Blood's packages, a fifth plans |
| 28 Dec, 23:28 | 0:27 | The main thread starts |
| 29 Dec, 01:07 | 2:06 | The first version of the engine: creatures, mana, combat |
| 29 Dec, 01:14 | 2:13 | 100 of 100 recorded games give the same result as on phase's engine |
| 29 Dec, 02:46 | 3:45 | 10,001 card faces |
| 29 Dec, 04:02 | 5:01 | Two people can play at the table in the browser, over the server |
| 29 Dec, 05:53 | 6:52 | The table in 3D |
| 29 Dec, 15:54 | 16:53 | Commander |
| 31 Dec, 00:20 | 2 days, 1:19 | 30,000 card faces |
| 1 Jan, 02:40 | 3 days, 3:39 | The last card, Swirl the Mists |
| 1 Jan, 06:28 | 3 days, 7:27 | The main thread ends, after a comparison of the cards with their text |

The first 17,000 card faces took 7 hours. The last 4,000 took a day.

| Day | Commits | Card faces at its end | Agents at work, average | Tests run by agents | Random games |
| --- | ---: | ---: | ---: | ---: | ---: |
| 28 Dec (1 hour) | 4 | 0 | 1.7 | 36 | 0 |
| 29 Dec | 657 | 24,779 | 4.7 | 167,993 | 1,727,744 |
| 30 Dec | 799 | 29,868 | 8.3 | 443,105 | 1,228,000 |
| 31 Dec | 1,233 | 34,130 | 6.7 | 354,153 | 160,111 |
| 1 Jan (6.5 hours) | 74 | 34,180 | 1.5 | 126,371 | 373,439 |

Hour by hour: [effort-by-hour.tsv](effort-by-hour.tsv).

## Who worked

| Model | Agents | Hours | Tokens read | Tokens written |
| --- | ---: | ---: | ---: | ---: |
| Claude Opus 5.6 | 35 | 254 | 18.14 billion | 40.6 million |
| Sol (GPT-6.2) | 10 | 203 | 10.68 billion | 17.4 million |
| Neon (Gemini 4) | 6 | 27 | 2.38 billion | 5.6 million |
| Astra (GPT-6.3) | 1 | 0.2 | 0.01 billion | 0.02 million |
| **Together** | **52** | **484** | **31.20 billion** | **63.5 million** |

- One agent led for the whole time: it planned, handed out the parts, joined the results and landed them. The others each had one part, such as "mana and costs" or "the official rules as tests".
- **99 % of the tokens read were read before.** An agent sends its whole conversation again with every step, and the provider keeps it ready. New to the models were 263 million tokens.
- The agents ran 85,757 commands, changed files 6,676 times with their editing tools, and wrote 578,000 words of messages.
- 284 times an agent's memory was full, and it went on from a summary.
- At least one agent was at work in 72 of the 79 hours.

## Tests and games

| | How many | What it is |
| --- | ---: | --- |
| Tests run by agents | 1,090,000 | In 3,490 runs of `blood test`, from one test to all of them |
| Tests run on GitHub | 161,259 | In the 92 CI runs that finished, of 100 |
| Random games | 3,660,000 | Decks from all cards, random answers. They find crashes, endless games and broken boards |
| Recorded games, replayed | 2,690,000 | About 20,000 different games from phase's engine, compared after every step, again and again |
| Games for measuring speed | 960,000 | Simple players with fixed decks |

- In the random and the speed games, the test players gave **more than 2 billion answers**.
- There are **5,041 tests** now. 2,533 of them check the official rules and the rulings.
- About one test run in four had a test that failed. 22 of the 92 CI runs did too. 4,922 commands ended with an error.
- The games also found mistakes in phase: [1,236 cards](../../oracle/recorder/phase-is-wrong.txt) that it plays wrongly, each with the reason.

## How big it is

| | Code | Tests | Together |
| --- | ---: | ---: | ---: |
| [`engine`](../../engine), the rules engine | 118,615 | 90,593 | 209,208 |
| [`apps`](../../apps), the table, the server and the tools | 13,363 | 3,638 | 17,001 |
| [`packages`](../../packages), 12 for other projects | 5,914 | 2,909 | 8,823 |
| [`spikes`](../../spikes) and [`examples`](../../examples) | 3,893 | 772 | 4,665 |
| **Lines of Blood** | **141,785** | **97,912** | **239,697** |

- To get there, 304,979 lines of Blood were written and 61,772 removed again.
- The two largest parts of the engine: the rules (47,624 lines of code) and the importer that turns card data into rules (44,916).
- For 4,164 cards the agents wrote a record of their own, because the card data had a mistake or a gap.
- The documents have 87,000 words.

## The person's part

Eric wrote 4 messages to plan it and 50 in the main thread, 27 of those from a phone: about 2,300 words in all. For each of them the agents wrote 250.

## How this was counted

- **The time** goes from the start of the main thread to its last message. The half-hour of planning before it is in all the other numbers.
- **Agents, hours, tokens and commands** come from our log of agent runs. We added up the tokens a second time from the agents' own transcripts: for Sol and Astra exactly the same, for Claude within 0.3 %. Neon has no transcript to compare with, and for some of its turns the log has no number, so its real count is higher.
- **Hours** are the time in which an agent had a turn open. That includes waiting for builds and tests.
- **Tests and games** are counted from the result lines that the programs printed. A run whose result nobody printed is missing. An agent often reads the same result twice, so the same line from the same agent counts once in 30 minutes. If it never counted twice, it would be 1.14 million tests and 6.2 million games.
- **Lines** include comments and empty lines. Lines written and removed are those of the commits on `main` without merges, so work that was thrown away before that is missing.
- **Not in these numbers:** the videos about Blood Moon (5 agents, 337 million tokens), and everything after the main thread's message of 1 January, 06:28.
