# ratchet

Rules of your own, and numbers that can only get better. You bring in a rule while old code still breaks it: today's number of findings is written down, one more fails, and one less is the new number. `blood lint` is counted the same way, with a number for each of its codes.

## Install

```sh
blood new todo_ratchet && cd todo_ratchet
blood toolchain use 0.0.27
blood pkg add github:detroitpro/blood-moon@v0.1.1 --path packages/ratchet --caps Fs,Process,Stdio
```

## Example

`package.blood`

```blood
Package {
    name: "todo_ratchet"
    toolchain: "0.0.27"
    src: "."
    entry: "todo_ratchet.main"
    deps: [Dep { name: "ratchet", source: .Git { url: "https://github.com/detroitpro/blood-moon", tag: "v0.1.1", path: "packages/ratchet" }, caps: [.Fs, .Process, .Stdio] }]
    caps: [.Fs, .Process, .Stdio]
}
```

`todo_ratchet.blood`, in place of `main.blood`

```blood
namespace todo_ratchet

/// A rule looks at files and gives back what is wrong.
fn open_ends(files: [ratchet.File]) -> ratchet.Rule {
    let found: Vec<ratchet.Finding> = []
    for f in files {
        let line: u64 = 0
        for l in f.text.lines() { line += 1; if l.contains("TODO:") { found.push(.{ file: f.path.clone(), line, what: "says what is still to do" }) } }
    }
    ratchet.Rule { name: "open_ends", found, why: "Nobody looks for them later.", fix: "Do it now, or open an issue." }
}

pub fn main() -> u8 {
    provide { std.sys.Host } {
        ratchet.run("ratchet.txt", [.{ rule: "open_ends", file: "todo_ratchet.blood", because: "the rule itself has the word in it" }], { files => [open_ends(files)] })
    }
}
```

Run it in the root of a git repository (`git init` makes one). `ratchet.txt` will be there too:

```
$ blood run todo_ratchet.main
  WORSE   open_ends: 1, and it was 0
    parser.blood:12: says what is still to do
    why: Nobody looks for them later.
    fix: Do it now, or open an issue.
```

To begin a rule with old findings, add a line with its name and their number to `ratchet.txt`, here `open_ends 1`. From then on the program writes the file. Commit it. In CI, run the program and then `git diff --exit-code ratchet.txt`, so that a better number can't be forgotten.

## Other numbers

`Numbers.count("cards", 12123, .More)` keeps anything else you can count, up or down. For a number that a measurement can move a little, a last argument says how many thousandths worse than the best still pass: `Numbers.count("steps", 100500, .Fewer, 5)`. The best stays in the file, so small steps don't add up. [`run.blood`](run.blood) shows the few calls behind `run`, for a program that needs them.

## Waivers

A waiver lets one file break one rule. It needs a reason, and when nothing needs it any more that is an error too. For a finding of `blood lint` the rule is called `lint.CODE`.

## Limits

- It compares numbers. When you fix one finding and add another, it says nothing.
- After a merge of two branches that both got better, run it once more: the number is better than in both.
- Rules see text, not types. For rules about who may call what, look at [dialysis](https://github.com/andcross-studio/dialysis).
- It needs `git` and `blood` on the `PATH`. Tested on Linux only.

## Licence

MIT, in [LICENSE](../LICENSE).
