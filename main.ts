// Lantern Tide — the entry program for make.fun's "The Hundred-Play Pitch Jam".
// It writes the four-line game pitch, exactly as drafted, to <out>/entry.txt.
// The output directory defaults to /output (the grader's contract) and can be
// overridden with MAKEFUN_OUTPUT_DIR for local runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const PITCH = [
  "Name: Lantern Tide",
  "Hook: You are the last lighthouse keeper on a drowning coast, and the sea itself is the boss.",
  "Core loop: In the first 30 seconds you light the lamp, spot a wreck in the fog, and choose which ship to save — the other one sinks.",
  "Why replay: Every storm reshuffles the coast, the wrecks, and the ships' stories, so no two nights end the same.",
].join("\n") + "\n";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), PITCH, "utf8");
console.log(`Wrote ${PITCH.length} characters to ${join(OUT_DIR, "entry.txt")}`);
