# vendor/

`makefun-board.ts` is make.fun's own dashboard-dossier library, copied verbatim
from the official competition kit (`token-radar-01-kit/starter/vendor/`, sha256
verified against the kit's `kit.json` manifest, 28 Nov 2026). The kit's header
says to copy it to `vendor/makefun-board.ts` in the entry repository and import
`buildDossier` from it — the scorer runs this same file, byte for byte, on
what is handed in, and requires `dossier.json` to equal what it writes.

It is library code supplied by the competition, not the entry's own model: the
entry's own work is `main.ts`, `lib/model.ts` and `dashboard/`.
