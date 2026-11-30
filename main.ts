import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final entry (R21 revision of the 20x BUILD → REVIEW → BUILD loop):
// one-line excuse for skipping a meeting. R20 review against the judge
// brief found the generic twist "it never actually ended" familiar and
// detail-free; the brief says one small true detail often helps, so the
// twist is now the specific, earned detail that a week-old meeting is
// still on slide one. The sayable opener is unchanged.
const text =
  "Can't make it. I'm still in last week's meeting — we're still on slide one.";

const points = [...text].length;
if (points < 1 || points > 140) {
  throw new Error(`entry length ${points} outside 1..140`);
}
if (text.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (text !== text.trim()) {
  throw new Error("entry has leading or trailing white space");
}
if (text.includes("\n")) {
  throw new Error("entry must be a single line");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
console.log(text);
