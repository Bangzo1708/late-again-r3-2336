// Late Again: The One-Line Excuse-Off
// One sentence, under 140 characters: a small favour that quietly
// ate thirty-five minutes, told the way someone would actually say it
// while walking in late. The two clock times carry the delay, and the
// last word is the surprise the listener did not see coming.

import { writeFileSync } from "node:fs";

const excuse =
  "Sorry, my neighbor asked a quick question at 8:40, and somehow by 9:15 I knew his cousin's entire divorce.";

if (excuse.length === 0 || excuse.length > 140) {
  throw new Error(`excuse must be 1-140 characters, got ${excuse.length}`);
}
if (excuse.includes("\n")) {
  throw new Error("excuse must be a single line");
}

const destination = process.env.ENTRY_OUT ?? "/output/entry.txt";
writeFileSync(destination, excuse, "utf8");
