// Twin Scenes — entry program.
//
// Copies the static game (game/) and the screenshots into the output
// directory and writes dossier.json there. The screenshots are also kept
// embedded in screenshots-data.ts, so this still works from a checkout
// that has no screenshots/ folder: the embedded copies are written out
// instead. Runs with plain `node main.ts` (Node 22), no install step.

import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";
import { SCREENSHOTS } from "./screenshots-data.ts";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = existsSync("/output") ? "/output" : join(here, "output");

function copyTree(from: string, to: string): number {
  mkdirSync(to, { recursive: true });
  let count = 0;
  for (const name of readdirSync(from)) {
    const src = join(from, name);
    const dst = join(to, name);
    if (statSync(src).isDirectory()) {
      count += copyTree(src, dst);
    } else {
      copyFileSync(src, dst);
      count += 1;
    }
  }
  return count;
}

const gameFiles = copyTree(join(here, "game"), join(outDir, "game"));

const shotsOut = join(outDir, "screenshots");
mkdirSync(shotsOut, { recursive: true });
const shotsSrc = join(here, "screenshots");
const onDisk = existsSync(shotsSrc)
  ? readdirSync(shotsSrc).filter((name) => /\.(png|jpe?g)$/i.test(name)).sort()
  : [];

if (onDisk.length > 0) {
  for (const name of onDisk) copyFileSync(join(shotsSrc, name), join(shotsOut, name));
} else {
  // No screenshots/ folder in this copy — restore them from the embedded data.
  for (const shot of SCREENSHOTS) {
    writeFileSync(join(shotsOut, shot.name), Buffer.from(shot.data, "base64"));
  }
}

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, "dossier.json"), dossier);

console.log(
  `Twin Scenes: ${gameFiles} game file(s), ${Math.max(onDisk.length, SCREENSHOTS.length)} screenshot(s), ` +
    `dossier.json (${dossier.length} bytes) written to ${outDir}`,
);
