// The Apology After the Wrong Fix — entry for make.fun.
// Writes one apology line to /output/entry.txt. The sealed scorer requires
// UTF-8 text of 1 to 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry — I fixed the bug, deployed it proudly, then watched it break everything louder. The bug sends its regards.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line outside the 1-200 character gate: ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
