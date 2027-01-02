# How fast Blood Moon is

Measured on 2027-01-01 and 2027-01-02, with the engine of [`83ebcd851`](https://github.com/detroitpro/blood-moon/commit/83ebcd851), and the million games and everything about large crowds with [`c169739b3`](https://github.com/detroitpro/blood-moon/commit/c169739b3), on one desktop computer (Intel i5-11600K, 6 cores, 61 GB). How the speed changed over time stands elsewhere: [performance.html](../performance.html).

A **decision** is one answer of a player: play this, block with that, pass. A **random game** is two players with decks drawn from 31,247 cards, who pick among the legal plays at random.

| | |
| --- | ---: |
| One whole random game | **2.3 ms** |
| 20,000 random games, 13.3 million decisions | **10 s** |
| A usual decision (the median) | **1.6 µs** |
| 9,999 of 10,000 decisions take less than | **0.2 ms** |
| Different card faces cast in those games | **30,021** |
| A Commander game: four players, real decks | **22 ms** |
| A copy of a whole game | **79 ns** |
| 1,000 games at once on the server, 2,000 players | **0.4 cores** |
| A million random games, 663 million decisions | **7.5 minutes** |
| Crashes in them | **0** |
| Decisions in them that took more than 2 s | **4**, on boards of more than a million permanents |
| The slowest decision in them | **3.7 s**, with 3.9 million permanents |

## The numbers in the film

They were measured while other programs kept the computer busy. So the film's build and today's ran again in turns, on the same quiet computer, five times each (the games twice).

| | In the film | The film's build, quiet | Today |
| --- | ---: | ---: | ---: |
| 400 attackers, each with a trigger | 14 ms | 7.1 to 7.7 ms | **7.1 to 7.3 ms** |
| 1,000 attackers, 1,000 blockers, a million possible blocks | 26 ms | 12 to 13 ms | **11 to 12 ms** |
| Squirrels doubled for the 13th time, to 8,192 | 4.8 ms | 2.0 to 2.2 ms | **2.2 to 2.4 ms** |
| 5,747 abilities on the stack, one by one | 0.7 s | 0.35 to 0.37 s | **0.21 s** |
| One whole random game | 4.2 ms | 2.1 ms | **2.3 ms** |
| 20,000 random games | 49 s | 24 s | **10 s** |
| Decisions in them | 12.7 million | 12.7 million | **13.3 million** |

- **The last two rows of today are other games.** They come from today's pool of cards, which each process reads once. Played the way of the film, with 4 processes, today's engine takes 27 s for 20,000 games.
- **Most of the gain is the quiet computer.** Faster engine: the stack (1.7 times). Faster program: cards that are read once, and 8 processes instead of 4 (2.4 times).
- **One decision costs what it did then** (3.3 and 3.4 µs), while the engine plays 9,400 more card faces: 24,779 then, 34,180 today.
- **With the engine of `c169739b3`** one random game is 5 % faster: 2.11 ms against 2.23, the fastest of three runs each in turns. The 8,192 squirrels take 2.6 to 2.8 ms, and 2.3 to 2.8 with the film's build in the same minute. The other rows stay as they are. Measured on 2027-01-02.
- "Every card" is 33,480 of 33,517, or 99.9 %. The rest stays out [on purpose](effort.md).

## What the film doesn't say

### Hardly a decision that anybody could notice

An average hides the bad moments, and [a million games](#a-million-games) have worse ones than these. This is every decision of a batch, sorted by time. A picture on a 60 Hz screen stays for 16.7 ms.

| | Decisions | Half take less than | 99 % | 99.99 % | Longer than 1 ms |
| --- | ---: | ---: | ---: | ---: | ---: |
| 2 players, 20,000 games | 13,341,886 | 1.6 µs | 23 µs | 0.20 ms | 33 |
| 4 players, 4,000 games | 10,334,746 | 1.7 µs | 38 µs | 0.27 ms | 23 |
| 6 players, 1,600 games | 8,271,738 | 2.0 µs | 57 µs | 0.51 ms | 297 |

### Every card at work, not only loaded

20,001 random games cast **30,021 different card faces**. No answer was refused. In 19,129 games a save was made, loaded and saved again, and every one came back the same.

### Real Commander

200 games with four players and the lists of 8 popular commanders, with the strict checker on: 718,253 decisions, 6.2 µs each, **22 ms for a whole game** and **1.5 ms for the slowest decision of all**. The checker looked at the board 72,111 times and found nothing wrong. 9 games were cut off at the limit of answers.

### How much one computer plays

| | Games a second | Decisions a second |
| --- | ---: | ---: |
| Random decks, 8 processes | 2,000 | 1.3 million |
| Random decks, 12 processes | 2,350 | 1.6 million |
| Simple decks, 12 processes | 33,000 | 8.8 million |
| Random decks, one core | 370 | 0.25 million |

At 20 minutes a game, 20,000 games are 278 days at a table.

### Ready for a computer player

| | |
| --- | ---: |
| Copy a whole game, to try something out | 79 ns, or 12.6 million a second on one core |
| List every legal play | 0.11 µs |
| What one player may see | 0.80 µs |
| Save a game | 3.3 µs |

### Twice the board, twice the time, up to 16,384

| Squirrels after it | 1,024 | 2,048 | 4,096 | 8,192 | 16,384 | 32,768 | 262,144 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| ms | 0.30 | 0.58 | 1.1 | 2.2 | 4.7 | 14 | 141 |

30,000 creatures attack, and the whole combat takes 4.4 to 4.8 ms. With the film's build it took 24 to 28 ms.

### One small server

One server process with 4 workers, and robots as players with decks from all cards. The server and the robots ran on the same computer.

| | Answers a second | Round trip, half | 99 % | CPU of the server | Peak memory |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1,000 games, half a second to think | 3,400 | 1.9 ms | 23 ms | 0.4 cores | 1.0 GB |
| 400 games, no time to think | 19,000 | 19 ms | 34 ms | 1.9 cores | 540 MB |
| 400 games, 40 connections broken a second | 15,000 | 20 ms | 56 to 110 ms | 1.5 cores | 540 MB |

361 connections broke, and no answer was lost. The first run took 40 seconds and the others 10, so most games were still going on at the end. In the first 10 seconds of 1,000 games, when 2,000 players sit down at once, 1 % of the answers wait for more than 0.4 seconds.

**The engine is the small part of that.** What a worker does for one answer takes 212,400 instructions, and the engine has 13 % of them. Most of the rest writes the save (4.7 kB) and what both players may see (2.5 kB), new after every answer.

### In the browser

The whole rules engine with the table is one file of 10.1 MB, **3.6 MB compressed**. The records of the cards come on their own, in 256 files.

## A million games

**1,000,000 random games, 663 million decisions: no crash, no game that stood still, and no answer refused.** 956,056 saves came back the same. 998,774 games ended and 1,222 reached the limit of decisions. The lab stopped the other 4 itself, because one decision took more than 2 seconds. Counted with the engine of [`c169739b3`](https://github.com/detroitpro/blood-moon/commit/c169739b3), in **seven and a half minutes** with 11 processes.

What the tries before found, on the same day. All of it is fixed, and each has a test:

| | How often | Cause |
| --- | ---: | --- |
| The program crashed | 1 | Karn Liberated restarts the game, and the new game had forgotten that its cards give abilities. Game 1784909 |
| A game never went on | 1 | A Saga had told its last chapter, and another card forbids to sacrifice it. The engine tried again for ever. Game 1206660 |
| The server refused a good answer | 165, in four runs of 400 games | An ability that no card made, such as more speed or a room of a dungeon, went on the stack. The server looked up a card for it. Since the fix: none in 279,008 answers |
| The program crashed on a board that used to be too slow to reach | 1 | More than 65,535 sources of mana, and 16 bits counted them. Game 1647852 |

### Crowds

Nine of these games had decisions of more than 2 seconds. Two of them just have 2 million permanents and more. In the others, every permanent of a crowd looked at all the others, so four times the board took 16 times as long. Now it takes about 4 times as long:

| With 12,000 permanents | Before | Now |
| --- | ---: | ---: |
| Tokens enter while a rule changes how they enter | 801 ms | **5.1 ms** |
| Attackers that have to be paid for | 2,279 ms | **3.1 ms** |
| Creatures that can help to pay for a spell | 74 ms | **0.7 ms** |
| Tokens enter while something was given a trigger | 2,969 ms | **8.3 ms** |
| Permanents that count how many have their name | more than 25 s, with only 3,000 | **6.0 ms** |
| Tokens that can be sacrificed for mana, when something forbids to sacrifice some | not measured | **3.8 ms** |
| Creatures that make mana and have an ability that costs some | not measured | **11 ms** |

`lab growth` plays them at two sizes and fails when four times the board takes more than 7 times as long. It is part of CI. `ratchet.txt` also has a limit for the instructions that they need.

The worst game, 1647852 with 202,196 permanents, had one decision of 410 seconds, and behind it one of 578. Now the slowest decision of that game takes **0.55 seconds**.

| The same million games | Before | Now |
| --- | ---: | ---: |
| The slowest decision | 487 s | **3.7 s** |
| Decisions of more than 2 s | 8 | **4** |

The slowest decision before is the one of 410 seconds, on a busier computer. Ordinary games gained too: 60 simple ones ask for memory 44,196 times, and did 47,254 times before.

### The rules stayed the same

The engine before and the one after played the same games. For the random ones a fingerprint of the game was compared after every step, and for the recorded ones the results:

| | Decisions | Games that differ |
| --- | ---: | ---: |
| 1,000,000 games, two players | 662,666,715 | 7. One of the two engines stopped each of them because a decision took too long |
| 12,000 games, four players | 30,676,378 | **0** |
| 705 recorded games | not counted | **0** |

The strict checker then looked at the board 1,022,230 times in 15,000 other games, and found nothing wrong.

This comparison found a mistake that all 5,143 tests had let through: in 2 of 24,000 games a player could cast a spell that a card forbade. It was fixed before the change came to `main`, and has a test now.

## Slower than before

- **Boards of 32,768 squirrels and more.** 262,144 take 126 to 149 ms, and took 85 to 117 with the film's build. 32,768 take 11 ms, and took 9.5 to 10, five times each in turns on 2027-01-02. Since then `lab growth` also watches tokens that double to 262,144.
- **Perhaps the server at full speed:** 19,000 answers a second. [Its README](../../apps/server/README.md) says 26,000, measured on an older engine with other decks, so the two can't be compared directly.
- **Thousands of creatures that each look for a target** still look at the whole board one by one: 1.5 s with 8,000 permanents in one game of four players, on a busy computer. What a creature can aim at can depend on that creature.
- **Creatures whose size depends on a count** are looked at one by one too: 54 ms with 1,245 permanents, in game 903633 of four players. `lab storm ... times` found it on 2027-01-02.
- **Four games have no known end.** They are the four with decisions of more than 2 seconds. Without that limit their boards kept growing, and together they had taken 23 GB of memory when they were stopped.

## How it was counted

- **Quiet:** a run began when other programs used less than one core, and was repeated when they used more in the meantime. The table of the film and the games come from runs with 0.3 to 1.0 cores of other work.
- **One game** is the time of its decisions, without reading cards and shuffling. **20,000 games** is the clock on the wall, with everything.
- Boards: `lab stress`. Random games: `lab storm CARDS.json FROM TO known` with the numbers 900,000 to 919,999. The film's games: the same without `known`, numbers 0 to 19,999. Commander: `lab commander-storm`. Simple decks: `lab play`. Copies, saves and views: `blood bench`. All with `--release --lto thin`.
- The times of single decisions: `lab storm CARDS.json 900000 920000 known times`, and the same to 904,000 with `4` and to 901,600 with `6` behind it. All three at once, on 2027-01-02. The few slowest ones of a run can be pauses by the system.
- Large crowds: `lab growth`. The same games on two engines: `lab storm ... known digest` with both builds, numbers 1,000,000 to 1,999,999, and 7,100,000 to 7,111,999 with four players. The strict checker: `lab storm ... known check`, numbers 7,000,000 to 7,014,999.
- The server: `blood run work.main -- load`, then `dist/bin/load 1000 pause=500 seconds=40` and `dist/bin/load 400 drops=40`, on 2027-01-02. See [`apps/load`](../../apps/load). What a worker does for one answer: `lab serve-work`.
- A random game is cut off after 6,000 decisions: 33 of 20,000 with two players, 70 of 4,000 with four, 469 of 1,600 with six.

## What is missing

- **A comparison with another engine,** on purpose. Whoever wants one can play the same games: the commands and the numbers of the games are above.
- **Other computers.** All of this is one desktop.
- **Time in the browser.** Only the size was measured.
- **Players who think.** Random players make long games and strange boards. Good ones would play shorter games.
