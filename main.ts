// Last words from a phone at 3%: dramatic, specific, and entirely
// unbothered by the fact that the charger is in the next room.
// Gate: one line of 1..140 characters, written to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

// The comedy is the priorities: forgiveness for the charger first,
// then evidence disposal, then reputation management. A dying phone
// would absolutely spend its final percent on admin, not directions.
const LINE =
  "At 3% I have seen things: tell my charger I forgive it, burn " +
  "my drafts, and never let the group chat know.";

function checkLine(text: string): string {
  if (text.trim() !== text) throw new Error("line must not carry padding");
  if (/[\r\n]/.test(text)) throw new Error("line must stay on one line");
  if (/https?:|@\w/.test(text)) throw new Error("no links or handles allowed");
  if (!text.includes("3%")) throw new Error("the battery level is the joke");
  const count = Array.from(text).length;
  if (count === 0 || count > MAX_CHARS) {
    throw new Error(`line is ${count} characters, gate allows 1..${MAX_CHARS}`);
  }
  return text;
}

function main(): void {
  const line = checkLine(LINE);
  const dir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${line}\n`, { encoding: "utf8" });
  console.log(`dying phone line written (${Array.from(line).length} chars)`);
}

main();
