// THE WORLD TODAY — Thursday, 3 December 2026.
// Entry for make.fun bounty news-image-20261203: one image summing up the
// world's news of 3 December 2026 — Kyiv strikes, Xi–Kim in Beijing, the
// Mauritania boat disaster, Buffett's death, and 23 more stories.
// Writes the pre-rendered front-page image to /output/entry.png.
// Standard library only, no network, deterministic: the same bytes every run.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "assets", "entry.png"), join(outDir, "entry.png"));
