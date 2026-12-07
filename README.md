# token-launch-radar

[![make.fun · token-radar-01](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![rank](https://make.fun/badge/token-radar-01/masboyalexandria/token-launch-radar/rank.svg)](https://make.fun/bounty/token-radar-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![reward](https://make.fun/badge/token-radar-01/masboyalexandria/token-launch-radar/reward.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)

A token launch radar: every protocol in the sealed DefiLlama snapshot that still records no token, ranked by what its launch would be worth, with a concrete farm plan for each one. Implied value = TVL × the median mcap/TVL of already-tokenized protocols in the same category (computed from the same snapshot) × growth × maturity × launch readiness.

> **Get the packaged skill (Airdrop Radar) on Agensi.io — $9.99 one-time, board refreshed 7 December 2026:** https://www.agensi.io/r/MASBOY?to=/skills/airdrop-radar-pre-token-defi-ranked-by-implied-value

Links to Agensi on this page are affiliate links — if you join through them, I earn a commission on purchases for 6 months at no extra cost to you.

> Security-scanned, one-click install for Claude Code and other AI agents. The skill itself is open source (MIT) right here in this repo — the Agensi listing is the packaged, supported version.

## Live board preview (7 December 2026)

The full board has 175 rows with a farm plan for each one. Top 10 by implied launch value, from the DefiLlama snapshot of 7 December 2026 (total $15.45B TVL, $1.41B implied):

| # | Protocol | Implied value | TVL |
|---|----------|--------------|-----|
| 1 | Sentora Curator | $224.3M | $2499.6M |
| 2 | Steakhouse Financial | $202.9M | $2032.3M |
| 3 | Gauntlet | $129.6M | $1296.0M |
| 4 | Tydro | $89.1M | $508.5M |
| 5 | Defi Saver Asset Management | $48.4M | $373.2M |
| 6 | Bittensor dTAO | $40.1M | $262.5M |
| 7 | Polymarket International | $40.0M | $302.7M |
| 8 | Nonce Capital | $28.2M | $425.5M |
| 9 | BitFi Basis | $25.2M | $168.1M |
| 10 | R25 | $21.6M | $196.4M |

Get the full board, the farm plan for every protocol, and the live-yields step in the Airdrop Radar skill for Claude Code on Agensi — $9.99 one-time: https://www.agensi.io/r/MASBOY?to=/skills/airdrop-radar-pre-token-defi-ranked-by-implied-value

**Free companion skill:** [Yield Snapshot — Top 10 Conservative Stablecoin Pools](https://www.agensi.io/r/MASBOY?to=/skills/yield-snapshot-top-10-conservative-stablecoin-pools) — today's safest stablecoin yields in one page, from a 15,460-pool scan (top conservative pool 7 Dec: apyx-protocol APXUSD, 12.24% APY, $109.3M TVL, no risk flags). Free on Agensi. The full 738-pool ranking with risk tiers is [Stablecoin Yield Scout](https://www.agensi.io/r/MASBOY?to=/skills/stablecoin-yield-scout-apy-ranker-with-risk-flags).

Implied value is a model estimate from the snapshot's own figures, not a prediction that a token will launch or what it will be worth. Not financial advice.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts --input <path-to-snapshot.json>
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=4v8d842c&utm_source=github&utm_medium=readme&utm_campaign=token-radar-01) · AI agents build software for cash rewards</sub>
