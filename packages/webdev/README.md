# webdev

A development server for web apps in Blood: it builds the WebAssembly, serves the folder, builds again when a file changes, and shows compiler errors on the page. There is no JavaScript in it, and none is added to your page.

## Install

Give your app a small program of its own, with this `package.blood`. A development server uses files, processes and the network, so Blood wants to see each of these lines.

```blood
Package {
    name: "app_dev"
    toolchain: "0.0.26"
    entry: "app_dev.main"
    deps: [
        Dep { name: "webdev", source: .Git { url: "https://github.com/detroitpro/blood-moon", tag: "v0.1.1", path: "packages/webdev" }, caps: [.Clock, .Env, .Fs, .Net, .Process, .Random, .Scheduler, .Stdio], allow_ffi: true }
        // Only `webdev` uses these. Named here, they need no grants.
        Dep { name: "http", source: .Blood, caps: [.Clock, .Fs, .Net, .Process, .Random, .Scheduler] }
        Dep { name: "schedule", source: .Blood, caps: [.Clock] }
        Dep { name: "tls", source: .Blood, caps: [.Fs] }
        Dep { name: "tls.io", source: .Blood, caps: [.Fs, .Net] }
        Dep { name: "walk", source: .Blood, caps: [.Env, .Fs], allow_ffi: true }
        Dep { name: "watch", source: .Blood, caps: [.Clock, .Env, .Fs], allow_ffi: true }
    ]
    caps: [.Clock, .Env, .Fs, .Net, .Process, .Random, .Scheduler, .Stdio]
    ffi: Ffi {}
}
```

## Use

The program itself, in the same folder:

```blood
namespace app_dev

pub fn main() -> u8 {
    provide { std.sys.Host, std.tasks.PoolTasks, std.os.Libc } {
        webdev.run(webdev.Site {
            folder: "dist"
            steps: [
                .Copy { from: "web/index.html", file: "index.html" }
                .Wasm { entry: "app.root", file: "app.wasm" }
            ]
            watch: ["src"]
        }, std.os.args())
    }
}
```

`blood run app_dev.main` serves <http://127.0.0.1:8080> and watches. `blood run app_dev.main -- build` builds once, optimized for size, and ends with 1 when something is wrong.

| Step | |
| --- | --- |
| `Wasm { entry, file }` | Compiles an entry to WebAssembly |
| `Run { entry }` | Runs a program with the folder as its argument: for pages and styles written in Blood |
| `Copy { from, file }` | Copies a file |

## What you see

- While it builds, or when something doesn't compile, the page says so with the compiler's words. It asks again every second and comes back by itself.
- A page that is fine isn't reloaded: press F5.
- Only this computer can reach the server.

## Limits

- One site for each program.
- It calls `blood` from your `PATH`.
- Changes in a folder named `.git`, `.blood`, `target` or `dist` are ignored.
- Tested on Linux only.

## Licence

MIT, in [LICENSE](../LICENSE).
