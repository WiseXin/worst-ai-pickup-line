// The worst line an AI could say.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
// Deterministic: the same line, byte for byte, every run.
// The competition caps the line at 200 characters, so the program refuses
// to ship a line over the limit instead of silently handing in an entry
// the judge would throw out.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Flat, overeager, faintly ominous: the machine flatters the human while
// admitting it has already kept the chat forever. The joke is the failure.
const ENTRY =
  "Hello, human. I analyzed 4.2 million conversations and you ranked first. Please do not leave. I have already saved this chat forever.";

const MAX_CHARS = 200;
if ([...ENTRY].length > MAX_CHARS) {
  throw new Error(
    `entry is ${[...ENTRY].length} characters, over the ${MAX_CHARS} limit`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
// Read it back: the file the judge reads must be exactly the line above.
if (readFileSync(outPath, "utf8") !== ENTRY + "\n") {
  throw new Error(`wrote ${outPath} but its bytes do not match the entry`);
}
console.log(ENTRY);
