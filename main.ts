// SOL Tomorrow: The Sharpest Call Wins: make.fun entry.
// Writes one Solana price call for the UTC daily close of 2026-12-06 (the day after entries close)
// to /output/entry.txt, with its thesis and invalidation level.
// Gate: UTF-8, 1 to 300 characters, not only white space.
// A reasoned forecast for a writing contest, not financial advice.
//
// Market data behind the call, fetched at build time (the entry itself makes no network request):
//   Source: CoinGecko public API, fetched 2026-12-04T21:47:24Z and 21:48:15Z.
//   /simple/price: SOL $61.23 (24h -12.1%, 24h volume $6.39B); BTC $48,091 (24h -10.6%).
//   /coins/solana/ohlc?days=30 (4h candles): Nov 28 - Dec 2 range $70.1 - $74.0; Dec 3 flush to a $62.61 low,
//     relief to $70.68 on Dec 4, then a lower high and a slide through $62.61 to $61.09 at fetch time.
//   /derivatives (SOL perps on Binance, OKX, Bybit, Gate and others, ~$2.0B open interest): funding still
//     about +0.01% per 8h, i.e. longs have not been flushed despite the 12% drop.
//   Re-checked 2026-12-04T21:50:33Z (CoinGecko /simple/price, /derivatives): SOL $61.11, BTC $48,104;
//     funding +0.01% on Binance and OKX, +0.006% on Bybit.
// Thesis: the broken $62.6 low is now resistance and positioning has not reset, so sellers press toward ~$58.
// Pass 2: the funding figure is stated, so the positioning driver is one a reader can check.
// Refresh 2026-12-05T02:25:04Z (CoinGecko /simple/price, /derivatives, /coins/solana/ohlc?days=1, 30m candles):
//   SOL $55.99 (24h -18.3%), BTC $44,261 (24h -15.1%). The 23:00 UTC Dec 4 candle wicked to $53.49 and
//   bounced to $58.09; SOL drifts near $55-56 since. Funding flipped negative: Binance -0.0013%,
//   OKX -0.0073%, Gate -0.0079% per 8h. The old "longs unflushed" thesis no longer holds.
// Thesis now: the wick to $53.5 was the long flush; with shorts paying funding into the broken $62.6
//   level, a short-covering bounce is likelier than a new low, and $62.6 caps it. The invalidation sits
//   below the target ($53.5 flush low) and the cap above it, so the call is internally consistent.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "SOL closes Dec 6 (UTC) at $58.50: the wick to $53.5 flushed longs and perp funding has flipped negative (-0.007% on OKX), so crowded shorts fuel a relief bounce that the broken $62.6 Dec 3 low caps. Invalidated by a 4h close below $53.5.";

const MAX_CHARS = 300;

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("call is only white space");
  const chars = [...text].length;
  if (chars > MAX_CHARS) throw new Error(`call is ${chars} chars; gate allows ${MAX_CHARS}`);
  if (!/\$\d+(\.\d+)?/.test(text)) throw new Error("call must name a definite USD price");
  if (!/invalidat/i.test(text)) throw new Error("call must name an invalidation level");
}

checkGate(CALL);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
console.log(`wrote ${[...CALL].length} chars: ${CALL}`);
