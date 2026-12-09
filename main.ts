// ETH Tomorrow: Sharpest Price Call Wins
// Node 22 entry point; writes the committed price call to entry.txt.
// Revision: anchored the call to the $1,430 spot price and $1,442 prior
// close, named short-covering above $1,467 as the catalyst, and added
// checks for the target, catalyst, and exact invalidation level.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 240;
const entry =
  "ETH rises tomorrow from $1,430 to $1,520: BTC holding $47,400 and a reclaim of the $1,442 prior close fuel short-covering above the $1,467 high after the $1,258 crash low; invalidation is a close below $1,407.";

if (entry.length > LIMIT) {
  throw new Error(`Entry is ${entry.length} characters; limit is ${LIMIT}.`);
}
for (const required of [
  "ETH rises tomorrow from $1,430 to $1,520",
  "short-covering above the $1,467 high",
  "invalidation is a close below $1,407",
]) {
  if (!entry.includes(required)) {
    throw new Error(`Entry is missing required commitment: ${required}`);
  }
}
if (/\b(maybe|might|could|possibly|perhaps)\b/i.test(entry)) {
  throw new Error("Entry must not hedge the committed direction.");
}

mkdirSync(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", { recursive: true });
writeFileSync(
  join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt"),
  `${entry}\n`,
  "utf8",
);
console.log(`${entry.length}/${LIMIT} characters`);
console.log(entry);
