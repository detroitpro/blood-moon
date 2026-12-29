---
name: blood-video
description: Make a short over-the-top film in the style of the Blood launch videos (black, one glowing red, giant serif numbers, a deadpan narrator, a gag on every word), written in Blood with Bloodshot. Use when someone asks for a video, trailer, clip or teaser about Blood Moon, a benchmark, a release or a package.
---

# Blood video

A **deadpan** voice reads plain facts. Everything it says happens on screen, **literally**, much too big, exactly on the word. That gap is the joke. [STYLE.md](STYLE.md) is what we learned from the originals, with links: read it before step 1.

[`films/storm`](films/storm) is the worked example, 58 seconds. Start a new film as a copy of it: `style.blood` is the shared look and stays as it is, the other files are the film.

| File | What it holds |
| --- | --- |
| `lines.txt` | the script, one spoken line per row |
| `main.blood` | the scenes, each a function of the time in seconds |
| `art.blood` | every picture, as distance functions |
| `sound.blood` | when each line starts, the score, one noise for each thing you see |
| `style.blood` | colours, type, numbers, and the moves: `rise`, `slam`, `fall`, `kick` |

The films build inside a checkout of Bloodshot, which has its own Blood version, so they are not part of our workspace. On a machine without one, do [SETUP.md](SETUP.md) first. Below, `$FILM` is the film's folder here and `$SHOT` the checkout; run everything from `$SHOT`.

## 1. Script

Write `lines.txt`: number, tab, line. Three to eight words a line, 40 seconds of speech at most. Spell numbers out.

- Each line is a fact, a reaction to it, or silence. The reaction is short and flat: "That was the point."
- Every number is measured, and stands in `docs/` with how it was measured. Round towards the less impressive side.
- For each line write down its gag before you go on. A line without one goes.
- The last line is a button: small, off the subject, after the title.

Done when every line has a literal gag and every number has a source.

## 2. Voice

```sh
while IFS=$'\t' read -r n line; do echo "$line" > /tmp/$n.txt
  uvx --from kokoro-tts kokoro-tts /tmp/$n.txt /tmp/$n.wav --voice am_michael --speed 0.95 --lang en-us </dev/null
  ffmpeg -y -i /tmp/$n.wav -af silenceremove=start_periods=1:start_threshold=-38dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-38dB:start_silence=0.08,areverse target/storm_files/voice/$n.wav </dev/null
done < $FILM/lines.txt
uvx --from whisper-ctranslate2 whisper-ctranslate2 target/storm_files/voice/*.wav --model base.en --word_timestamps True --output_format json --output_dir /tmp/words
```

The voice is synthetic and runs on this machine. A person's own recording is better: put it in the same files. Imitate nobody.

Done when you have the second at which each word that carries a gag starts.

## 3. Times

Put the start of each line into `LINES` in `sound.blood`, and each gag into its scene at *start of the line + start of the word*. Leave 0.3 seconds between lines, and a full second where the joke is that nothing happens. When a duration is the subject, show it in real time: 1.2 seconds of waiting is funnier than a sentence about it.

Impacts sit on the beat (120 a minute: every half second). Move the line, not the beat. The music stops for every joke and for every "nothing".

## 4. Build and look

```sh
cp $FILM/*.blood src/examples/flagship/storm/
./scripts/bloodshot build storm
./target/storm --stills /tmp/look --at f930,f1531,f1680 --size 960x540 --scale 1      # frame = second x 60
./scripts/bloodshot sheet --in /tmp/look --cols 6 --labels --out /tmp/look.png
./target/storm --lint --json
```

Take a still on every gag, just before it and just after it, and open the sheet. Then a few at full size, for the edges of letters and small labels. In the lint list, `dropped by Stage capacity` is always a mistake. Letters that leave the frame or fade are fine when you meant them.

Done when each still can be understood without the sound.

## 5. Sound

`./target/storm --audio-out /tmp/mix.wav` takes 12 seconds. `ffmpeg -i /tmp/mix.wav -af ebur128=peak=true -f null -` has to say −14 to −16 LUFS with a peak under −1 dB. Run the word tool of step 2 on the mix: it has to hear every line, at its time.

## 6. Render

```sh
for k in 1 2 3 4 5 6; do ./target/storm --render /tmp/p$k.mp4 --chunk $k/6 --no-audio --no-verify --crf 15; echo "file /tmp/p$k.mp4"; done | grep ^file > /tmp/parts
ffmpeg -f concat -safe 0 -i /tmp/parts -i /tmp/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart storm.mp4
```

In the background, one piece after the other: the graphics chip is the limit, so pieces at the same time are slower. A minute of film takes about 15 minutes on an Intel UHD 750. After a change, render only its piece again.

Speed is decided by what runs once per motion blur sample. Keep the glow in `set_cinema_grade` (once per frame), scale pictures and words themselves instead of a layer, and leave `shutter_samples` alone: the engine then takes 1 to 16 samples as the motion needs. For the long fast moves `--shutter-range FROM..TO:6` halves the time, and nobody sees it (42 dB against 16 samples).

Then look at a sheet of the finished file, not of the stills.

## 7. Hand over

Show the video, name the numbers and their sources, and say that the voice is synthetic. The person posts it themselves. Films, voices and fonts stay out of git; the source is enough to make them again.

## What is ours

Our own jokes, pictures, music and words. The originals are for study: no shot, logo, sound or line of theirs. No card names, card text or card pictures. The end card says "Unofficial fan project".
