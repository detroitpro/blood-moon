# webdev

A development server for web apps in Blood: it builds the WebAssembly, serves the folder, builds again when a file changes, and shows compiler errors on the page. There is no JavaScript in it, and none is added to your page.

## Use

Give your app a small program of its own:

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

The package needs `ffi: Ffi {}` and the capabilities listed in [`apps/table_dev/package.blood`](../../apps/table_dev/package.blood), because the file watcher uses them.

## What you see

- While it builds, or when something doesn't compile, the page says so with the compiler's words. It asks again every second and comes back by itself.
- A page that is fine isn't reloaded: press F5.
- Only this computer can reach the server.

## Limits

- One site for each program.
- It calls `blood` from your `PATH`.
- Changes in a folder named `.git`, `.blood`, `target` or `dist` are ignored.
