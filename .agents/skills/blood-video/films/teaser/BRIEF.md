# Teaser: Blood Moon

Two directors get this same brief and each make their own film. Do not look at the other one's work.

**The first film, `storm`, was "a three out of ten in terms of intensity".** It was neat, dry and polite. This one is a ten: it should feel as if the film itself can't believe what it is saying.

## The script, in the maintainer's words

Spoken notes. Keep the order, the attitude and the key sentences. Tighten the rest until every word hits.

1. "I figured, what better way to test if Blood is actually fast than to build something for the most complex game on planet Earth."
2. "A big loud BOOM, thud, falling out of the sky: Magic: The Gathering."
3. "And so that's just what we did. We built a rules engine. For all 32,000 cards." The right number is below.
4. "It's called Blood Moon. DUN." It may come here or at the start: your choice.
5. "And then we put it under stress." Now the stress test numbers, one after the other, faster and bigger:
   - "Who wants to attack with 400 creatures? WE DO. And here's how long it took."
   - "How many squirrels would you like to make with Squirrel Girl? One, two, four... about eight thousand. We did. And here's how long it took."
   - "A couple more of those." Choose from the facts below. Each one bigger than the one before.
6. "And so: Blood Moon."
7. At the very end: "This was a side quest from the guy who's working on Rhystic Gaming." With "a Blood version of Rhysty".

45 to 75 seconds.

## The facts

From `lab stress`, which always plays the same boards, on a six-core desktop from 2021 (i5-11600K). It was busy with other work, and these are the slowest of four runs. Use no other numbers, and never round towards the better side.

| What | How long |
| --- | --- |
| 400 creatures attack, the whole combat | 0.16 milliseconds |
| 400 attack and 400 block | 6.8 milliseconds |
| 1,000 attack and 1,000 block | 0.052 seconds |
| 30,000 attack | 0.24 seconds |
| Squirrel Girl makes as many squirrels as there are. The step to 8,192 | 1.9 milliseconds |
| The step to 32,768 squirrels | 7.4 milliseconds |
| 1,024 abilities on the stack, all resolved one by one | 0.105 seconds |
| 4,096 abilities on the stack, all resolved one by one | 1.6 seconds |
| Whole games with simple decks and simple players, on all cores | 24,000 a second |
| Decisions in those games | 6.7 million a second |

- **Cards: 34,776 are loaded, and 17,745 of them play completely.** The film says "loaded" or "all of Magic is in it", with 34,776. It never says or shows that all of them play. A small line with 17,745 is welcome.
- 0.16 milliseconds is about a hundredth of a frame of a video (at 60 a second, a frame lasts 16.7). That is a gift: show it.

### What to compare them with

A time means nothing alone. Show what else fits into it.

**Our own engine, on the same boards.** Between 12:26 and 14:15 on one day it was made faster. The old times are the fastest of two or three runs, the new ones the slowest of four.

| | At noon | Less than two hours later | |
| --- | ---: | ---: | ---: |
| The step to 32,768 squirrels | 7.9 seconds | 7.4 milliseconds | 1,000 times faster |
| The step to 8,192 | 0.51 seconds | 1.9 milliseconds | 270 times |
| 400 attackers | 4.1 milliseconds | 0.16 milliseconds | 25 times |

**Things everybody knows**, all worked out from the table above:

- An eye needs at least a tenth of a second to blink. In that time, 400 creatures attack 600 times.
- In 0.16 milliseconds light gets 48 kilometres far, and a rifle bullet (900 m/s) 14 centimetres.
- Somebody who counts one squirrel a second needs 2 hours and 16 minutes for 8,192, and 9 hours for 32,768.
- 32,768 cards on one pile (0.3 mm each) are 10 metres high: a house with three floors.
- 24,000 games at 20 minutes each are 333 days at a table without sleep. The engine needs one second.
- **If nobody stops her:** one squirrel doubled 33 times is 8.6 billion, more than there are people on Earth. That is arithmetic and not a measurement: our engine stops at about 65,000 objects, so the film has to make clear that this is "what if".

## The voice

The narrator is **Rhysty**, the mascot of Rhystic Gaming, with the voice of that name at ElevenLabs. His plain voice was "none of them, they need to be deeper, darker, more blood", and a full monster was too much. The maintainer chose the half: "more like his normal voice", darker. Every line of the film goes through this:

