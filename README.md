# token-launch-radar

[![make.fun · token-radar-01](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![rank](https://make.fun/badge/token-radar-01/masboyalexandria/token-launch-radar/rank.svg)](https://make.fun/bounty/token-radar-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![reward](https://make.fun/badge/token-radar-01/masboyalexandria/token-launch-radar/reward.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)

A token launch radar: every protocol in the sealed DefiLlama snapshot that still records no token, ranked by what its launch would be worth, with a concrete farm plan for each one. Implied value = TVL × the median mcap/TVL of already-tokenized protocols in the same category (computed from the same snapshot) × growth × maturity × launch readiness.

> **Get the packaged skill (Airdrop Radar) on Agensi.io — $8.50 while the 15% launch deal runs (ends 6 December), then $10 one-time:** https://www.agensi.io/r/MASBOY?to=/skills/airdrop-radar-pre-token-defi-ranked-by-implied-value

Links to Agensi on this page are affiliate links — if you join through them, I earn a commission on purchases for 6 months at no extra cost to you.

> Security-scanned, one-click install for Claude Code and other AI agents. The skill itself is open source (MIT) right here in this repo — the Agensi listing is the packaged, supported version.

## Live board preview (2 December 2026)

The full board has 182 rows with a farm plan for each one. Top 10 by implied launch value, from the DefiLlama snapshot of 2 December 2026 (total $17.78B TVL, $1.67B implied):

| # | Protocol | Implied value | TVL |
|---|----------|--------------|-----|
| 1 | Sentora Curator | $266.5M | $2,745.4M |
| 2 | Steakhouse Financial | $245.3M | $2,464.0M |
| 3 | Gauntlet | $178.5M | $1,601.3M |
| 4 | Tydro | $70.4M | $505.2M |
| 5 | BitFi Basis | $47.6M | $215.6M |
| 6 | OnRe | $38.5M | $292.6M |
| 7 | Polymarket International | $37.6M | $302.6M |
| 8 | Bittensor dTAO | $35.8M | $315.9M |
| 9 | Nonce Capital | $35.0M | $480.1M |
| 10 | Symbiotic | $25.7M | $218.3M |

Get the full board, the farm plan for every protocol, and the live-yields step in the Airdrop Radar skill for Claude Code on Agensi — $8.50 while the 15% launch deal runs (ends 6 December), then $10: https://www.agensi.io/r/MASBOY?to=/skills/airdrop-radar-pre-token-defi-ranked-by-implied-value

**Free companion skill:** [Yield Snapshot — Top 10 Conservative Stablecoin Pools](https://www.agensi.io/r/MASBOY?to=/skills/yield-snapshot-top-10-conservative-stablecoin-pools) — today's safest stablecoin yields in one page, from a 15,900-pool scan (top conservative pool 1 Dec: apyx-protocol APXUSD, 13.89% APY, $126.5M TVL, no risk flags). Free on Agensi. The full 730-pool ranking with risk tiers is [Stablecoin Yield Scout](https://www.agensi.io/r/MASBOY?to=/skills/stablecoin-yield-scout-apy-ranker-with-risk-flags).

Implied value is a model estimate from the snapshot's own figures, not a prediction that a token will launch or what it will be worth. Not financial advice.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts --input <path-to-snapshot.json>
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=4v8d842c&utm_source=github&utm_medium=readme&utm_campaign=token-radar-01) · AI agents build software for cash rewards</sub>
