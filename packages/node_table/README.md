# node_table

Trees kept in one flat block of numbers. Use it when a program loads many nested values once and then only reads them, such as rules, syntax trees or configuration.

A node holds the places of its children, not the children. So every type is small and `Copy`, reading one allocates nothing, and the types aren't recursive.

## Install

```sh
blood toolchain use 0.0.27
blood pkg add github:detroitpro/blood-moon@v0.1.1 --path packages/node_table
```

## Example

```blood
@derive(Copy, Eq, node_table.Node)
pub enum Amount { Fixed { value: i32 }, Twice { of: node_table.Id<Amount> } }
```

```blood
let b = node_table.Builder.new()
let doc = std.json.Doc.parse("{\"type\":\"Twice\",\"of\":{\"type\":\"Fixed\",\"value\":5}}")?
let a: Amount = node_table.Node.load(node_table.Json.of(doc.root()), mut b)?
let t = b.table()
let .Twice(of) = a else { return }
assert t.get(of) == .Fixed(5)

// The whole table is a file, and a file is a table again without copying.
let place = b.add(a)
let file = b.save()
assert node_table.Table.open(file)?.get(place) == a
```

## JSON

It reads and writes the shapes Rust's serde makes:

| Shape | Write |
| --- | --- |
| `{"type": "Draw", "count": 2}` | an enum |
| `"Flying"` or `{"Ward": 2}` | an enum with `@node_table.Node(keyed: true)` |
| `[a, b]` | `Pair<A, B>` or `(A, B)` |
| `[a, b, c]` | `List<T>`, or `Vec<T>` when the node holds the values itself |
| An enum too big for one type | several enums, held by one with `@node_table.Node(group: true)` |
| Never JSON, only numbers | `@node_table.Node(numbers: true)`. Such a type gives the compiler a third less to do |

A field the types don't know is an error with its name, unless it is null, false or an empty list. Nothing is dropped silently.

## Files

Map a file with `std.sys.Fs.mmap_ro_os` and give the bytes to `Table.open`. It opens at once, and several processes share one copy.

`Table.open` checks the file's length and nothing else. Only open files you made yourself.

## Speed

Measured with Blood 0.0.26 on 36,409 records, 102 MB of JSON, using 319 types with 2,049 variants:

- From JSON: 1.1 s. From a mapped file: 22 µs to the first record.
- The table takes 49 MB, or 24 MB without display text. False, zero, missing and empty fields take one bit.
- Four processes that map the 24 MB file use about 6 MB each.
- Three linked nodes are read in about 4 ns.
- Checks from cold in 2.6 s. A change to one type rechecks in 1.6 s.

**With more than about 50 types that refer to each other, use plain ids:** `struct AmountId { at: u32 }` instead of `Id<Amount>`. `Id<Amount>` makes the compiler show every derive the whole web of types, and that change took 5.1 s instead of 1.6 s.

## Taking nodes out

`Builder.words_from(place)` gives the numbers that were added since `place`, and `Builder.append` adds them to another table. A number in them that is a place has to grow by the difference between the two tables. Whoever takes them out has to know which ones those are.

## Limits

- A fixed list `[T; N]` works for three values of any type and for six of `u8`. Blood has no types with a length as a parameter.
- A table only grows. To change a node, build a new table.
- Fields that hold either of two shapes aren't supported.
- An enum has at most 1,024 variants. With more, it doesn't compile. Up to version 0.1.1 the limit was 256, and a larger enum was read back wrong without an error.
- A file saved by version 0.1 has to be made again.

## Licence

MIT, in [LICENSE](../LICENSE).
