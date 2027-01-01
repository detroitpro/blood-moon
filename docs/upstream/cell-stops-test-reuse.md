# Reading a `std.cell.Cell` stops a test from being reused

**Draft, not sent.** Found on 2027-01-01 with 0.0.30. It belongs to [#3015](https://github.com/anomalyco/blood/issues/3015), which is about `Vec.cap`, `text.with_capacity`, `Atomic` and `Mutex`.

A test that passed isn't run again while nothing it reaches has changed. But one call of `Cell.get` or `Cell.set` anywhere below it makes it run every time. Nothing says so.

Our engine keeps computed values in cells behind a shared view, so nearly every test reads one. With no change at all, 3,701 of 5,037 tests run again. The importer's 962 tests don't read a cell, and all of them are reused.

## Steps

```blood
namespace repro

pub fn main() {}

test "control" { let v: Vec<u8> = Vec.filled(4u64, 1u8); assert v.len() == 4 }
test "cell new" { let c = std.cell.Cell.new(7u64); let _ = c; assert true }
test "cell get" { let c = std.cell.Cell.new(7u64); assert c.get() == 7 }
test "cell set" { let c = std.cell.Cell.new(7u64); c.set(8); assert true }
```

```sh
blood test && blood test
blood test --json | jq -c '.choices[] | {name, tier, cached}'
```

The second run reuses `control` and `cell new`, and runs the other two again:

```
{"name":"repro.cell get","tier":"RunDependent","cached":false}
{"name":"repro.cell new","tier":"Pure","cached":true}
{"name":"repro.cell set","tier":"HostEffectful","cached":false}
{"name":"repro.control","tier":"Pure","cached":true}
```

## What we expected

All four are reused. A cell gives back what was last put in, it shows no address, and it can't be shared between threads.

## Where it comes from

`get`, `set` and `replace` take the cell's address and call `std.rt.cell_load_at` and `cell_store_at`. Blood takes that for something that can come out differently each time. Nineteen functions of `std` are exempt, because somebody has checked that they always give the same answer (`AUDITED_ENGINE_BOUND_STD` in `compiler/query/closed_bundle.blood`). The functions of `Cell` could be on that list.
