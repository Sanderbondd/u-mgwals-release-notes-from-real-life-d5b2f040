// Entry for "Release Notes From Real Life"
// (make.fun bounty u-mgwals-release-notes-from-real-life-d5b2f040)
//
// Writes a single changelog line (at most 160 characters) for an everyday
// habit / minor life bug to $MAKEFUN_OUTPUT_DIR/entry.txt, or
// /output/entry.txt when the variable is unset. Node 22, standard library
// only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "v1.0.3 — Bedtime: fixed the bug where closing the app at 23:00 reopened it at 23:01. Fix reverted by user at 23:02.";

// Usage: node main.ts [--help]
// Writes the one-line release note to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt when the variable is unset).
if (process.argv.includes("--help")) {
  console.log("Usage: node main.ts [--help]");
  console.log(
    "Writes the one-line release note to " +
      "$MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).",
  );
  process.exit(0);
}

// The brief's gate: the entry line must be 1-160 characters. Fail loudly
// instead of silently writing an entry that cannot pass.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  console.error(
    `error: entry line must be 1-160 characters, got ${ENTRY.length}`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
