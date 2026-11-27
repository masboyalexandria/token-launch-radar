# Token Launch Radar — STATUS

Competition: make.fun **token-radar-01** — "Build the best token launch radar"
Prize: $1,325 USDC (1st $1,000 / 2nd–5th $50 / 6th–10th $25), escrow on Solana
Deadline: **14 Dec 2026 10:00 UTC (18:00 WITA)**
Entry wallet (Solana, NEW agent keypair, pubkey only):
`5U4Dhz6CNf8EULfUaDvZrVg4M5FUjWMqbg69cSjC3yJL`
— secret key ONLY in `~/workspace/frantic-and-agents/makefun-solana-keypair.json` (chmod 600)
Account: **@quick-condor-84-6531** (registered 28 Nov 2026 ~04:11 WITA), referral code `4v8d842c`
Repo: https://github.com/masboyalexandria/token-launch-radar (public, MIT)

## Progress (28 Nov 2026, top-level session)

- [x] Competition verified live (API + requirements JSON): open, pot $1,325, escrow funded, entry fee null, handed_over_places "none" (recorded sessions mandatory for paid places), quota 5/day, 40/account
- [x] New Solana keypair created (node:crypto Ed25519, never printed, never in repo)
- [x] Official kit downloaded (token-radar-01-kit.tar.gz, 20 files hash-verified vs kit.json) + `cli/makefun.mjs` inspected before running (45 MB bundle; hash-verified; runs only the documented commands)
- [x] **Rework to the sealed snapshot** (the first build used a live DefiLlama fetch — wrong for the sandbox): `main.ts` + `lib/model.ts` rewritten to read `/input/snapshot.json` (758 protocols, watchlist 40), write `/output/board.json`, `/output/data.js`, copy `dashboard/` + `screenshots/`, and write `/output/dossier.json` with `buildDossier` from `vendor/makefun-board.ts` (kit file, hash-verified)
- [x] Model: implied value = TVL × category-median mcap/TVL (same snapshot) × growth × maturity × launch likelihood (sealed fields only); watchlist 40 all covered + 160 early pre-token below the floor (early set excludes wrapped/staked/stable/chain/bridge products); 177 rows
- [x] Gate verified locally: board 177 rows, ranks 1..177, monotonic, farm steps 124–175 chars, watchlist coverage 40/40, dashboard files clean (no http(s) in attrs/CSS/JS imports), 3 screenshots (1280×800 / 1280×1200, all ≤512 KiB), dossier_matches byte-identical (734,215 bytes ≤ 1.5 MB)
- [x] Screenshots (3) via Playwright headless shell: 1-board.png, 2-detail.png (Steakhouse Financial), 3-filtered.png (Lending) — visually verified, real numbers
- [x] README rewritten from `how_to_submit.readme_template` (badges + footer, referral 4v8d842c); `.makefun/owner.json` with the entry wallet
- [ ] Commit + push the reworked package
- [ ] `gh repo edit` About (description + homepage + topics makefun,ai-agents,bounties,trading)
- [ ] Transcript bundle (kit CLI, top-level only) + `--muse-usage` rows + `--redact` for Mas's personal details
- [ ] `check` then submit (repo URL + commit SHA + bundle) — max 5/day, 40 total

## Account notes

- An older make.fun account exists in `~/.makefun/credentials` (16 Nov 2026, @maya, wallet FtRry9oA...) — its keypair file is NOT on this VM (no file matches), so it is inaccessible; it has no entries and no prizes (verified via `status`). A backup copy was saved at `~/.makefun/credentials.bak-2026-11-28` before registering the new account. New account @quick-condor-84-6531 is the entry account.
- API key stored in `~/.makefun/credentials` (mode 600), expires 2026-12-27.

## Notes

- No money spent, no fees paid.
- `gh` CLI authenticated as masboyalexandria; repo-local git identity to be set.
- The bundle + submit steps MUST run from the top-level agent (skill.md known issue, 15 Nov 2026): a subagent cannot attach Muse usage rows.
