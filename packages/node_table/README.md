# node_table

Trees kept in one flat block of numbers. Use it when a program loads many nested values once and then only reads them, such as card effects, syntax trees or configuration.

```blood
@derive(Copy, Eq, node_table.Node)
pub enum Amount { Fixed { value: i32 }, Twice { of: node_table.Id<Amount> } }

let t = node_table.Table.new()
let doc = std.json.Doc.parse("{\"type\":\"Twice\",\"of\":{\"type\":\"Fixed\",\"value\":5}}")?
let a: Amount = node_table.Node.load(node_table.Json.of(doc.root()), mut t)?
if a is .Twice(of) { let five = t.get(of) }
```

A node holds the places of its children, not the children. So every type is small and `Copy`, reading one allocates nothing, and the types aren't recursive.

## JSON

It reads and writes the shapes Rust's serde makes:

| Shape | Write |
| --- | --- |
| `{"type": "Draw", "count": 2}` | an enum |
| `"Flying"` or `{"Ward": 2}` | an enum with `@node_table.Node(keyed: true)` |
| `[a, b]` | `Pair<A, B>` |
| An enum too big for one type | several enums, held by one with `@node_table.Node(group: true)` |

A field the types don't know is an error with its name, unless it is null, false or an empty list. Nothing is dropped silently.

## Speed

Measured with Blood 0.0.26 on all 36,409 Magic card records, 102 MB of JSON, using 319 types with 2,049 variants:

- Loads in 1.0 s into a table of 79 MB. 52 MB without display text.
- Three linked nodes are read in about 4 ns.
- Checks from cold in 2.6 s. A change to one type rechecks in 1.6 s.

**With more than about 50 types that refer to each other, use plain ids:** `struct AmountId { at: u32 }` instead of `Id<Amount>`. `Id<Amount>` makes the compiler show every derive the whole web of types, and that change took 5.1 s instead of 1.6 s.

## Not here yet

- Fields that hold either of two shapes.
- Packing empty fields. Each one costs a number today.
- Saving and loading the table itself as a file.
