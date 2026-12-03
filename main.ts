// Planet Earth v2.0 Patch Notes — make.fun entry.
// Writes the single patch-note line to entry.txt in the harness output dir.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Regression: microplastics from an earlier release now ship in every subsystem, including the users' bloodstream.";

// Gate: entry.txt must be 1-180 UTF-8 chars; this line is 112.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
