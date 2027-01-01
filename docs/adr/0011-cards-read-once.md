# 0011: A card is read once

**Status: on trial**, 2027-01-01. It stays only when the measurements below come out as hoped.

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
4. **A card that shares something with others is read as before.** Those are about 250 playable cards: dungeons, Attractions, sticker sheets, cipher, taxes on mana abilities and a few more. A game with a card that changes words reads all its cards as before too, because each needs all its texts.
5. **The rules don't change.** The book of a game has the same lists as today, close together in memory. That is why there isn't one large book for all games: its cards would be spread over many megabytes, and every flag like "some card here changes land types" would be on all the time.

## How we know that it is right

- For every card: linking it into a book that already has other cards gives the same book as importing it there, number for number (`lab link CARDS.json`, 6 seconds). It compares 34,997 cards, and none differs.
- 20,000 random games go the same way with both, answer for answer (`lab storm ... digest`).

## When it stays

- Random games take at least 20 % less time on the clock, and ordinary games take no longer.
- The importer doesn't know about it, and a new field in a card needs no work here.
