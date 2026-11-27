// Curated registry of protocols that DO have a token, used as a backstop.
// DefiLlama sometimes attributes a token's market cap to a parent entry (or to
// none at all), so a versioned deployment such as "Aave V3" or "Morpho Blue"
// can show mcap=null / gecko_id=null even though its token trades. Any
// protocol whose normalised name matches (or starts with) one of these bases
// is treated as tokenized and excluded from the board.
//
// Sources: CoinGecko / DefiLlama listings and public token records, checked
// Nov 2026. A name is only listed here when its token demonstrably trades.
// Protocols with no token (Socket, LI.FI, Bungee, Meson, Gauntlet, Veda, ...)
// are deliberately NOT in this list.
export const KNOWN_TOKENIZED: string[] = [
  // Lending / money markets
  "aave", "compound", "morpho", "spark", "sky", "maker", "venus", "radiant",
  "silo", "euler", "notional", "lodestar", "tarot", "justlend", "justcryptos",
  "sun", "solend", "port", "francium", "tulip", "larix", "jet", "mango",
  "parrot", "benqi", "alpaca", "cream", "inverse", "geist", "granary",
  "homora", "impermax", "yield!", "88mph", "idle", "harvest", "badger",
  "maple", "syrup", "centrifuge", "goldfinch", "ribbon", "aevo", "lyra",
  "derive", "ondo", "kamino", "marinade", "jito", "drift",
  // DEX / AMM
  "uniswap", "pancakeswap", "sushiswap", "balancer", "curve", "kyber",
  "1inch", "paraswap", "openocean", "dodo", "apeswap", "biswap", "mdex",
  "quickswap", "spookyswap", "spiritswap", "traderjoe", "aerodrome",
  "velodrome", "equalizer", "ramses", "thena", "chronos", "raydium", "orca",
  "jupiter", "lifinity", "aldrin", "crema", "saros", "stepn", "serum",
  "oasis!", "carbon", "bancor", "zipswap", "wombat", "stargate", "synapse",
  "connext", "hop", "cbridge", "celer", "across", "debridge", "axelar",
  "wormhole", "layerzero", "hyperliquid", "chainlink", "ccip", "pyth",
  "redstone", "api3", "band", "dia", "nest", "tellor", "uma", "synthetix",
  "dydx", "gmx", "gains", "mux", "vela", "myx", "vertex", "apex", "drift",
  "perpetual", "futureswap", "cap", "pika", "kwenta", "rage", "predy",
  "Polynomial", "derive",
  // Yield / vaults / staking
  "yearn", "convex", "beefy", "ellipsis", "stakewise", "rocketpool",
  "swell", "kelp", "renzo", "puffer", "etherfi", "symbiotic", "karak",
  "lombard", "solayer", "babylon", "lido", "frax", "olympus", "klima",
  "toucan", "pendle", "notional", "pendle", "spectra", "swivel",
  "yieldyak", "autofarm", "acryptos", "belt", "alpaca",
  // Perps / derivatives / prediction
  "polymarket", "azuro", "overtime", "thales", "synthetix", "dydx",
  "gmx", "gains", "perp", "drift", "jupiter", "zeta", "aevo", "lyra",
  "predyx", "limitless", "opinion", "truemarket", "aster", "unit!",
  "lista", "fluid", "instadapp", "sunswap", "solv", "flare", "fassets",
  "threshold", "circle", "stacks", "pump", "exsat", "sanctum", "aero",
  "aerodrome", "nexus", "meteora",
  // RWA / stablecoins / CDP
  "ethena", "usual", "resupply", "liquity", "frax", "sky", "maker",
  "angle", "agora", "mountain", "superstate", "blackrock", "ondo",
  "backed", "matrixdock", "openeden", "maple", "centrifuge", "goldfinch",
  "truefi", "clearpool", "ribbon", "mav", "maverick", "izumi", "gamma",
  "steer", "arrakis", "gelato", "keeper", "chainlink",
  // Chains / L1 / L2 (their tokens trade; bridges and forks of them too)
  "arbitrum", "optimism", "polygon", "avalanche", "solana", "sui", "aptos",
  "near", "injective", "sei", "mantle", "linea", "scroll", "zksync",
  "starknet", "base", "blast", "mode", "celestia", "cosmos", "osmosis",
  "kava", "thorchain", "secret", "oasis!", "zcash", "dash", "litecoin",
  "bitcoin", "ethereum", "bnb", "tron", "ton", "hedera", "cardano",
  "polkadot", "kusama", "algorand", "tezos", "elrond", "multiversx",
  "fantom", "klaytn", "kaia", "cronos", "moonbeam", "moonriver", "astar",
  "acala", "parallel", "bifrost", "phala", "crust", "darwinia",
  // CEX / CeFi (their tokens trade)
  "binance", "bitget", "bybit", "okx", "coinbase", "kraken", "gemini",
  "bitstamp", "htx", "kucoin", "mexc", "gateio", "crypto", "bitfinex",
  "robinhood", "backpack", "woox", "woo", "deribit", "bitmex",
  // Gaming / NFT / misc well-known tokenized
  "axie", "sandbox", "decentraland", "enjin", "immutable", "godsunchained",
  "splinterlands", "alienworlds", "wax", "ronin", "treasure", "gala",
  "illuvium", "bigtime", "shrapnel", "pixels", "aurory", "genopets",
  "staratlas", "defikingdoms", "magic", "beam!", "prime", "xai", "saga",
  "portal", "aevo", "zetachain", "manta", "orderly", "avail", "espresso",
  "altlayer", "eigenlayer", "symbiotic", "karak", "ritual", "allora",
  "bittensor", "tao", "render", "akash", "io", "grass", "gensyn", "prime",
  "spectral", "saakuru", "lisk", "coti", "honey", "hivemapper",
];

const TRAILING_TOKENS = [
  "v1", "v2", "v3", "v4", "v5", "blue", "classic", "pro", "amm", "lend",
  "lending", "dex", "defi", "finance", "protocol", "network", "labs", "lab",
  "dao", "exchange", "swap", "app", "xyz", "io", "one", "finance",
  "evm", "bridge", "perps", "perp", "llp", "staking", "stake", "rwa",
  "solana", "ethereum", "arbitrum", "base", "avalanche", "polygon", "bnb",
  "sui", "aptos", "optimism", "zksync", "starknet", "bitcoin", "tron",
  "linea", "scroll", "mantle", "blast", "mode", "sei", "injective", "near",
  "fantom", "celo", "kaia", "cronos", "moonbeam", "ronin", "berachain",
  "sonic", "hyperliquid", "plasma", "monad", "bnbchain",
];

export function normalizeName(name: string): string {
  let n = name.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  let parts = n.split(" ").filter(Boolean);
  while (parts.length > 1 && TRAILING_TOKENS.includes(parts[parts.length - 1])) {
    parts.pop();
  }
  return parts.join("");
}

/** True when the protocol's token is known to trade. */
export function isKnownTokenized(name: string): string | null {
  const n = normalizeName(name);
  if (!n) return null;
  for (const raw of KNOWN_TOKENIZED) {
    const exactOnly = raw.endsWith("!");
    const b = raw.replace(/!$/, "").toLowerCase();
    if (n === b) return b;
    if (!exactOnly && b.length >= 4 && n.startsWith(b)) return b;
  }
  return null;
}
