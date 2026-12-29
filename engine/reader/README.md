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

The grammar covers ordinary costs, triggers, targets, fixed and measured quantities, and a subset of effects and replacements. It requires the whole instruction to parse. For modal records, the printed heading, choice bounds, and ordered option descriptions must agree before a mode is repaired.

Some readable records still need engine support. Examples include activated ability grants with cast-event deadlines, prevention keyed to a declared damage source, and turn-long zone replacements that apply to future objects. These use phase's existing record shapes.

## Licence

MIT. The phase parser informed the grammar and record format.
