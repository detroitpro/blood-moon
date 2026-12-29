# card_stage

Draws hundreds of flat cards in 3D: they lie on a table that leans away, stand up, fly, turn over, cast shadows, shine and can be picked with a pointer. It knows nothing about games. It needs WebGL2.

## Install

```sh
blood toolchain use 0.0.26
blood pkg add github:detroitpro/blood-moon@v0.1.1 --path packages/card_stage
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
| `send` | Lets a card travel: it rises, takes its time, and can wait before it starts |
| `hold` | Keeps a card under the pointer; it leans into its movement |
| `pick`, `covers` | The card in front at a point, as it is drawn now, and whether a pose covers a point |
| `set_camera` | Where the eye is, and how far the table leans away from it |
| `image`, `draw`, `forget` | An image from an address, one that the browser draws, and room for another |
| `to_table`, `scale` | From canvas pixels to table units, and the scale for HTML over the canvas |
| `frame` | The bytes that draw the next frame, or `.None` when nothing changed |
| `restart` | Says everything again, for a canvas that is new to the page |
| `still` | Set it for people who asked for less motion |

## A table that leans

`Camera` is plain arithmetic, so the rest of the page can use it too: `project` says where a point of the table is seen, `on_table` is the way back, and `facing` gives the pose of a card that looks straight at the player.

```blood
let eye = card_stage.Camera { x: 640.0, y: 800.0, away: 1700.0, lean: 27.0 }
stage.set_camera(eye)
let far_away = eye.project(640.0, 100.0, 0.0)
assert far_away.scale < 0.9 && far_away.y > 100.0
stage.jump_to(1, .{ z: 9, ..eye.facing(300.0, 700.0, 100.0, 140.0, 40.0) })
assert stage.pick(300.0, 700.0) == .Some(1)
```

`Stage.new` takes GLSL for the table itself as its third argument: a function `vec3 surface(vec2 at)`. It finds the numbers of `set_mood` in `u_mood[4]`.

## Cards without images

A `Drawing` is a list of boxes, SVG paths, text and images, and the browser draws it once into a picture. You lay it out in Blood: `Letters` knows how wide text is, so tests can check it.

```blood
let face = card_stage.Drawing.new(100.0)
face.rounded(0.0, 0.0, 100.0, 140.0, 7.0, "#51472f|#2c261b")
face.text(6.0, 14.0, 11.0, true, "#fff8f2", letters.cut("A name that is much too long", 11.0, true, 88.0))
stage.set_look(1, .{ image: stage.draw(face) })
```

## A module of its own

A page can load the 3D part only when somebody wants to see it. Put it in a WebAssembly module that exports `app_open` and `app_pump`, read `events`, and answer with `Calls`. [`examples/card_fan`](../../examples/card_fan/card_fan.blood) is a whole one in 90 lines. Its page is:

```html
<canvas id="cards" data-module="my_stage.wasm"></canvas>
<p id="said">Click a card.</p>
<script type="module">
import { mounted } from './card-stage.js'
mounted(document.getElementById('cards'), { push: (event, data) => { document.getElementById('said').textContent = `${event} ${data}` } })
</script>
```

With blood-web you write no script. Give the canvas `data-bw-hook="card-stage"` and `data-bw-hook-src="./card-stage.js"`: it loads the module when the canvas is there, and removing the canvas ends it. `cmds.gpu_owned("#cards", bytes)` arrives in the module as `Message`, and what it `tell`s arrives in the page as `HostEvent.Port`. Send nothing before the module has told you that it is there. When it can't be loaded or stops, that is `failed`.

The host file needs `browser.js` of the package [`browser`](../browser) beside it.

## What to know

- **Images never enter WASM.** The browser decodes them and hands them to the GPU. Their server must allow other origins (CORS). A card is plain `tint` until its image has loaded, or if it never does.
- **There is no frame loop.** It draws when a message, an image or a new size arrives.
- **The canvas follows its CSS size** and has one pixel for each pixel of the screen. Text is in the canvas's CSS font.
- **After a GPU loss** it starts again by itself and loads the images again. `onLost(true)` also means that WebGL2 is missing, so show something else.
- Shaders are in `shaders.blood`, the message format is in `frame.blood`.

## Limits

- **All images are one texture array** of `max_images` layers, reserved at the start: 0.16 MB for each 146×204 image. WebGL2 promises only 256 layers. Images past the limit are not loaded, and the console says so.
- An image that fails to load isn't tried again.
- Cards are flat. There are no other shapes, and the eye only leans.
- Shadows fall on the table, not on other cards.
- `Letters` measures plain Latin text without kerning. Other characters count as a little more than half as wide as they are high.

## Licence

MIT, in [LICENSE](../LICENSE).
