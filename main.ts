import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A dog reviews the vacuum: a terrifying sock-eating monster that
// somehow still earns five stars, because dog logic always wins.
function dogLine(): string {
  return "The vacuum ate my favorite sock, screamed at me for twenty minutes, and smelled like the couch. Five stars — I nap on it now. ★★★★★";
}

const line = dogLine();
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("entry line must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
