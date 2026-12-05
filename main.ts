// Bitcoin Price Tomorrow: One Number, One Reason
// make.fun competition: u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f
//
// Call: Binance BTC/USDT daily close at 00:00 UTC on 2026-12-07
// (the 6 December daily candle). Researched 2026-12-05 ~16:25 UTC:
// BTC ~$42,494 on Binance after crashing to ~$42,000 on 4 Dec and
// retesting ~$41,034 on 5 Dec, following the 2 Dec NSA/CISA/ONCD
// post-quantum cryptography warning, ~$3.7B of liquidations and
// Fear & Greed at 9. The bounce to the $45,500 Dec-4 close failed
// and price rolled back under it, so the call is a modest further
// drift down: a weekend retest of the crash low, settling just
// below the $42,000 level.
//
// Node v24 native TypeScript, stdlib only. No network at run time:
// the call is baked in from the research above.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One exact price, one sentence of reasoning. No other dollar
// figures anywhere in the text, so the entry holds exactly one price.
const ENTRY = [
  "$41,800",
  "The post-quantum flash-crash flush wiped out billions in leveraged longs and left BTC pinned below Friday's close, so thin weekend flows retest the crash low and settle at this level.",
].join("\n");

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function fail(message: string): never {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

// Guard: the gate requires UTF-8 text of 1-280 chars, exactly one
// price, and at most two sentences of reasoning. Fail loudly otherwise.
const priceMatches = ENTRY.match(/\$\d[\d,]*/g) ?? [];
if (priceMatches.length !== 1) {
  fail(`expected exactly one price in entry, found ${priceMatches.length}`);
}
if (ENTRY.length < 1 || ENTRY.length > 280) {
  fail(`entry length ${ENTRY.length} chars is outside the 1-280 gate`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is only whitespace");
}
const sentenceEnders = (ENTRY.match(/[.!?]/g) ?? []).length;
if (sentenceEnders > 2) {
  fail(`entry has ${sentenceEnders} sentence terminators, max 2 allowed`);
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read-back verification: the file on disk must be byte-identical
// to the guarded entry text, or the run has failed.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ENTRY) {
  fail("read-back mismatch: file on disk differs from entry text");
}
console.log(`Wrote ${ENTRY.length} chars to ${OUTPUT_PATH} (read-back verified)`);
