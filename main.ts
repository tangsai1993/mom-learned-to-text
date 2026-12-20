// Mom just learned to text: the one-liner.
// Pure Node entrypoint: writes the line to entry.txt in the
// output directory the grader provides, and prints it too.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const greeting = "HI SWEETIE IT'S MOM. THE PHONE SAYS YOU'RE TYPING.";
const signoff = "TAKE YOUR TIME. LOVE, MOM (SENT FROM MY PHONE)";
const line = greeting + " " + signoff;

// Fall back to the current directory for local runs.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
