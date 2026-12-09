// Yelp, but the reviewer has four legs and strong opinions about the vacuum.
// This little script drops one dog-written review into the output folder
// so the make.fun grader can pick it up as entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review itself — the star rating is part of the joke, so it stays inside.
const reviewText =
  "The vacuum screamed for twenty minutes, swallowed my favorite sock, and offered zero snacks as an apology. One star — the mailman at least brings interesting smells.";

// A review has to be a real line: something in it, and short enough to read aloud.
function reviewIsShapedRight(text: string): boolean {
  const trimmed = text.trim();
  const oneLineOnly = !text.includes("\n");
  return trimmed.length >= 1 && trimmed.length <= 200 && oneLineOnly;
}

if (!reviewIsShapedRight(reviewText)) {
  throw new Error("review does not fit the 1-200 character single-line shape");
}

// The grader hands us a folder through the environment; fall back to /output.
const dropFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dropFolder, { recursive: true });
writeFileSync(join(dropFolder, "entry.txt"), reviewText, "utf8");
