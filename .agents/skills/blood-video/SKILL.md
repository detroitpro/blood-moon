---
name: blood-video
description: Make a short over-the-top film in the style of the Blood launch videos (black, one glowing red, giant serif numbers, a gag on every word), written in Blood with Bloodshot, with a fast preview before any full render. Use when someone asks for a video, trailer, clip or teaser about Blood Moon, a benchmark, a release or a package.
---

# Blood video

A voice reads plain facts. Everything it says happens on screen, **literally**, much too big, exactly on the word. That is the joke. How loud the film is comes from its brief; when nothing is said, make it a ten. [STYLE.md](STYLE.md) is what we learned from the originals, with links: read it before step 1.

[`films/storm`](films/storm) is the worked example, 58 seconds. The maintainer called it "a three out of ten in terms of intensity": take its method and not its volume. [`films/teaser/BRIEF.md`](films/teaser/BRIEF.md) says what a ten needs. Start a new film as a copy of it: `style.blood` is the shared look and stays as it is, the other files are the film.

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

- Each line is a fact, a reaction to it, or silence.
- Every number is measured and repeatable: `lab stress` in [`apps/lab`](../../../apps/lab/stress.blood) is made for this. Round towards the less impressive side.
- For each line write down its gag before you go on. A line without one goes.
- The last line is a button: small, off the subject, after the title.

Done when every line has a literal gag and every number has a source.

## 2. Voice and sounds

The voice is **Rhysty**, at ElevenLabs. Keys come from [`heka-vault-secrets`](../heka-vault-secrets/SKILL.md), which also has `secret`:

```sh
K="$(secret ELEVENLABS_API_KEY)"; API=https://api.elevenlabs.io/v1
V=$(curl -fsS -H "xi-api-key: $K" $API/voices | jq -r '.voices[] | select(.name=="Rhysty") | .voice_id')
jq -n '{text:"[shouting] WE DO!", model_id:"eleven_v3", voice_settings:{stability:0}}' | curl -fsS -H "xi-api-key: $K" -H 'content-type: application/json' --data-binary @- "$API/text-to-speech/$V/with-timestamps?output_format=mp3_44100_192" > 01.json
jq -r .audio_base64 01.json | base64 -d > 01.mp3        # .alignment has the second of every character
```

`stability` is 0 (wild), 0.5 or 1. The tags in brackets direct it: `[whispers]`, `[dramatic]`, `[excited]`. Take three takes of the lines that carry the film. `$API/sound-generation` makes a noise from `{text, duration_seconds, prompt_influence}`, and `$API/music` music from `{prompt, music_length_ms}`.

Without a key: `uvx --from kokoro-tts kokoro-tts IN.txt OUT.wav --voice am_michael --speed 0.95 --lang en-us` for a voice on this machine, and `uvx --from whisper-ctranslate2 whisper-ctranslate2 OUT.wav --model base.en --word_timestamps True --output_format json` for the times.

Cut the silence at both ends, and make it 48 kHz WAV in `target/storm_files/voice/`. Done when you have the second at which each word that carries a gag starts.

## 3. Times

Put the start of each line into `LINES` in `sound.blood`, and each gag into its scene at *start of the line + start of the word*. Leave a full second where the joke is that nothing happens.

Impacts sit on the beat of the music. Move the line, not the beat. The music stops for every joke.

**Listen before you draw:** the sound alone, with `--audio-out`, already has to be exciting.

## 4. Preview, and the gate

Draw every scene rough and render the whole film at half size. A minute of film takes a little under two minutes. `--scale 1` belongs to 960x540, the size of the stage: with a smaller `--size` you see only its top left corner.

```sh
cp $FILM/*.blood src/examples/flagship/storm/ && ./scripts/bloodshot build storm
./target/storm --audio-out /tmp/mix.wav
./target/storm --render /tmp/p.mp4 --no-audio --no-verify --size 960x540 --scale 1 --fps 30 --shutter-samples 1 --crf 16
ffmpeg -y -i /tmp/p.mp4 -i /tmp/mix.wav -vf "drawtext=text='%{pts\\:hms}':x=8:y=8:fontsize=14:fontcolor=white" -c:a aac previs.mp4
```

