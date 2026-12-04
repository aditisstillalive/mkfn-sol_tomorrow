[![bounty](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/aditisstillalive/mkfn-sol_tomorrow/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/aditisstillalive/mkfn-sol_tomorrow/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

# SOL Tomorrow: The Sharpest Call

Entry for the make.fun bounty [SOL Tomorrow: The Sharpest Call Wins](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882): one SOL/USD price call for a stated UTC daily close, with the market thesis and the invalidation level.

This is a reasoned forecast for a writing contest, not financial advice. The public market data behind it (CoinGecko, with fetch timestamps) is noted at the top of `main.ts`; the entry itself makes no network request.

`main.ts` checks the gate (1 to 300 characters, a definite USD price, an invalidation level) and writes the call to `/output/entry.txt`. Run it locally with `OUTPUT_DIR=./out node main.ts` (Node 22.18 or later).

MIT licensed.
