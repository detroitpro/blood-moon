# Card text reader

Reads complete printed abilities and emits phase's card-record format. The reader has no system capabilities.

## Install

In this workspace, add `Dep { name: "reader" }` to the calling package. Pass the printed text and that face's name to `reader.read`.

```blood
let parsed = reader.read("When the Glass Shepherd enters, draw three cards.", "the Glass Shepherd")
assert parsed.is_some()
```

`reader.mend` accepts a card record and returns replacement JSON when it can recover an unread part from the printed text. The caller still imports the result to check engine support.

## Limits

The grammar covers a subset of ordinary costs, triggers, targets, fixed amounts, effects and entry replacements. It requires the whole ability to parse. The reader leaves ambiguous source lines, unsupported effects and records with unresolved parser diagnostics for the importer to refuse.

## Licence

MIT. The phase parser informed the grammar and record format.
