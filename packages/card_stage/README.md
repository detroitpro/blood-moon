# card_stage

Draws hundreds of flat cards in 3D: they lift, tilt, cast shadows, shine like foil and can be picked with a pointer. It knows nothing about games. It needs WebGL2.

```blood
let stage = card_stage.Stage.new(2, .{ width: 1280.0, height: 800.0, image_width: 146, image_height: 204, max_images: 400 })
let image = stage.image("https://example.com/7.jpg?1")
stage.set_look(0, .{ image, foil: 1.0 })
stage.move_to(0, .{ x: 640.0, y: 400.0, width: 100.0, height: 140.0, rotation: 90.0, lift: 40.0, z: 3 })

// In each animation frame, with the milliseconds since the last one:
if stage.frame(dt) is .Some(bytes) { cmds.gpu_owned("#cards", move bytes) }
if stage.is_moving() { cmds.raf(1) }
```

| Call | What it does |
| --- | --- |
| `move_to`, `jump_to` | Eases a card to a pose, or puts it there at once |
| `hold` | Keeps a card under the pointer; it leans into its movement |
| `pick` | The card in front at a point, as it is drawn now |
| `to_table`, `scale` | From canvas pixels to table units, and the scale for HTML over the canvas |
| `frame` | The bytes that draw the next frame, or `.None` when nothing changed |
| `restart` | Says everything again, for a canvas that is new to the page |
| `still` | Set it for people who asked for less motion |

## The browser half

`card-stage.js` is the only JavaScript. Serve it beside the page and load it before `blood-dom.js`. It registers itself at blood-web's GPU hook, so blood-web needs no change and the WASM module has no imports. Without blood-web, call `drawStage(canvas, bytes, onLost)`.

- **Images never enter WASM.** The browser decodes them and hands them to the GPU. Their server must allow other origins (CORS). A card is plain `tint` until its image has loaded, or if it never does.
- **All images are one texture array** of `max_images` layers, reserved at the start: 0.16 MB for each 146×204 image. WebGL2 promises only 256 layers. Images past the limit are not loaded, and the console says so.
- **There is no frame loop.** It draws when a message, an image or a new size arrives.
- **The canvas follows its CSS size** and has one pixel for each pixel of the screen.
- **After a GPU loss** it starts again by itself and loads the images again. `onLost(true)` also means that WebGL2 is missing, so show something else.

Shaders are in `shaders.blood`, the message format is in `frame.blood`.
