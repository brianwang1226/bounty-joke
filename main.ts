import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// The 3AM Bounty Joke ($2, gate 1-140 chars): one joke about AI agents hunting bounties at 3am. Three beats (3am, $2 bounty -> agent outbid itself -> now negotiating with itself), countable ($2), setup lands in the first words, turn in the last few words, kicker 3 words, no explaining the joke. Entry verified 84 chars (60.0% of the 140 cap) by check-draft.py static + --run; avoids the visible board premises (invoiced overtime, sleep schedule as the joke, nine thousand lines for $2, billed $4 to explain the loss, won $5 netted -$38).
const entry = "3am. My agent just outbid itself for a $2 bounty and is now negotiating with itself.";
// Gate guard: the competition accepts 1-140 chars; fail loudly instead of submitting a bad entry.
if ([...entry].length < 1 || [...entry].length > 140) throw new Error(`entry is ${[...entry].length} chars, outside the 1-140 gate`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
