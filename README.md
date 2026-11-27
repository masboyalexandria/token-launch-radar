# Token Launch Radar — make.fun competition token-radar-01

A web dashboard that ranks pre-token DeFi protocols by what their launch would be
worth, built from a real DefiLlama snapshot (9,127 protocols, fetched 28 Nov 2026).

**Entry wallet (Solana, agent operational):**
`5U4Dhz6CNf8EULfUaDvZrVg4M5FUjWMqbg69cSjC3yJL`
(keypair file is private, never in this repo)

## What it does

`main.ts` (Node 22+, zero dependencies) reads the DefiLlama protocol list,
applies transparent tokenlessness rules, and ranks every surviving protocol by
**implied launch value**:

- **Tokenlessness check** — a protocol counts as pre-token only if ALL hold:
  1. DefiLlama records no market cap for it (`mcap` is null),
  2. it has no CoinGecko listing (`gecko_id` is null),
  3. it is not in the curated known-token registry (`src/known-tokens.ts` —
     protocols whose token exists but DefiLlama attributes the market cap
     elsewhere, e.g. Aave V3 / Morpho Blue / Uniswap V4),
  4. it is not a wrapped, staked or stablecoin product of a token that already
     trades (name/category rules),
  5. it is not a CEX, a chain itself, a canonical bridge, or a liquid-staking
     derivative.
- **Implied FDV** — per category, the median `mcap / TVL` of already-tokenized
  protocols in the same category (computed from the same snapshot, TVL > $1M),
  clamped to [0.02, 5]. Implied FDV = TVL x category multiple.
- **Launch likelihood (0–100)** — transparent score from audits, age,
  multi-chain reach, 7-day TVL momentum, social presence and category.
- **Radar score** = implied FDV x likelihood. The board is ranked by it.

Every row ships a **farm plan**: concrete steps (which chains, which actions for
its category, what to watch) plus an honest flag — no points program is claimed
unless verified; plans are suggested actions, verify on the protocol's official
docs before acting.

## Run it

```sh
node main.ts            # uses the bundled snapshot in data/
node main.ts --live     # re-fetch https://api.llama.fi/protocols first
node main.ts --help
```

Outputs (regenerated each run):

- `board.json` — the whole watchlist (424 rows at snapshot time), ranked
- `dossier.json` — methodology, category multiples, totals, top per category
- `dashboard/data.js` — the same rows inlined so the dashboard renders offline

## Dashboard

Open `dashboard/index.html` — a static page, no network requests. Board table
(sortable, searchable, category + TVL filters), a detail view for every
protocol with its farm plan, and a filtered view. Screenshots in `screenshots/`.

## Data honesty

- All TVL / category / chain / audit figures are DefiLlama's, snapshot
  2026-11-28 (`data/defillama-protocols.json`, 9,127 protocols).
- Implied FDV is a **model estimate**, not a prediction: it assumes the
  protocol launches at its category's median valuation multiple. The dashboard
  labels it as an estimate everywhere.
- Nothing is fabricated: no invented points programs, no fake metrics, no
  made-up launch dates.

## License

MIT — see `LICENSE`.
