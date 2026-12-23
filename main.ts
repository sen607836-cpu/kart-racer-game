// Turbo Tumble GP — packaging entry for the make.fun grader (Node 22+).
//
// `node main.ts` stages this entry into the output directory (/output,
// or $MAKEFUN_OUTPUT_DIR for a local dry run):
//   game/         the playable static files, exactly as authored
//   screenshots/  the four stills (first by name is the cover)
//   dossier.json  assembled by the vendored library in vendor/
//
// The caps mirror the bounty gate, so a local run fails in the same
// place the grader would. Exit code 0 means the dossier was written.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 160 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

function stage(from: string, to: string): number {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
  let bytes = 0;
  for (const name of readdirSync(to, { recursive: true }) as string[]) {
    const p = join(to, name);
    if (statSync(p).isFile()) bytes += statSync(p).size;
  }
  return bytes;
}

try {
  if (!existsSync(join(here, 'game', 'index.html'))) {
    throw new Error('game/index.html is missing');
  }
  mkdirSync(out, { recursive: true });
  const gameBytes = stage(join(here, 'game'), join(out, 'game'));
  const shotBytes = stage(join(here, 'screenshots'), join(out, 'screenshots'));
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`staged game (${gameBytes} bytes) + screenshots (${shotBytes} bytes)`);
  console.log(`dossier written to ${join(out, 'dossier.json')}`);
} catch (err) {
  if (err instanceof DossierError) console.error('dossier gate:', err.message);
  else console.error(err);
  process.exit(1);
}
