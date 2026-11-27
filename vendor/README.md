# vendor/

This directory will hold `makefun-board.ts` from the official make.fun kit —
the board builder the competition deliverables reference (`dossier.json` is
produced from it).

Status 28 Nov 2026: **not yet added.** The kit is third-party code downloaded
from make.fun; downloading and running it needs an explicit go-ahead, which is
pending. Until then the board is built by the project's own generator
(`main.ts` + `src/known-tokens.ts`, zero dependencies), which produces the
same outputs (`board.json`, `dossier.json`, `dashboard/data.js`) with a fully
documented methodology — see `README.md` and `dossier.json`.
