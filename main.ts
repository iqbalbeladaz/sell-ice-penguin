// sell-ice-penguin: writes one line that sells ice to a penguin to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, standard library only, no network, fully deterministic.
//
// The line: a luxury-status pitch. It opens by naming the absurd premise
// out loud — the penguin is already standing on free ice — then reframes
// this one cube as scarce, certified, single-origin Antarctic, so the sale
// is not about cold (the penguin has plenty) but about status: the only ice
// in Antarctica worth envying. "Limited-edition" adds the scarcity push
// that closes the sale. No snow, cold or fish joke; one concrete scene,
// one sharp turn, nothing wasted.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUT = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");

const TEXT =
  "Forget the free ice under your feet \u2014 this cube is limited-edition, " +
  "hand-chipped, single-origin Antarctic, and it comes with a certificate " +
  "your whole colony will envy by breakfast.";

// The gate requires 1-199 Unicode code points, not only whitespace, and
// the brief asks for one line: fail loudly here rather than shipping an
// entry the scorer refuses.
const length = [...TEXT].length;
if (length < 1 || length > 199 || TEXT.trim().length === 0) {
  throw new Error(`entry text is ${length} characters, outside 1-199`);
}
if (/\r|\n/.test(TEXT)) {
  throw new Error("entry text must be a single line");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, TEXT, "utf8");

// Read back what was written and refuse a partial or altered write: the
// gate scores exactly these bytes, so a silent mismatch must fail here.
if (readFileSync(OUT, "utf8") !== TEXT) {
  throw new Error("entry.txt read-back does not match the entry text");
}