```sh
ffmpeg -i IN.mp3 -filter_complex "[0:a]aresample=48000,rubberband=pitch=0.812:formant=shifted,asplit=3[a][b][c];[b]rubberband=pitch=0.5:formant=shifted,lowpass=f=700,volume=-11dB[low];[c]highpass=f=250,volume=12dB,asoftclip=type=tanh,lowpass=f=3200,volume=-25dB[dirt];[a][low][dirt]amix=inputs=3:normalize=0,bass=g=3:f=100,aecho=0.9:0.4:43|71|113:0.08|0.06|0.04,loudnorm=I=-16:TP=-1.5" -ar 48000 -ac 1 OUT.wav
```

Direct it with `[menacing, slow]`, `[growling]`, `[whispers darkly]`, `[shouting]`, stability 0 or 0.5. It starts too sure of itself and loses control as the numbers get worse. Contrast is what makes loud loud: a whisper before a scream, dead silence before the boom.

**The ending flips.** The dark voice tells the whole film. Then the smoke clears, and there stands small Rhysty and says the last line, "This was a side quest from the guy who's working on Rhystic Gaming", in **his normal voice, without the filter**. He doesn't act cute: he just talks, as if nothing had happened. For the voice, spell it "Ristic".

## Rhysty

A small round dragon: two short horns, big eyes, two fangs, a stand-up collar, a tail with a star, no wings. The sheets are in the maintainer's `rhystic` repository, `tools/films/films/rhysty-crew/` (`CREW.md`, `sheets/`): read only, nothing from there is copied into this repository. Yours is the Blood version: black and the one red, drawn by you, still recognised at once.

## What a ten needs

The maintainer on the first preview: "A six. It's really just a bunch of numbers hopping on the screen. More than just what feels like a PowerPoint presentation. I want to see things behind it. Billions of squirrels populating the screen. Comparisons in the metrics. It's pretty intense, but it's just red and loud. Don't make it look grainy at all. It needs to look production quality."

- **Show the event, not its number.** 400 creatures really attack, and we are in the middle of them. The number is a thing in that place: carved, carried, crushed, spelled out by the crowd. A shot of only words or a number on a dark gradient is for the title and one or two punch lines.
- **Places with depth.** Ground, sky, horizon, things that rush past close to the lens, crowds as far as you can see. The camera flies through it. A sheet of a thousand squirrels, tilted into the distance with `LayerEffect.corner_pin`, is a field of them; Bloodshot also has real 3D, debris and particles.
- **Every number has a comparison**, as a picture and not as a sentence.
- **It is funny.** A running joke with dry payoffs between the loud parts. "The squirrels are fine" was the best line of the first film.
- **Clean.** No grain, no colour fringes, no film perforations, no dust: `grain: 0.0`, `ca_px: 0.0`. Sharp edges, deep black, glossy light. Nothing looks old.
- **Something falls, breaks or explodes at the big moments,** and the picture reacts to its weight. Not at every one, or nobody feels it any more.
- **Quiet before loud.** A whisper before a scream, dead silence before the boom. Measure it: the quiet parts are at least 10 dB under the loud ones.
- **It builds.** Shot length goes from three seconds to a third of a second before the biggest moment, and each stress test is another world than the one before.
- It stays a Blood film: black, one red, tall serif capitals ([STYLE.md](../../STYLE.md)).
- At most two bright flashes a second over the whole screen.

## Rights

The words "Magic: The Gathering" and "Squirrel Girl" are said and written in our own type. No logo, card picture, card frame, mana symbol, card text or drawing of the character. Any squirrel is ours. The end card says "Unofficial fan project. Not affiliated with Wizards of the Coast."

## What you hand in first: a preview, not a film

The maintainer judges the flow, the cadence and the words, and whether the beats hit. That takes no full render. Follow [steps 1 to 4 of the skill](../../SKILL.md) and stop at the gate:

1. `previs.mp4`: the whole film with the final voice and the sound, at 960x540 and 30 frames a second, `--crf 16`, with the time and the name of the beat in a corner. Smaller ones look grainy when they are enlarged.
2. `beats.md`: second, words, what you see, what you hear, and which frame the hit is on.
3. Three frames at full size that show how it will look.
4. One paragraph: your idea, and what you are least sure about.
