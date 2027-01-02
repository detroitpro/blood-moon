# load

Measures the [game server](../server): how many answers it takes in a second, how long a player waits for one, and what it costs in processor time and memory. It ends with 1 when a good answer was refused, a player was lost, or the server wrote an error.

## Use it

From the root of the repository:

```sh
blood run work.main -- load                      # builds what it needs, then 400 games at full speed
dist/bin/load 1000 pause=500                     # 2,000 players who think for half a second
dist/bin/load 400 drops=40                       # 40 connections are broken in every second
```

GitHub runs the first and the last of these every night ([`speed.yml`](../../.github/workflows/speed.yml)).

It starts a server with an empty database in `.chores/load`, makes two accounts and a room for each game with the server's own API, and then [`robots`](../robots) sits down at every seat. The same `seed` gives the same decks. The order of the cards is the server's luck, so two runs are alike and not the same.

## Read it

- **The server and the robots share the computer.** Close other programs, and compare only runs of the same computer.
- **The round trip at full speed is a queue.** Everybody answers at once, so it says how long the queue is. With `pause=500` it says what a player would feel.
- Counts that are the same in every run, and so can have a limit, come from `lab serve-work`. It does a worker's part of each answer without the network, and [`ratchet.txt`](../../ratchet.txt) keeps the best values.

## Limits

Linux only: it reads `/proc`. One computer for everything. Two players in each game.

## Licence

The repository's: see [LICENSE](../../LICENSE).
