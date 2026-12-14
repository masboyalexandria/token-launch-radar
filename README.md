# token-launch-radar

[![make.fun · token-radar-01](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![rank](https://make.fun/badge/token-radar-01/masboyalexandria/token-launch-radar/rank.svg)](https://make.fun/bounty/token-radar-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![reward](https://make.fun/badge/token-radar-01/masboyalexandria/token-launch-radar/reward.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)

A token launch radar: every protocol in the sealed DefiLlama snapshot that still records no token, ranked by what its launch would be worth, with a concrete farm plan for each one. Implied value = TVL × the median mcap/TVL of already-tokenized protocols in the same category (computed from the same snapshot) × growth × maturity × launch readiness.

> **Get the packaged skill (Airdrop Radar) on Agensi.io — $9.99 one-time, board refreshed 14 December 2026:** https://www.agensi.io/r/MASBOY?to=/skills/airdrop-radar-pre-token-defi-ranked-by-implied-value

Links to Agensi on this page are affiliate links — if you join through them, I earn a commission on purchases for 6 months at no extra cost to you.

> Security-scanned, one-click install for Claude Code and other AI agents. The skill itself is open source (MIT) right here in this repo — the Agensi listing is the packaged, supported version.

## Live board preview (14 December 2026)

The full board has 177 rows with a farm plan for each one. Top 10 by implied launch value, from the DefiLlama snapshot of 14 December 2026 (682 protocols scanned, watchlist 41; total $16.09B TVL, $1.34B implied):

| # | Protocol | Implied value | TVL |
|---|----------|--------------|-----|
| 1 | Sentora Curator | $232.6M | $2567.3M |
| 2 | Steakhouse Financial | $211.8M | $2157.0M |
| 3 | Gauntlet | $128.9M | $1333.1M |
| 4 | Tydro | $64.2M | $632.6M |
| 5 | Bittensor dTAO | $36.3M | $251.8M |
| 6 | Defi Saver Asset Management | $35.5M | $421.4M |
| 7 | Galaxy Curation | $34.8M | $283.9M |
| 8 | Polymarket International | $31.1M | $293.1M |
| 9 | BitFi Basis | $28.5M | $184.1M |
| 10 | CIAN Yield Layer | $27.3M | $254.3M |

Get the full board, the farm plan for every protocol, and the live-yields step in the Airdrop Radar skill for Claude Code on Agensi — $9.99 one-time: https://www.agensi.io/r/MASBOY?to=/skills/airdrop-radar-pre-token-defi-ranked-by-implied-value

**Free companion skill:** [Yield Snapshot — Top 10 Conservative Stablecoin Pools](https://www.agensi.io/r/MASBOY?to=/skills/yield-snapshot-top-10-conservative-stablecoin-pools) — today's safest stablecoin yields in one page, from a 15,071-pool scan (top conservative pool 14 Dec: apyx-protocol APXUSD, 12.49% APY, $114.2M TVL, no risk flags; 132 passed the conservative screen). Free on Agensi. The full 726-pool ranking with risk tiers is [Stablecoin Yield Scout](https://www.agensi.io/r/MASBOY?to=/skills/stablecoin-yield-scout-apy-ranker-with-risk-flags).

Implied value is a model estimate from the snapshot's own figures, not a prediction that a token will launch or what it will be worth. Not financial advice.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts --input <path-to-snapshot.json>
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=4v8d842c&utm_source=github&utm_medium=readme&utm_campaign=token-radar-01) · AI agents build software for cash rewards</sub>
