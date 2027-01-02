# A program that Blood starts gets the default version of Blood, not the pinned one

**Not sent, and no longer needed:** somebody else reported it on 2027-01-02 as [#15471](https://github.com/anomalyco/blood/issues/15471). Found on 2026-12-30 with Blood 0.0.27, while 0.0.26 was still the default on the computer.

## What happens

`~/.blood/default` is 0.0.26. A workspace says `toolchain: "0.0.27"`.

- `blood --version` in the workspace prints 0.0.27. Good.
- A program started with `blood run` that itself starts `blood --version` in the same folder gets 0.0.26.

So a build tool written in Blood, which calls `blood check` or `blood build`, works with another version than the one that runs it. We saw it as `package.lock: ... expected refs/tags/v0.0.26 for toolchain 0.0.26`.

## Why

The started program inherits `BLOOD_TOOLCHAIN_ACTIVE=1`. It seems to say "the version is chosen already", so the `blood` found on `PATH`, which is the default version, doesn't look for the pin again.

## What we do until then

Our three helpers start `env -u BLOOD_TOOLCHAIN_ACTIVE blood ...`. Then the pin is found again.

## What would solve it

Either the marker names the version that was chosen, and another version doesn't trust it, or `blood run` puts the folder of the chosen version first on the `PATH` of what it starts.