- **Do the beats hit?** For every impact, compare the frame where the picture changes most with the loudest onset in the mix. More than two frames apart is a mistake.
- **Does it read?** Take a still on every gag, just before it and just after it, and open them as one sheet:

```sh
./target/storm --stills /tmp/look --at f930,f1531,f1680 --size 960x540 --scale 1      # frame = second x 60
./scripts/bloodshot sheet --in /tmp/look --cols 6 --labels --out /tmp/look.png
./target/storm --lint --json        # `dropped by Stage capacity` is always a mistake
```

- **Is it safe to watch?** Fast flashes, above all of red, can trigger epileptic seizures. `./scripts/bloodshot qa --video previs.mp4 --max-flashes 3 --json` has to end with `flash_violations: 0`. It looks at parts of the picture too, so a swarm of blinking letters can fail. Hold the light longer, or make the change smaller. A film that fails isn't handed on for publishing.

**The gate:** show the maintainer the preview with sound, the beats as a table (second, words, picture, sound), and three frames at full size. Ask about flow, cadence and words. Polish and full quality start after their yes. A change to words or timing costs two minutes here, and a quarter of an hour later.

## 5. Sound

`./target/storm --audio-out /tmp/mix.wav` takes 12 seconds. `ffmpeg -i /tmp/mix.wav -af ebur128=peak=true -f null -` has to say −14 to −16 LUFS with a peak under −1 dB. Run the word tool of step 2 on the mix: it has to hear every line, at its time.

## 6. Render

```sh
for k in 1 2 3 4 5 6; do ./target/storm --render /tmp/p$k.mp4 --chunk $k/6 --no-audio --no-verify --crf 15; echo "file /tmp/p$k.mp4"; done | grep ^file > /tmp/parts
ffmpeg -f concat -safe 0 -i /tmp/parts -i /tmp/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart storm.mp4
```

Only after the gate. In the background, one piece after the other: the graphics chip is the limit, so pieces at the same time are slower. A minute of film takes about 15 minutes on an Intel UHD 750. After a change, render only its piece again.

**On a rented card** the same minute takes under 3 minutes instead of 18, for about 20 cents, and the picture is the same (53 dB). First tell the maintainer the price and wait for a yes. Measured with an RTX 4090 at $0.89 an hour:

- Scenes that burden the card are up to 10 times as fast. Others wait for one processor core, so there you **render ten pieces at the same time**: the opposite of here.
- `runpodctl pod create --image ubuntu:26.04 --gpu-id "NVIDIA GeForce RTX 4090" --ports 22/tcp` with `NVIDIA_DRIVER_CAPABILITIES=all` in `--env`, or the card can't draw. The start command installs `openssh-server ffmpeg libexif12 libglu1-mesa libvulkan1 libxkbcommon0 libwayland-client0 libopengl0 libegl1 libharfbuzz0b libfontconfig1 libfribidi0` and starts `sshd`.
- Copy the built program and its folder in `target/`; nothing is compiled there. Set `VK_ICD_FILENAMES=/etc/vulkan/icd.d/nvidia_icd.json`.
- Before anything else, start a job here that deletes the machine after 45 minutes. When you have the files, delete it yourself and check that it is gone.

Speed is decided by what runs once per motion blur sample. Keep the glow in `set_cinema_grade` (once per frame, with `grain: 0.0` and `ca_px: 0.0`: the picture has to be clean), scale pictures and words themselves instead of a layer, and leave `shutter_samples` alone: the engine then takes 1 to 16 samples as the motion needs. For the long fast moves `--shutter-range FROM..TO:6` halves the time, and nobody sees it (42 dB against 16 samples).

Then look at a sheet of the finished file, not of the stills.

## 7. Hand over

Show the video, name the numbers and their sources, and say what you couldn't judge: nobody has heard it yet. The person posts it themselves. Films, voices and fonts stay out of git; the source is enough to make them again.

## What is ours

Our own jokes, pictures, music and words. The originals are for study: no shot, logo, sound or line of theirs. No card text or card pictures. The end card says "Unofficial fan project".
