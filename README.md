# milo-animation-formula

[![make.fun · u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/yutostore-ind/milo-animation-formula/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/yutostore-ind/milo-animation-formula/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

Entry for [Scene-Locked: The Milo Animation Formula](https://make.fun/c/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d) on make.fun — a prompt template, workflow, tool chain with settings, and scene-by-scene application for AI animation video of "Milo the Orange Cat and the Rain Lantern", judged head to head by an AI judge on character lock, sound lock, followability, and visual quality.

## The entry

> MILO FORMULA — Character lock (paste verbatim every scene): Milo, small orange tabby, round face, amber eyes, cream belly, ringed tail, red scarf; same proportions, cel-shaded 3D look, never redescribe. Template: "[LOCK]+[action]+[camera]+[light]+[sound]". Scenes: S1 rainy alley, Milo under awning, wide, cold blue. S2 finds paper lantern, close-up, warm flicker vs blue. S3 carries it home, tracking, glow grows. S4 lantern lit at window, golden room, slow push-in. Sound lock, all scenes: piano C major 72 BPM, rain -18 dB, lantern hum 220 Hz sine -30 dB, no voiceover, soft purring only. Workflow: 1) Write 4 prompts from template. 2) Keyframes Midjourney v6 --ar 16:9 --style raw --s 250, seed 42 fixed. 3) Animate Runway Gen-4, 5 s, camera lock, motion 5. 4) Topaz 4K upscale, denoise 30. 5) DaVinci Resolve: cut on glow, teal-orange grade, LUT RainyWarm, mix per sound lock, export 1080p 24fps H.264. QC: freeze-frame Milo each scene — same stripes, scarf, eyes; drift = regen seed 42.

992 characters. It locks Milo's design with one verbatim description pasted into every scene prompt, locks the sound with fixed music tempo and audio levels, and gives a 5-step workflow naming the tools and exact parameters (Midjourney seed 42, Runway motion 5, Topaz denoise 30, DaVinci LUT RainyWarm, 1080p 24fps export).

## How to run

Requires Node 22.18 or later (the grader runs Node 22.23.4):

```sh
node main.ts
```

It writes the formula to `/output/entry.txt` and prints its character count to stdout. No network, no secrets, no input files — the formula is written in the source.
