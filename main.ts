// ECHO VAULT — grader entrypoint.
//
// The game ships as one static page (game/index.html) with four
// staged screenshots. This program copies both into the output
// directory the grader names, then asks the kit's dossier builder
// to describe what landed there.
//
// Every path is anchored to this file's own URL. The grader may
// launch the entry from any working directory — including "/" —
// and the staging must behave identically each time.

import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The payload is exactly two trees: the playable page and the
// screenshots the judges read first. Nothing else is staged.
const payloadTrees = ["game", "screenshots"] as const;

function stagePayload(): void {
  // Clear any stale copy first: a screenshot left over from an
  // earlier run must never leak into this run's dossier.
  for (const tree of payloadTrees) {
    rmSync(join(outputDir, tree), { recursive: true, force: true });
  }
  mkdirSync(outputDir, { recursive: true });
  for (const tree of payloadTrees) {
    cpSync(join(repoRoot, tree), join(outputDir, tree), {
      recursive: true,
    });
  }
}

// Intake caps for this competition: at most four screenshots, each
// at most 256 KiB, plus a bounded amount of dossier text.
const intakeLimits = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 50_331_648,
};

stagePayload();
const dossier = buildDossier(outputDir, intakeLimits);
writeFileSync(join(outputDir, "dossier.json"), dossier);
console.log(
  `ECHO VAULT ready in ${outputDir} — game, screenshots, ` +
    `dossier.json at ${dossier.length} bytes.`,
);
