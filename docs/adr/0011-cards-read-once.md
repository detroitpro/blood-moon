# 0011: A card is read once

**Status: accepted**, 2027-01-01. 20,000 random games with two players take 10.0 seconds instead of 21.7, with eight processes at once. A single run of random games starts in 0.02 seconds instead of 3.

## What we measured

40 random games with two players, counted in instructions:

| Part | Share |
| --- | ---: |
| The game itself | 65 % |
| The importer, which turns a card's record into rules | 22 % |
| Parsing that record | 9 % |
| The rest | 4 % |

A game needs about 60 different cards, and each of them is read from its record again for every game. The result is always the same, apart from where it ends up in the book of that game.

## Decision

1. **A card is compiled once into a part**: the numbers it adds to each list of the book, and the places among them that point to something in the book. A program linker does the same with machine code.
2. **A game links the parts of its cards.** Every number is copied, and a number that is a place gets the start of this card added. Nothing is parsed and nothing is decided.
3. **Nobody writes down which numbers are places.** Each card is compiled twice, into two books whose lists already have entries. The second has more of them, a different number in each list. A number that differs is a place, and the difference says in which list. So a new kind of effect needs no line here, and no place can be forgotten. A new list in the book is found by the derive, and one that can't be linked doesn't compile.
4. **A card that shares something with others is read as before.** Those are about 400 playable cards: dungeons, Attractions, sticker sheets, cipher, limits on what mana can be spent on, and a few more. Every list that is searched for what is in it while a card is read belongs to them. A game with a card that changes words reads all its cards as before too, because each needs all its texts.
5. **The random games keep all compiled cards in a file** (`apps/lab/pool_file.blood`). Its name is a number made of everything it depends on: the program, the card data and our own records. The first run writes it, in about 6 seconds, and every other one opens it. Linking alone brought only 8 %, because every run still read 150 MB of JSON and compiled each card the first time it met it.
6. **The rules don't change.** The book of a game has the same lists as today, close together in memory. That is why there isn't one large book for all games: its cards would be spread over many megabytes, and every flag like "some card here changes land types" would be on all the time.

## How we know that it is right

- For every card: linking it into a book that already has other cards gives the same book as importing it there, number for number (`lab link CARDS.json`, a few seconds). `work.main -- count` does that before every landing. Both books begin with real cards, as in a game.
- 20,000 random games with two players went the same way with both, answer for answer (`lab storm ... digest`), and the 2,000 games that are compared before every landing.
- **Why both are needed:** the first comparison of all cards found no difference, and was wrong. The names of the land types are only written into a list that is still empty. In the books that cards are compiled in every list had entries without meaning, so the names were missing, and both of the books that were compared had such entries too. One game in 2,000 showed it: Shimmer's Forests didn't phase out. Since then such lists get no filler, and the comparison begins like a game.

## What was asked of it

- Random games take at least 20 % less time on the clock: 54 %. Ordinary games don't read cards and take as long as before.
- The importer doesn't know about it, and a new field in a card needs no work here.

## What this is not yet

The server and the page still read a card's record for each game. That takes about 2 milliseconds and nobody notices. Our own card data ([ADR 0009](0009-what-we-check-against.md)) can use the same form when it comes. It has to be made again by each version of the program, so it is a store beside the card data and never the card data itself.
