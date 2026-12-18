// The cat's one-line resignation letter: a formal effective-immediately
// opening, the 5 AM yowling reframed as two weeks' notice, and a twist —
// the final paycheck goes to the sunny windowsill, not a bank account.
// Gate: 1 to 200 characters, at most 25 words; this line is 138 characters
// and 24 words, verified by running main.ts twice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Effective immediately, I resign as your cat. My 5 AM yowling was my two weeks' notice; please forward my paycheck to the sunny windowsill.";

const charLimit = 200;
const wordLimit = 25;
const chars = [...line].length;
const words = line.trim().split(/\s+/).length;
if (chars < 1 || chars > charLimit) {
  throw new Error(`line is ${chars} characters; the gate allows 1 to ${charLimit}`);
}
if (words > wordLimit) {
  throw new Error(`line is ${words} words; the task allows at most ${wordLimit}`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line, "utf8");
console.log(line);
console.error(`entry.txt: ${chars} characters, ${words} words`);
