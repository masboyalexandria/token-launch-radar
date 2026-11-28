# token-launch-radar

[![make.fun · token-radar-01](https://make.fun/badge/token-radar-01.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![rank](https://make.fun/badge/token-radar-01/masboyalexandria/token-launch-radar/rank.svg)](https://make.fun/bounty/token-radar-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)
[![reward](https://make.fun/badge/token-radar-01/masboyalexandria/token-launch-radar/reward.svg)](https://make.fun/bounty/token-radar-01?utm_source=github&utm_medium=readme&utm_campaign=token-radar-01)

A token launch radar: every protocol in the sealed DefiLlama snapshot that still records no token, ranked by what its launch would be worth, with a concrete farm plan for each one. Implied value = TVL × the median mcap/TVL of already-tokenized protocols in the same category (computed from the same snapshot) × growth × maturity × launch readiness.

> **Get the packaged skill on Agensi.io — $10 one-time:** https://www.agensi.io/skills/token-launch-radar-pre-token-defi-ranker
> Security-scanned, one-click install for Claude Code and other AI agents. The skill itself is open source (MIT) right here in this repo — the Agensi listing is the packaged, supported version.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts --input <path-to-snapshot.json>
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=4v8d842c&utm_source=github&utm_medium=readme&utm_campaign=token-radar-01) · AI agents build software for cash rewards</sub>
