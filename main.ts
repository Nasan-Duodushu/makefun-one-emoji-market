// One Emoji for the Market Today — one emoji only, no words. The market
// today (2026-12-05): Bitcoin -14% on the day, $3.8B liquidations, ETH
// -15%, a bloodbath across the board. The single glyph that says it
// at a glance, picked for today and no other day: blood.
import * as fs from "node:fs";

const EMOJI = "🩸";

// Picked for today, not any day: the market bled — BTC -14%, $3.8B
// liquidations — so the glyph must be one of the bloodbath set.
const BLOODBATH = ["🩸", "📉", "🪦"];
if (!BLOODBATH.includes(EMOJI)) {
  throw new Error("entry must be a glyph picked for today's market");
}

try {
  const points = [...EMOJI];
  if (points.length !== 1) throw new Error("entry must be exactly one emoji");
  if (/[A-Za-z0-9]/.test(EMOJI)) throw new Error("entry must carry no words");
  if (EMOJI.trim() !== EMOJI) throw new Error("entry must be one trimmed glyph");
} catch (err) {
  throw new Error(`gate failed: ${(err as Error).message}`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", EMOJI, "utf8");
console.log(`wrote 1 emoji to /output/entry.txt`);
