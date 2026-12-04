// SOL Tomorrow: The Sharpest Call Wins
// make.fun program/v1 entry. Writes one short SOL price call for tomorrow
// (5 Dec 2026) to /output/entry.txt: a concrete forecast range, a market
// thesis with real drivers, and a checkable invalidation level.
//
// Research (4 Dec 2026, ~09:45 UTC, Binance SOL/USDT + CoinGecko):
//   SOL ~$67.50. Dec 3: open $70.56, low $62.35, close $68.76.
//   Dec 4 so far: open $68.77, high $69.90, low $66.59.
//   7-day range $64.45-$73.65; 30-day return about -27%; 7-day about -6%.
//   The bounce off the Dec 3 flush low stalled under $70, so the call
//   fades the bounce: drift lower into Saturday on thin weekend flows.
//   Invalidation is a daily close above $70.90 (above the Dec 4 high
//   and the top of the recent bounce), which would prove buyers regained
//   control instead.

import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST_LOW = "$64.50";
const FORECAST_HIGH = "$66.00";
const TOMORROW = "Dec 5";
const FLUSH_LOW = "$62.35";
const STALL_HIGH = "$69.90";
const INVALIDATION = "$70.90";

const CALL =
  `SOL closes tomorrow (${TOMORROW}) at ${FORECAST_LOW}-${FORECAST_HIGH}: ` +
  `the bounce off the Dec 3 flush low of ${FLUSH_LOW} ` +
  `stalled at ${STALL_HIGH}, and with SOL down 27% in 30 days and thin ` +
  `weekend flows, sellers stay in control into Saturday. ` +
  `A daily close above ${INVALIDATION} invalidates the call.`;

function main(): void {
  const text = CALL.trim();
  // Gate, mirrored locally: UTF-8 text, 1-300 characters, not only whitespace.
  if (text.length < 1 || text.length > 300) {
    throw new Error(`entry length ${text.length} outside 1-300 characters`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  // Count sentences on text with decimal points inside prices removed,
  // so "$64.50" does not split into extra sentences.
  const deDecimaled = text.replace(/\d+\.\d+/g, (m) => m.replace(".", ""));
  const sentences = deDecimaled
    .split(/[.!?]+/)
    .filter((s) => s.trim().length > 0);
  if (sentences.length < 1 || sentences.length > 2) {
    throw new Error(`entry must be 1-2 sentences, got ${sentences.length}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  console.log(`wrote /output/entry.txt (${text.length} chars, ${sentences.length} sentences)`);
}

main();
