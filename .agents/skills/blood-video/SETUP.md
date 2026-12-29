# Once per machine

About 3 GB and 20 minutes. Bloodshot and its films are not part of our build, so nothing here changes the workspace.

1. **Bloodshot.** `git clone https://github.com/anomalyco/bloodshot`, then `./scripts/bloodshot setup` and `./scripts/bloodshot render copper_relay target/relay.mp4`. Our films were made with commit `c39a375`, which brings Blood 0.0.23. If you need another commit, that render is the test.
2. **What it needs on Linux:** `ffmpeg` with its development files, `libexif-dev`, `libvulkan-dev`, `glslc`, and wgpu-native 29 in `~/.local/opt/wgpu-29` or in `$WGPU_HOME`. Without the right to install, unpack the packages into a folder (`apt-get download`, `dpkg -x`), and point `$BLOOD_CC` at a small wrapper around `clang` that adds the `-I` and `-L` of that folder. Add `-L` only when it links, or the build stops on a warning.
3. **The film's files** go into `target/storm_files/`:
   - `fonts/LibreCaslonCondensed.ttf` (weight 500) and `fonts/JetBrainsMono.ttf` (weight 700), both from Google Fonts under the OFL.
   - `voice/01.wav` and so on, from step 2 of the skill. The voice tool wants `kokoro-v1.0.onnx` and `voices-v1.0.bin` in the folder you run it from; they are in the [releases of kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0).
   - The pictures and the sound are written there by the film.
4. **The film** is copied to `src/examples/flagship/storm/`. The folder of the data has another name than the film, because the program is written to `target/storm`.
