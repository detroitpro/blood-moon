# `blood check FOLDER` keeps nothing, so it repeats its work

**Draft, not sent.** Found on 2027-01-01 with 0.0.27, the same on 0.0.30.

After an edit, `blood check` of everything writes its results into the store, and the next check has nothing to do. `blood check FOLDER` writes nothing. So each one repeats all work since the last check of everything, and nothing says so. `blood lint FOLDER` does the same. `blood load .` writes the store too.

In our repository a merge changed 220 files of one package. `blood check engine/import` then took 55 and 92 seconds, twice in a row. After one `blood load .` it took 0.1 seconds.

## Steps

A workspace with two packages, `cards` and `rules`, one function each. `rules` uses `cards`.

```sh
export BLOOD_QUERY_PROFILE=1
blood check                       # everything
sed -i 's/% 7/% 6/' rules/rules.blood
blood check rules                 # edits=1 written=0
blood check rules                 # edits=1 written=0
blood check rules                 # edits=1 written=0
blood check                       # edits=1, and written is more than 0
blood check rules                 # edits=0
```

## What we expected

That a check of a folder keeps what it worked out, or that it says: "checked without the store; run `blood load .` to keep the results".

## What we do until then

We always check everything. With a full store that takes 1.5 to 5 seconds for 141,000 lines.
