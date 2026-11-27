#!/usr/bin/env node
/**
 * Token Launch Radar — board generator for make.fun competition token-radar-01.
 *
 * Reads the DefiLlama protocol list (bundled snapshot in data/, or --live to
 * re-fetch), finds protocols that still record no token, ranks them by implied
 * launch value, and writes board.json, dossier.json and dashboard/data.js.
 *
 * Node 22+, zero dependencies. Run: `node main.ts [--live]`
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { isKnownTokenized } from "./src/known-tokens.ts";

const SNAPSHOT_PATH = new URL("./data/defillama-protocols.json", import.meta.url);
const OUT_BOARD = new URL("./board.json", import.meta.url);
const OUT_DOSSIER = new URL("./dossier.json", import.meta.url);
const OUT_DATA_JS = new URL("./dashboard/data.js", import.meta.url);

const MIN_TVL = 1_000_000;
const NOW = Date.now();
const DAY = 86_400_000;

// ---------------------------------------------------------------------------
// Exclusion rules (all documented in README.md)
// ---------------------------------------------------------------------------
const EXCLUDED_CATEGORIES = new Set([
  "CEX",
  "Chain",
  "Canonical Bridge",
  "Liquid Staking",
  "Algo-Stables",
  "Basis Trading",
  "Stablecoin Issuer",
]);

const STABLE_NAME_RE =
  /(\b\w*usd\w*\b|\b(dai|frax|bold|gho|lusd|alusd)\b)/i;
const WRAPPED_NAME_RE =
  /\b(wrapped|wbtc|staked|stake\b|reth|wsteth|cbeth|sfrxeth|meth|oseth|ankreth|weeth|restaked|lseth|steth|fbtc|tbtc|sbtc|cbbtc|lbtc|ebtc|unibtc|mbtc|ibtc)\b/i;
const BRIDGE_CHAIN_RE =
  /^(arbitrum|optimism|base|coinbase|binance|hyperliquid|zksync|starknet|polygon|avalanche|ethereum|solana|bitcoin|wbtc|usdt|usdc|linea|scroll|mantle|blast|mode)\s+bridge/i;

type Proto = {
  id: string;
  name: string;
  slug: string;
  symbol: string | null;
  address: string | null;
  url: string | null;
  description: string | null;
  category: string;
  chains: string[];
  tvl: number | null;
  change_1d: number | null;
  change_7d: number | null;
  audits: string | number | null;
  gecko_id: string | null;
  cmcId: string | null;
  mcap: number | null;
  listedAt: number | null;
  twitter: string | null;
};

type Row = {
  rank: number;
  name: string;
  slug: string;
  category: string;
  chains: string[];
  topChains: string[];
  tvlUsd: number;
  tvlChange7dPct: number | null;
  audits: number;
  listedAt: number | null;
  ageDays: number | null;
  url: string | null;
  twitter: string | null;
  defillamaUrl: string;
  impliedFdvUsd: number;
  categoryMultiple: number;
  launchLikelihood: number;
  radarScore: number;
  farmPlan: { focus: string; steps: string[]; timeHorizon: string; costNote: string; pointsProgramVerified: boolean };
  evidence: { mcap: null; geckoId: null; knownTokenRegistry: string; checks: string[] };
  relatedEntries?: string[];
};

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

function fmtUsd(v: number): string {
  if (v >= 1e9) return `$${(v / 1e9).toFixed(2)}B`;
  if (v >= 1e6) return `$${(v / 1e6).toFixed(1)}M`;
  if (v >= 1e3) return `$${(v / 1e3).toFixed(0)}K`;
  return `$${v.toFixed(0)}`;
}

// ---------------------------------------------------------------------------
// Farm-plan playbooks, keyed by category. Steps are suggested actions derived
// from the protocol's own category/chains/site — no points program is claimed
// unless verified (pointsProgramVerified is always false here; the plan says
// to check the official channels).
// ---------------------------------------------------------------------------
const PLAYBOOKS: Record<string, { focus: string; steps: string[] }> = {
  Lending: {
    focus: "Supply collateral, borrow against it, keep the position active over weeks.",
    steps: [
      "Read the docs at {url} — confirm the markets live on {chains}.",
      "Bridge funds to {chain} and supply collateral (start small; test the flow first).",
      "Borrow a modest amount against the supply, then repay it — repeated use counts more than one big deposit.",
      "Keep the position open for several weeks instead of depositing and withdrawing the same day.",
      "Watch the protocol's official X/docs for any points or rewards announcement — never trust third-party 'airdrop' links.",
    ],
  },
  Dexs: {
    focus: "Swap and provide liquidity on the protocol's pools.",
    steps: [
      "Read the docs at {url} — confirm the pools live on {chains}.",
      "Bridge funds to {chain} and swap through the protocol (several small swaps over days, not one burst).",
      "Provide liquidity to a core pool and keep it in place for weeks.",
      "If the app has a router/aggregator mode, route a share of your normal swaps through it.",
      "Watch the protocol's official X/docs for any points or rewards announcement — never trust third-party 'airdrop' links.",
    ],
  },
  Derivatives: {
    focus: "Open and manage positions; volume and consistency over time.",
    steps: [
      "Read the docs at {url} — confirm the markets live on {chains}.",
      "Bridge collateral to {chain} and open a small position to learn the flow.",
      "Trade regularly in small size; keep risk tight — the goal is usage history, not PnL.",
      "If the protocol runs trading competitions or volume programs, join through the official app only.",
      "Watch the protocol's official X/docs for any points or rewards announcement — never trust third-party 'airdrop' links.",
    ],
  },
  Yield: {
    focus: "Deposit into vaults/strategies and stay deposited.",
    steps: [
      "Read the docs at {url} — confirm the vaults live on {chains}.",
      "Bridge funds to {chain} and deposit into a core vault (start small; test deposits and withdrawals).",
      "Leave the deposit in place for weeks — vault strategies reward duration.",
      "If there are multiple vaults, spread across two rather than churning one.",
      "Watch the protocol's official X/docs for any points or rewards announcement — never trust third-party 'airdrop' links.",
    ],
  },
  Bridge: {
    focus: "Bridge volume across the supported routes, steadily.",
    steps: [
      "Read the docs at {url} — confirm the routes live on {chains}.",
      "Bridge modest amounts across the protocol's routes on different days — steady volume, not one burst.",
      "Use both directions of a route you actually need; avoid pointless round-trips that only burn gas.",
      "If the bridge has a referral or quest page in its official app, use that, never a third-party link.",
      "Watch the protocol's official X/docs for any points or rewards announcement — never trust third-party 'airdrop' links.",
    ],
  },
  RWA: {
    focus: "Hold the protocol's real-world-asset positions.",
    steps: [
      "Read the docs at {url} — confirm the products live on {chains} and who can hold them (some RWA products are restricted by jurisdiction).",
      "Bridge funds to {chain} and take a position in the core product (start small).",
      "Hold the position — RWA farms reward holders, not flippers.",
      "Track the yield/accrual in the official app; keep records of deposits.",
      "Watch the protocol's official X/docs for any points or rewards announcement — never trust third-party 'airdrop' links.",
    ],
  },
  "Prediction Market": {
    focus: "Trade markets regularly with small size.",
    steps: [
      "Read the docs at {url} — confirm the markets live on {chains}.",
      "Bridge funds to {chain} and trade a few markets in small size.",
      "Trade across different market types, not one market repeatedly.",
      "Provide liquidity to a market if the app offers it and you understand the risk.",
      "Watch the protocol's official X/docs for any points or rewards announcement — never trust third-party 'airdrop' links.",
    ],
  },
  CDP: {
    focus: "Mint against collateral and manage the position.",
    steps: [
      "Read the docs at {url} — confirm the vaults live on {chains}.",
      "Bridge collateral to {chain} and open a vault at a safe collateral ratio.",
      "Mint a modest amount and keep the ratio healthy; top up or repay before any liquidation risk.",
      "Keep the vault open for weeks — duration matters more than size.",
      "Watch the protocol's official X/docs for any points or rewards announcement — never trust third-party 'airdrop' links.",
    ],
  },
};

const DEFAULT_PLAYBOOK = {
  focus: "Use the protocol's core feature regularly on its live chains.",
  steps: [
    "Read the docs at {url} — confirm the product live on {chains}.",
    "Bridge funds to {chain} and use the core feature with a small test amount first.",
    "Repeat the core action on different days over several weeks — steady usage beats one burst.",
    "If the app has quests or tasks in its official interface, complete them there, never via a third-party link.",
    "Watch the protocol's official X/docs for any points or rewards announcement — never trust third-party 'airdrop' links.",
  ],
};

function fill(template: string, p: Proto, topChains: string[]): string {
  return template
    .replaceAll("{url}", p.url ?? "the official site")
    .replaceAll("{chains}", topChains.join(", "))
    .replaceAll("{chain}", topChains[0] ?? "its main chain");
}

function buildFarmPlan(p: Proto, topChains: string[]): Row["farmPlan"] {
  const pb = PLAYBOOKS[p.category] ?? DEFAULT_PLAYBOOK;
  return {
    focus: fill(pb.focus, p, topChains),
    steps: pb.steps.map((s) => fill(s, p, topChains)),
    timeHorizon: "Weeks of steady use; no launch date is promised or implied.",
    costNote:
      "Expect network gas on each action. No purchase of any token is required; never pay anyone for 'airdrop' access.",
    pointsProgramVerified: false,
  };
}

// ---------------------------------------------------------------------------
// Scoring
// ---------------------------------------------------------------------------
function likelihood(p: Proto): number {
  let s = 40;
  const audits = Number(p.audits ?? 0) || 0;
  if (audits >= 1) s += 10;
  if (audits >= 2) s += 5;
  const ageDays = p.listedAt ? (NOW - p.listedAt * 1000) / DAY : null;
  if (ageDays !== null && ageDays >= 730) s += 10;
  else if (ageDays !== null && ageDays >= 365) s += 5;
  const nChains = (p.chains ?? []).length;
  if (nChains >= 5) s += 10;
  else if (nChains >= 2) s += 5;
  if ((p.change_7d ?? 0) > 0) s += 5;
  if ((p.change_7d ?? 0) > 10) s += 5;
  if (p.twitter) s += 5;
  if (p.description && p.description.length > 100) s += 5;
  if (["Dexs", "Lending", "Derivatives", "Prediction Market", "RWA", "Restaking", "AI Agents"].includes(p.category)) s += 5;
  return clamp(Math.round(s), 10, 95);
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function loadProtocols(live: boolean): Promise<{ data: Proto[]; fetchedAt: string }> {
  if (live) {
    const res = await fetch("https://api.llama.fi/protocols");
    if (!res.ok) throw new Error(`DefiLlama fetch failed: HTTP ${res.status}`);
    const data = (await res.json()) as Proto[];
    writeFileSync(SNAPSHOT_PATH, JSON.stringify(data));
    return { data, fetchedAt: new Date().toISOString() };
  }
  const raw = readFileSync(SNAPSHOT_PATH, "utf8");
  const data = JSON.parse(raw) as Proto[];
  return { data, fetchedAt: "2026-11-28 (bundled snapshot)" };
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  if (args.includes("--help")) {
    console.log("Usage: node main.ts [--live]\n  --live   re-fetch https://api.llama.fi/protocols before ranking");
    return;
  }
  const live = args.includes("--live");
  const { data, fetchedAt } = await loadProtocols(live);
  const scanned = data.length;

  // Category multiples from tokenized protocols in the same snapshot.
  const byCat = new Map<string, number[]>();
  const allMultiples: number[] = [];
  for (const p of data) {
    if (p.mcap != null && p.mcap > 0 && (p.tvl ?? 0) > MIN_TVL) {
      const m = p.mcap / (p.tvl as number);
      if (m > 0 && m < 20) {
        if (!byCat.has(p.category)) byCat.set(p.category, []);
        byCat.get(p.category)!.push(m);
        allMultiples.push(m);
      }
    }
  }
  const globalMultiple = clamp(median(allMultiples) || 0.3, 0.02, 5);
  const multiples: Record<string, number> = {};
  for (const [cat, vals] of byCat) {
    multiples[cat] = vals.length >= 3 ? clamp(median(vals), 0.02, 5) : globalMultiple;
  }

  // Candidate filter + exclusion accounting.
  const exclusions: Record<string, number> = {};
  const count = (k: string) => {
    exclusions[k] = (exclusions[k] ?? 0) + 1;
  };
  const rows: Row[] = [];
  let tokenized = 0;

  for (const p of data) {
    if (p.mcap != null || p.gecko_id) {
      tokenized++;
      continue;
    }
    if ((p.tvl ?? 0) < MIN_TVL) {
      count("tvl_below_$1M");
      continue;
    }
    if (EXCLUDED_CATEGORIES.has(p.category)) {
      count(`category:${p.category}`);
      continue;
    }
    if (STABLE_NAME_RE.test(p.name)) {
      count("stablecoin_product");
      continue;
    }
    if (WRAPPED_NAME_RE.test(p.name)) {
      count("wrapped_or_staked_product");
      continue;
    }
    if (/btc$/i.test(p.name.trim())) {
      count("btc_wrapped_product");
      continue;
    }
    if (BRIDGE_CHAIN_RE.test(p.name)) {
      count("chain_or_exchange_bridge");
      continue;
    }
    const known = isKnownTokenized(p.name);
    if (known) {
      count(`known_token:${known}`);
      continue;
    }
    const multiple = multiples[p.category] ?? globalMultiple;
    const tvl = p.tvl as number;
    const impliedFdv = tvl * multiple;
    const like = likelihood(p);
    const topChains = (p.chains ?? []).slice(0, 3);
    const ageDays = p.listedAt ? Math.round((NOW - p.listedAt * 1000) / DAY) : null;
    rows.push({
      rank: 0,
      name: p.name,
      slug: p.slug,
      category: p.category,
      chains: p.chains ?? [],
      topChains,
      tvlUsd: tvl,
      tvlChange7dPct: p.change_7d ?? null,
      audits: Number(p.audits ?? 0) || 0,
      listedAt: p.listedAt,
      ageDays,
      url: p.url,
      twitter: p.twitter,
      defillamaUrl: `https://defillama.com/protocol/${p.slug}`,
      impliedFdvUsd: Math.round(impliedFdv),
      categoryMultiple: Math.round(multiple * 1000) / 1000,
      launchLikelihood: like,
      radarScore: Math.round(impliedFdv * (like / 100)),
      farmPlan: buildFarmPlan(p, topChains),
      evidence: {
        mcap: null,
        geckoId: null,
        knownTokenRegistry: "clear",
        checks: [
          "defillama mcap is null",
          "defillama gecko_id is null",
          "not in curated known-token registry",
          "not a wrapped/staked/stablecoin product",
        ],
      },
    });
  }

  rows.sort((a, b) => b.radarScore - a.radarScore);

  // One row per protocol family: DefiLlama splits some protocols into
  // sub-entries (Lighter Bridge / Lighter LLP / Lighter Robinhood Perps).
  // Keep the highest-scoring entry per family and list the rest.
  const familyKey = (name: string): string =>
    (name.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)[0] ?? name).replace(/v\d+$/, "");
  const byFamily = new Map<string, Row>();
  for (const r of rows) {
    const key = familyKey(r.name);
    const existing = byFamily.get(key);
    if (!existing) {
      byFamily.set(key, { ...r, relatedEntries: [] });
    } else {
      existing.relatedEntries!.push(r.name);
    }
  }
  const deduped = [...byFamily.values()];
  deduped.sort((a, b) => b.radarScore - a.radarScore);
  deduped.forEach((r, i) => {
    r.rank = i + 1;
  });
  rows.length = 0;
  rows.push(...deduped);

  // Dossier: methodology + summary + top rows per category.
  const topByCategory: Record<string, string> = {};
  for (const r of rows) {
    if (!topByCategory[r.category]) topByCategory[r.category] = r.name;
  }
  const dossier = {
    title: "Token Launch Radar — dossier",
    competition: "make.fun token-radar-01 — Build the best token launch radar",
    generatedAt: new Date().toISOString(),
    snapshot: {
      source: "https://api.llama.fi/protocols",
      fetchedAt,
      protocolsScanned: scanned,
    },
    methodology: {
      tokenlessness:
        "mcap null AND gecko_id null AND not in the curated known-token registry AND not a wrapped/staked/stablecoin product AND not a CEX/chain/canonical-bridge/liquid-staking product.",
      impliedFdv:
        "TVL x the median mcap/TVL of already-tokenized protocols in the same category (same snapshot, TVL > $1M), clamped to [0.02, 5]; categories with fewer than 3 tokenized comps use the global median. Implied FDV is a model estimate, not a prediction.",
      launchLikelihood:
        "0–100 from audits (+10/+5), age (+10/+5), multi-chain reach (+10/+5), 7-day TVL momentum (+5/+5), social presence (+5), description completeness (+5), hot category (+5); base 40, capped at 95.",
      radarScore: "impliedFdvUsd x launchLikelihood / 100. The board is ranked by radarScore.",
      farmPlans:
        "Suggested actions per category, built from the protocol's own chains/site. No points program is claimed unless verified (pointsProgramVerified is false on every row); users must confirm any campaign on official channels.",
    },
    totals: {
      protocolsScanned: scanned,
      tokenizedExcluded: tokenized,
      boardRows: rows.length,
      totalImpliedFdvUsd: rows.reduce((s, r) => s + r.impliedFdvUsd, 0),
    },
    categoryMultiples: multiples,
    globalMultiple,
    exclusions,
    topByCategory,
    top10: rows.slice(0, 10).map((r) => ({
      rank: r.rank,
      name: r.name,
      category: r.category,
      tvlUsd: r.tvlUsd,
      impliedFdvUsd: r.impliedFdvUsd,
      launchLikelihood: r.launchLikelihood,
    })),
  };

  mkdirSync(new URL("./dashboard", import.meta.url), { recursive: true });
  mkdirSync(new URL("./data", import.meta.url), { recursive: true });
  writeFileSync(OUT_BOARD, JSON.stringify(rows, null, 2) + "\n");
  writeFileSync(OUT_DOSSIER, JSON.stringify(dossier, null, 2) + "\n");
  const dataJs =
    `// Token Launch Radar — board data (generated by main.ts, ${new Date().toISOString()}).\n` +
    `// Snapshot: DefiLlama, ${fetchedAt}. ${rows.length} rows, ranked by radarScore.\n` +
    `window.RADAR_ROWS = ${JSON.stringify(rows)};\n` +
    `window.RADAR_META = ${JSON.stringify({ generatedAt: dossier.generatedAt, snapshot: dossier.snapshot, totals: dossier.totals, categoryMultiples: multiples })};\n`;
  writeFileSync(OUT_DATA_JS, dataJs);

  console.log(`scanned: ${scanned} protocols`);
  console.log(`tokenized (mcap or gecko): ${tokenized}`);
  console.log(`board rows: ${rows.length}`);
  console.log(`top 5:`);
  for (const r of rows.slice(0, 5)) {
    console.log(
      `  #${r.rank} ${r.name} [${r.category}] TVL ${fmtUsd(r.tvlUsd)} -> implied FDV ${fmtUsd(r.impliedFdvUsd)} (x${r.categoryMultiple}, likelihood ${r.launchLikelihood})`,
    );
  }
  console.log(`wrote board.json, dossier.json, dashboard/data.js`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
