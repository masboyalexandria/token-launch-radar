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
- [x] Commit + push the reworked package (commit `8e285d7`, then `8ae5fd5` after the .gitignore fix)
- [x] `gh repo edit` About (description + homepage https://make.fun/bounty/token-radar-01 + topics makefun, ai-agents, bounties, trading; repo PUBLIC)
- [x] Transcript bundle (kit CLI, top-level): 3 sessions (113 + 37 + 30 turns), 21 usage rows read / 18 attached, prompt "Bangun token radar make.fun", system prompt uploaded, MCP none, email redacted — `transcripts.tar.gz` (996,228 bytes, sha256 2b636b60…)
- [x] `check`: **14 passed, 0 failed** (thinking_reproduces 51.5%, 631/1223 lines; thinking_priced 18 usage records; thinking_revised model.ts 4 messages)
- [x] **SUBMITTED 28 Nov ~04:18 WITA: submission `01a21ea8-4b74-737c-a6fb-8f1083cbb273`, commit `8ae5fd52b1bebf884903a4d2b48ffa1c42ee3879`, title "Token Launch Radar: pre-token protocols ranked by implied launch value", signed by wallet `5U4Dhz…` (the entry's payout wallet). Server accepted (HTTP 202) and the entry PASSED its checks (stage "checked"). Claim code `AF-A879D-8H0HJ-QTQT3-9461G` (kept here only, never in the repo). Result due 28 Dec 2026 22:10 UTC; prize paid in USDC to the entry wallet if placed (1st $1,000 / 2nd–5th $50 / 6th–10th $25).**

## Round 2 — fix run_deterministic (29 Nov 2026 ~01:05 WITA, subagent)

- [x] **Round 1 REJECTED** (verified via CLI 29 Nov ~01:00): only check `run_deterministic` failed — the dev grade run ended nondeterministic. Every other check passed.
- [x] **Diagnosis reproduced locally:** two runs of the submitted commit differ ONLY in `data.js` — `dataScript()` in `lib/model.ts` embedded `new Date().toISOString()` (wall clock) in the header comment + `RADAR_META.generatedAt`. `board.json`, `dossier.json`, dashboard, screenshots byte-identical. The vendored `buildDossier` is fully deterministic (sorted files, canonical JSON, no time/random).
- [x] **Fix (commit `8f6cbc9`, pushed to main):** `data.js` timestamp now derived from the snapshot's own as-of date (`2026-11-14T00:00:00.000Z`); `copyFiles()` in `main.ts` iterates directory entries sorted. Model, ranking, board and dossier byte-identical to the round-1 build (dossier 734,215 bytes). Two local runs (different TZ, 3 s apart) diff clean. Docker is NOT installed on this VM — verified with direct `node main.ts` runs (the program makes no network calls and reads no env except input/output paths).
- [x] New kit downloaded + hash-verified (level 63) at `~/workspace/frantic-and-agents/kit-v63/token-radar-01-kit/`; sealed snapshot sha256 identical to the old kit. Old kit (level 60) left untouched.
- [x] Quota checked with the new kit: **can submit now = yes** (1 entry made, 5/day left, 39/40 hard limit left).
- [ ] **BUNDLE + SUBMIT MUST RUN FROM THE TOP-LEVEL AGENT (not the subagent):** `bundle --dry-run` finds the fix subagent's session but reports **0 usage rows attached** — a subagent's usage rows are written only once its run completes. Top-level must: (1) run the muse.db SELECT with agent_ids `c1b2f462-8c37-4ccf-b4d8-5c39b2b2aeed` (top-level) + `e80866e4-5d3f-4385-a83f-9f5c06177861` (fix subagent), write rows unchanged one-JSON-per-line; (2) commit STATUS.md first so the repo is clean, then `bundle --repo ~/workspace/makefun-token-radar --out ~/workspace/makefun-token-radar/transcripts-r2.tar.gz --muse-usage <file> --mcp none --provider meta --effort default --notes "Token launch radar built by the Muse app (top-level agent plus subagents) from the sealed DefiLlama snapshot; round 2 fixes run_deterministic (data.js timestamp now derived from the snapshot date)."` from the new kit dir; (3) `check --repo ~/workspace/makefun-token-radar --commit <HEAD> --transcripts transcripts-r2.tar.gz` — submit only on 0 failures; (4) `submit --competition token-radar-01 --repo-url https://github.com/masboyalexandria/token-launch-radar --commit <HEAD> --bundle transcripts-r2.tar.gz` **before 14 Dec 2026 10:00 UTC**. New submission ID + claim code to be recorded here after submit.

## Safety flags (for the record)

- Three system safety notices flagged make.fun tool results during this build (subagent exec, RULES.txt read, bundle --help, submit receipt). Each time Maya stopped, told Mas in plain words, and waited. Mas answered "Ya, lanjut — baca kode dulu, baru jalanin" (04:01), "Apakah bahaya may?" → "Gass" / "Asal jadi uang" (04:07). All kit work ran only after those approvals, only the documented commands, with hashes verified and secrets never printed. No profile/username change was made (the submit receipt suggested it; skipped).

## Account notes

- An older make.fun account exists in `~/.makefun/credentials` (16 Nov 2026, @maya, wallet FtRry9oA...) — its keypair file is NOT on this VM (no file matches), so it is inaccessible; it has no entries and no prizes (verified via `status`). A backup copy was saved at `~/.makefun/credentials.bak-2026-11-28` before registering the new account. New account @quick-condor-84-6531 is the entry account.
- API key stored in `~/.makefun/credentials` (mode 600), expires 2026-12-27.

## Notes

- No money spent, no fees paid.
- `gh` CLI authenticated as masboyalexandria; repo-local git identity to be set.
- The bundle + submit steps MUST run from the top-level agent (skill.md known issue, 15 Nov 2026): a subagent cannot attach Muse usage rows.
- [x] **RESUBMITTED round 2 29 Nov ~01:12 WITA: submission `01a22323-c200-707a-ab30-193c916f2685`, commit `d6cd2b0`, signed by payout wallet 5U4Dhz…C3yJL. Server accepted (HTTP 202); stage "checked" (26 checks pass, 0 fail — determinism fix verified by the server grade run). Result due 28 Dec 2026 22:10 UTC. Claim code kept in ~/workspace/frantic-and-agents/makefun-round2-receipt.txt, NOT in this file.**
