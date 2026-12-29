# Draft issue: `@derive(Eq)` on an enum with `Vec<Self>` fields makes `blood check` slow

Not filed. Eric reads it with its proof first. Measured again on 2026-12-29 with the same result.

**Version:** 0.0.26. Same on 0.0.21, 0.0.22 and 0.0.23, so it is not a recent regression.
**Platform:** Linux x86_64, i5-11600K, Clang 21.

**Reproduction**

```sh
gen() { # directory, variants, type of the recursive field
  mkdir -p "$1"; echo 'Package { name: "repro" }' > "$1/package.blood"
  { echo 'namespace repro'; echo '@derive(Eq)'; echo 'pub enum E {'
    for i in $(seq 0 $(($2 - 1))); do case $((i % 4)) in
      0) echo "    V$i" ;;
      1) echo "    V$i { n: u64 }" ;;
      2) echo "    V$i { s: str, n: u64 }" ;;
      3) echo "    V$i { kids: $3 }" ;;
    esac; done; echo '}'
    [ "$3" = Kids ] && printf '@derive(Eq)\npub struct Kids { xs: Vec<E> }\n'; } > "$1/main.blood"
}
gen slow 300 'Vec<E>'; gen box 300 'Option<Box<E>>'; gen wrapped 300 Kids
for d in slow box wrapped; do (cd $d; echo $d; time BLOOD_CACHE_DIR=$(mktemp -d) blood check); done
```

**Measured**, empty cache, best of two runs (one run for the starred cells):

| Variants | `Vec<E>` | `Option<Box<E>>` | `Vec<str>`, not recursive | `Kids` wrapper |
| ---: | ---: | ---: | ---: | ---: |
| 50 | 0.13 s | | | |
| 100 | 0.43 s | 0.07 s | 0.08 s | |
| 200 | 2.7 s | 0.08 s | 0.09 s | |
| 300 | **10.1 s** | 0.10 s | 0.10 s | 0.15 s* |
| 600 | over 55 s*, stopped | | | 3.2 s* |

Without any derive, 200 variants take 0.04 s. `Hash` (2.7 s) and `Show` (3.5 s) at 300 variants are slow in the same way, less so. `--self-profile` puts 98.5% of the time in the `check` stage.

**Expected:** about the same time as the wrapper, which holds the same data.

**Related:** [#3115](https://github.com/anomalyco/blood/issues/3115) (closed) changed how derives walk `Vec<Self>`. We did not check whether that code is the cause.
