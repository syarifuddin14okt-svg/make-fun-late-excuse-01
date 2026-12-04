// late-excuse-01 — make.fun entry for
// "Funniest Late Excuse: One Sentence, Judged"
// (u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c).
//
// Writes one funny excuse for arriving late to a meeting to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). No network,
// no model call, no randomness: the same line on every run.
//
// The line (revised): the same appliance-uprising premise, but the
// punchline now lands on the speaker losing the argument — "its case
// was stronger than mine" pays off the lawyer setup instead of merely
// restating that he was stuck, and "gained" is punchier than
// "achieved". Shorter setup, sharper twist, same spoken rhythm.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — my toaster gained sentience at 8:04, demanded a lawyer, and honestly, its case was stronger than mine.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > 199) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-199 gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
