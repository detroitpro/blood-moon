# chores

For the work around your code that isn't Blood code: files to download, other compilers, generated files, long checks. You describe each chore in Blood. It's done once, and again only when something it reads has changed. Chores that don't wait for each other run at the same time, and each has a log.

Blood already remembers what it has checked, tested and built. Use this for the rest.

## Install

```sh
blood new errands && cd errands
blood toolchain use 0.0.27
blood pkg add github:detroitpro/blood-moon@v0.1.1 --path packages/chores --caps Clock,Fs,Process,Scheduler,Stdio
```

## Example

`package.blood`

```blood
Package {
    name: "errands"
    toolchain: "0.0.27"
    src: "."
    entry: "errands.main"
    deps: [Dep { name: "chores", source: .Git { url: "https://github.com/detroitpro/blood-moon", tag: "v0.1.1", path: "packages/chores" }, caps: [.Clock, .Fs, .Process, .Scheduler, .Stdio] }]
    caps: [.Clock, .Env, .Fs, .Process, .Scheduler, .Stdio]
}
```

`errands.blood`, in place of `main.blood`

```blood
namespace errands

fn list() -> Vec<chores.Chore> {
    [
        chores.Chore {
            name: "standard", about: "The JSON standard, 27 kB"
            makes: ["dist/rfc8259.txt"]
            steps: [.Fetch(.{
                url: "https://www.rfc-editor.org/rfc/rfc8259.txt"
                sha256: "61a5378f4255c720beb2a4b4a63b29540147c140f36988bf086291989b4cd2d7"
                file: "dist/rfc8259.txt"
            })]
        }
        chores.Chore {
            name: "chapters", about: "Its table of contents"
            after: ["standard"], reads: ["dist/rfc8259.txt"], makes: ["dist/chapters.txt"]
            steps: [.Run(.{ program: "grep", args: ["-E", "^ +[0-9]+\\. .* [0-9]+$", "dist/rfc8259.txt"], into: "dist/chapters.txt" })]
        }
        chores.Chore {
            name: "check", about: "Says how many chapters there are, and fails without any"
            after: ["chapters"], reads: ["dist/chapters.txt"]
            steps: [.Run(.{ program: "grep", args: ["-c", "", "dist/chapters.txt"] })]
        }
    ]
}

pub fn main() -> u8 { provide { std.sys.Host, std.tasks.PoolTasks } { chores.run(list(), std.os.args()) } }
```

```
$ blood run errands.main -- check
  started     standard  .chores/standard.log
  done        standard  0.4 s
  started     chapters  .chores/chapters.log
  done        chapters  0.0 s
  started     check     .chores/check.log
  done        check     0.0 s      14
$ blood run errands.main -- check
  up to date  standard
  up to date  chapters
  up to date  check     14
```

Without arguments it lists the chores. `--again` does the named ones even when they are up to date, and `--jobs 5` runs five at a time instead of three. The status is 0 when all is well, 1 when a chore failed, and 2 when it couldn't start. Put `.chores/` in `.gitignore`.

## A chore

| Field | What it says |
| --- | --- |
| `after` | Chores that come first. When what they made is different, this one is done again |
| `reads` | Files and folders that decide the result. A folder counts with everything in it, except `.git` and `.blood` |
| `makes` | What it makes. `dist/page/` with the `/` is a folder of its own, which is emptied first |
| `steps` | `Run` a program without a shell, `Fetch` a file with its SHA-256, `Copy` a file or a folder |

- **It compares contents, not times.** When a chore makes the same thing again, those after it stay as they are.
- **A chore without `makes` is a check.** It shows the last line of its log.
- **When one fails,** the end of its log is shown, those that run are finished, and nothing new starts.
- **It deletes only what it made.** A chore can't make anything outside the folder you run it in, and a folder that somebody else filled is left alone.
- Two runs in one folder wait for each other.

## Limits

- **What you don't list, it doesn't know:** a file missing from `reads`, the version of another compiler, or an environment variable. Then use `--again`.
- It keeps only the last result, on this machine. There is no shared cache.
- `Fetch` needs `curl`, and reads the whole file into memory to check it.
- No patterns in paths, and no watching. Tested on Linux only.

## Licence

MIT, in [LICENSE](../LICENSE).
