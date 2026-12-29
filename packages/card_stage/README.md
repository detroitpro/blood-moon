# card_stage

Draws hundreds of flat cards in 3D: they lift, tilt, cast shadows, shine like foil and can be picked with a pointer. It knows nothing about games. It needs WebGL2.

## Install

```sh
blood toolchain use 0.0.26
blood pkg add github:OWNER/REPO@v0.1.0 --path packages/card_stage
```

`card-stage.js` in the same folder is the browser's half. `blood pkg info card_stage` says after `cached:` where it is. Serve it beside the page.

## Example

```blood
let stage = card_stage.Stage.new(2, .{ width: 1280.0, height: 800.0, image_width: 146, image_height: 204, max_images: 400 })
let image = stage.image("https://example.com/7.jpg")
stage.set_look(0, .{ image, foil: 1.0 })
stage.move_to(0, .{ x: 640.0, y: 400.0, width: 100.0, height: 140.0, rotation: 90.0, lift: 40.0, z: 3 })

// In each animation frame, with the milliseconds since the last one. Nothing to draw gives nothing.
if stage.frame(16.0) is .Some(bytes) { send(bytes) }
let again = stage.is_moving()
```

With [blood-web](https://github.com/anomalyco/blood-web), `send` is `cmds.gpu_owned("#cards", move bytes)`, and `cmds.raf(1)` asks for the next frame while something moves. Load `card-stage.js` before `blood-dom.js`: it registers itself at blood-web's GPU hook. Without blood-web, the page calls `drawStage(canvas, bytes, onLost)` from the same file.

| Call | What it does |
| --- | --- |
| `move_to`, `jump_to` | Eases a card to a pose, or puts it there at once |
| `hold` | Keeps a card under the pointer; it leans into its movement |
| `pick` | The card in front at a point, as it is drawn now |
| `to_table`, `scale` | From canvas pixels to table units, and the scale for HTML over the canvas |
| `frame` | The bytes that draw the next frame, or `.None` when nothing changed |
| `restart` | Says everything again, for a canvas that is new to the page |
| `still` | Set it for people who asked for less motion |

## What to know

- **Images never enter WASM.** The browser decodes them and hands them to the GPU. Their server must allow other origins (CORS). A card is plain `tint` until its image has loaded, or if it never does.
- **There is no frame loop.** It draws when a message, an image or a new size arrives.
- **The canvas follows its CSS size** and has one pixel for each pixel of the screen.
- **After a GPU loss** it starts again by itself and loads the images again. `onLost(true)` also means that WebGL2 is missing, so show something else.
- Shaders are in `shaders.blood`, the message format is in `frame.blood`.

## Limits

- **All images are one texture array** of `max_images` layers, reserved at the start: 0.16 MB for each 146×204 image. WebGL2 promises only 256 layers. Images past the limit are not loaded, and the console says so.
- An image that fails to load isn't tried again.
- Cards are flat and all seen from above. There are no other shapes.

## Licence

To be decided.
