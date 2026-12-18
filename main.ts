// ECHO VAULT — grader entrypoint.
//
// The whole game is one static page (game/index.html) plus four staged
// screenshots. This program stages both into the output directory the
// grader names, then asks the kit's dossier builder to describe them.
// Every path is anchored to this file's own URL, never to the process
// working directory, so the entry runs the same from any folder.

import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const payload = ["game", "screenshots"] as const;

// Start from a clean slate: a stale screenshot from an earlier run must
// never leak into the dossier the judges read.
for (const name of payload) {
  rmSync(join(target, name), { recursive: true, force: true });
}
mkdirSync(target, { recursive: true });
for (const name of payload) {
  cpSync(join(root, name), join(target, name), { recursive: true });
}

// Intake caps for this competition: at most four screenshots, each at
// most 256 KiB, and a bounded amount of dossier text.
const limits = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 50_331_648,
};

const dossier = buildDossier(target, limits);
writeFileSync(join(target, "dossier.json"), dossier);
console.log(
  `ECHO VAULT ready in ${target} — game, screenshots, ` +
    `dossier.json at ${dossier.length} bytes.`,
);
