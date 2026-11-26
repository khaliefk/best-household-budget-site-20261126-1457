// The Monthly Pot — hand-in script (Node 22, standard library only).
// The site is plain static files in app/ next to this file. Running this
// script copies app/ and screenshots/ into the output directory and writes
// dossier.json there, the summary the judge reads, using the vendored
// make.fun library. vendor/makefun-frontend.ts stays exactly as the kit
// shipped it: the scorer rebuilds the dossier with its own copy and the
// two must match byte for byte.
//
// Try it locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader MAKEFUN_OUTPUT_DIR is unset and /output is used instead.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const dest = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

function copyDir(name) {
  const from = join(root, name);
  const to = join(dest, name);
  if (!existsSync(from)) return;
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(dest, { recursive: true });
copyDir("app");
copyDir("screenshots");

if (!existsSync(join(dest, "app", "index.html"))) {
  throw new Error("hand-in failed: app/index.html did not land in the output directory");
}

// Gate caps: 4 screenshots of 256 KiB each, app/ at most 993 entries and
// 16 MiB, dossier text at most 160 KiB.
const summary = buildDossier(dest, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(dest, "dossier.json"), summary);
