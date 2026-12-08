// Solana Lowest Price in the Next 24 Hours — make.fun text entry.
// Writes one specific SOL 24h-low forecast plus concrete reasoning
// to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Price grounding (checked 2026-12-08 ~21:11 WIB via CoinGecko):
// SOL $59.86, down ~1.97% in 24h (24h-ago level ~$61.07). The call
// $57.31 is specific and non-round: below the $58 ledge, above the
// $57.00 round level, so it cannot collide with the obvious picks.
const ENTRY_TEXT =
  "Solana's 24h low: $57.31. The slide from $61.07 broke the $59 shelf; a flush trips stops into the $57.3x pocket before buyers step in. If $59 reclaims, the call is wrong.";

if (!ENTRY_TEXT.trim()) {
  throw new Error("entry text is empty");
}
if (!/\$\d+\.\d{2}/.test(ENTRY_TEXT)) {
  throw new Error("entry text must name one specific dollar price");
}
if (ENTRY_TEXT.length > 180) {
  throw new Error(`entry text too long for the gate: ${ENTRY_TEXT.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_TEXT, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY_TEXT.length} chars)`);
console.log(ENTRY_TEXT);
