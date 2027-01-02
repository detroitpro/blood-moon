# blood-web's host file, with one line added

| | |
| --- | --- |
| Source | [anomalyco/blood-web](https://github.com/anomalyco/blood-web), `js/blood-dom.js` |
| Commit | `49f7dca595840836a4edbdd2894113de9f5e3cd0`, the same as the `web` package in `package.lock` |
| Licence | MIT, in [LICENSE](LICENSE) |

Only this file is copied. The Blood package `web` is used unchanged from git.

## Changes

1. In `onCmd`, the `default` case hands a command that blood-web doesn't know to the page, if the page took its number. Before, it was dropped.

   ```js
   const fn = getCaps()?.commands?.[kind];
   if (typeof fn === "function") fn(root, reqId, payload, notify, (f) => cleanups.push(f));
   ```

   A page takes one number at a time, so nothing else gets through. The check is there because injected HTML can put an element where a function should be.

   `plug` in `packages/browser/host/browser.js` uses it. `cleanups` runs when the island closes, so its sockets close with it.

   Upstream: offered as [pull request 42](https://github.com/anomalyco/blood-web/pull/42), which was closed: they take no patches from outside. See [the list of known bugs](../../docs/BUGS.md#other-projects).

## Upgrade

Copy the new `js/blood-dom.js`, add the line again, and change the commit here and in every `package.blood` that names it. Then run the island tests of `browser` in Chrome and Firefox.
