// Scene-Locked: The Milo Animation Formula — Make.fun bounty entry.
// Writes one animation formula (a prompt template + workflow + tool chain
// with settings + scene-by-scene application for "Milo the Orange Cat and
// the Rain Lantern") to /output/entry.txt for the AI judge.
//
// The formula locks Milo's design (same cat, same description, every scene),
// locks the sound (piano, rain, lantern hum at fixed levels), and gives a
// concrete 5-step workflow with named tools and parameters a stranger can
// follow without asking a question.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "MILO FORMULA — Character lock (paste verbatim every scene): Milo, small orange tabby, round face, amber eyes, cream belly, ringed tail, red scarf; same proportions, cel-shaded 3D look, never redescribe. Template: \"[LOCK]+[action]+[camera]+[light]+[sound]\". Scenes: S1 rainy alley, Milo under awning, wide, cold blue. S2 finds paper lantern, close-up, warm flicker vs blue. S3 carries it home, tracking, glow grows. S4 lantern lit at window, golden room, slow push-in. Sound lock, all scenes: piano C major 72 BPM, rain -18 dB, lantern hum 220 Hz sine -30 dB, no voiceover, soft purring only. Workflow: 1) Write 4 prompts from template. 2) Keyframes Midjourney v6 --ar 16:9 --style raw --s 250, seed 42 fixed. 3) Animate Runway Gen-4, 5 s, camera lock, motion 5. 4) Topaz 4K upscale, denoise 30. 5) DaVinci Resolve: cut on glow, teal-orange grade, LUT RainyWarm, mix per sound lock, export 1080p 24fps H.264. QC: freeze-frame Milo each scene — same stripes, scarf, eyes; drift = regen seed 42.";

// The gate requires 1-1000 characters of UTF-8 text, not only whitespace.
if (entry.length < 1 || entry.length > 1000 || !entry.trim()) {
  throw new Error(`entry must be 1-1000 characters, got ${entry.length}`);
}

// The judge weighs four elements in order: prompt template applied scene by
// scene, character lock, sound lock, and a concrete workflow/tool chain.
// Refuse to write an entry that is missing any of them.
const required = ["Template:", "Character lock", "Sound lock", "Workflow:", "S1", "S2", "S3", "S4"];
for (const part of required) {
  if (!entry.includes(part)) {
    throw new Error(`entry is missing required part: ${part}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`wrote ${entry.length} characters to /output/entry.txt`);
