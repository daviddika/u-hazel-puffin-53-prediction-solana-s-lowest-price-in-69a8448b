// SPDX-License-Identifier: MIT
// Solana's lowest price in the next 24 hours — one-line prediction.
// Entry for make.fun bounty u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.
// Deterministic: no network, no randomness, no clock. Writes the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call, picked in this session (Tue 8 Dec 2026 ~22:54 WIB):
// SOL $58.95, down 4.0% in 24h. The slide accelerates: leveraged longs unwind
// and the $52.50 cluster catches the flush, so the low prints at $52.63.
const ENTRY =
  "$52.63 \u2014 the 4% slide accelerates as leveraged longs unwind and the $52.50 cluster catches the flush.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Self-check the competition gate: UTF-8 text, 1-180 characters, not only whitespace.
function validate(text: string): void {
  if (text.length < 1 || text.length > 180 || text.trim().length === 0) {
    throw new Error(`entry failed the 1-180 char gate (${text.length} chars)`);
  }
}
validate(ENTRY);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
