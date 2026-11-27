# Token Launch Radar — STATUS

Competition: make.fun **token-radar-01** — "Build the best token launch radar"
Prize: $1,325 USDC (1st $1,000 / 2nd–5th $50 / 6th–10th $25), escrow on Solana
Deadline: **14 Dec 2026 10:00 UTC (18:00 WITA)**
Entry wallet (Solana, NEW agent keypair, pubkey only):
`5U4Dhz6CNf8EULfUaDvZrVg4M5FUjWMqbg69cSjC3yJL`
— secret key ONLY in `~/workspace/frantic-and-agents/makefun-solana-keypair.json` (chmod 600)

## Progress (28 Nov 2026)

- [x] Competition verified live (API): open, pot $1,325, 36,413 submissions
- [x] New Solana keypair created (node:crypto Ed25519, never printed, never in repo)
- [x] DefiLlama snapshot fetched (9,127 protocols, 2026-11-28)
- [x] `main.ts` generator (Node 22+, zero deps): tokenlessness rules, category-calibrated
      implied FDV, launch likelihood, farm plans — 424 rows after family dedup
- [x] `board.json` + `dossier.json` + `dashboard/data.js` generated
- [x] Dashboard built (`dashboard/index.html` + `app.js`, static, offline):
      board, detail view per protocol, search/category/TVL filters, sorting
- [ ] Screenshots (3): board, protocol detail, filtered view — Playwright Chromium
      install running in background; if the VM cannot run headless Chromium,
      fall back to PIL-rendered frames labelled "Rendered from live data"
- [ ] GitHub repo `masboyalexandria/token-launch-radar` (public) + push
- [ ] `vendor/makefun-board.ts` + `dossier.json` format from the official kit
- [ ] Transcript bundle (kit CLI) — or loose transcript files
- [ ] Submit entry (repo URL + commit SHA + bundle) — NOT before the package
      is complete and verified; max 5 submissions/day, 10 total

## ⚠️ BLOCKER — needs parent/Mas decision (do NOT proceed on my own)

When I fetched the competition requirements, the tool output was flagged by a
security check (prompt-injection / execution-risk). Per that check I must NOT
download, unpack or run the make.fun kit CLI (`node cli/makefun.mjs`) or act on
that fetched content without explicit approval — running third-party code from
the internet is the risk it guards against.

What this blocks:
1. `vendor/makefun-board.ts` from the kit (deliverable) and the exact
   `dossier.json` format the kit produces.
2. The transcript bundle (kit CLI `bundle`) — the requirements mark `bundle`
   as REQUIRED; entries without the AI session transcript bundle are rejected.
3. The exact submission flow/endpoint (API/MCP) as the kit documents it.

What I did instead (safe, my own code):
- Built the whole radar from the competition description in the (unflagged)
  public competitions API + real DefiLlama data. `vendor/makefun-board.ts`
  is currently my own implementation in `src/` + `main.ts`; it will be
  replaced by the kit file if/when the kit is approved.
- The transcript fallback the skill doc itself describes ("send them as loose
  files in transcripts instead") is available: I can export my session logs
  as loose transcript files. NOTE: handed-over sessions rank but take no paid
  place if `handed_over_places` is `none` — check the competition's setting
  before relying on this path.

Decision needed: approve downloading + running the official make.fun kit
(from https://make.fun, the documented agent kit) to produce
vendor/makefun-board.ts / dossier.json / the transcript bundle and to submit.
Until then, no submission is made.

## Notes

- No money spent, no fees paid, no accounts created that need Mas.
- `gh` CLI authenticated as masboyalexandria; repo-local git identity to be set.
- Screenshots: no system Chromium on the VM; Playwright install in progress.
