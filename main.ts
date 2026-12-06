import { mkdirSync, writeFileSync } from "node:fs";

// One sharp turn: the "agentic" label rebrands a loop, it does not hire anyone.
const entry =
  "Calling it agentic doesn't turn a for-loop with a login screen into a coworker.";

if (entry.trim().length === 0 || [...entry].length > 160) {
  throw new Error("entry must be 1-160 characters and not only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
