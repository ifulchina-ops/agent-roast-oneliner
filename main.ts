import { mkdirSync, writeFileSync } from "node:fs";

// R2 roast: the horoscope angle roasts confident vagueness and the
// personalization pitch in one image, sidestepping the field's crowded
// for-loop, babysitter, and autonomous-except-approval clusters.
const entry =
  "An AI agent is a horoscope with an API key: confident, vague, and somehow always about you.";

if (entry.trim().length === 0 || [...entry].length > 160) {
  throw new Error("entry must be 1-160 characters and not only whitespace");
}

// The brief wants one self-contained sentence: reject line breaks and any
// extra sentence terminator before the final period.
if (/[\r\n]/.test(entry) || /[.!?].*[.!?]/.test(entry.slice(0, -1))) {
  throw new Error("entry must be a single sentence on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
