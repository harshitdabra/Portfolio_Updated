/**
 * Research section content.
 *
 * To make a report downloadable: put the PDF in /public/reports/ and set
 * `href: "/reports/your-file.pdf"`. With `href: null` the card shows a
 * "Request copy" email link instead.
 */
export const reports = [
  {
    title: "Blockchain Trends Report",
    date:  "Q4 2026",
    desc:  "Quarterly read on stablecoins, tokenized assets, perp DEXs and protocol revenue.",
    findings: [
      { stat: "34% / 58%", text: "Hyperliquid's share of perp DEX volume against its share of open interest. Volume alone made newer venues look closer than they were." },
      { stat: "+58.65%",   text: "One-month growth in tokenized asset holders, while the value of those assets slipped 0.84%. Users arrived before capital did." },
      { stat: "~$300B",    text: "Where stablecoin supply held through 2026 after climbing through 2025." },
    ],
    href:  null,
  },
  {
    title: "Post-Quantum Cryptography Report",
    date:  "Dec 2026",
    desc:  "What post-quantum cryptography means for crypto networks and the assets held on them.",
    findings: [],
    href:  null,
  },
];

export const coverage = [
  { market: "Indian Rupee", focus: "Dollar demand, RBI, foreign flows, oil import bill" },
  { market: "Crude Oil",   focus: "OPEC+, inventories, shipping routes, Brent and WTI" },
  { market: "Gold",        focus: "Yields, dollar, Fed expectations" },
  { market: "Silver",      focus: "Macro drivers against industrial demand" },
  { market: "Copper",      focus: "China demand, mine supply, exchange stocks" },
  { market: "USD & Yields", focus: "Fed path, inflation and jobs data" },
  { market: "Crypto",      focus: "Flows, positioning, regulation, on-chain data" },
  { market: "Tokenization", focus: "Real-world assets, stablecoins, Gulf markets" },
];

const DUNE = "https://dune.com/harshit_dabra";
export const duneProfile = DUNE;

export const dashboards = [
  { title: "DeFi Analytics Master Dashboard", desc: "21 charts on DEX volume and fees, stablecoin pegs, whales, token unlocks, gas and NFTs.", href: `${DUNE}/defi-analytics-master-dashboard` },
  { title: "Ethereum Staking & L2 Growth",    desc: "Beacon deposits, liquid staking tokens, L2 bridge deposits and blob usage.",               href: `${DUNE}/ethereum-staking-and-l2-growth-pulse` },
  { title: "Ethereum Gas Economics & MEV",    desc: "Base fee burn, gas utilisation, builder concentration and transaction types.",            href: `${DUNE}/ethereum-gas-economics-and-mev-dashboard` },
  { title: "Whale Wallet Tracker",            desc: "Large wallets on Aave and Uniswap, clustered by activity across both.",                    href: `${DUNE}/whale-wallet-tracker` },
  { title: "Stablecoin Depeg Monitor",        desc: "USDC and USDT drift from the dollar, with transfer flows during stress.",                 href: `${DUNE}/stablecoin-depeg-monitor` },
  { title: "Token Unlock Tracker",            desc: "Next 90 days of unlocks across 10 major projects, valued in USD.",                        href: `${DUNE}/token-unlock-tracker` },
];

export const published = [
  { title: "US vs Gulf Halal ETFs: SPUS Is Larger Than Saudi Arabia's ETF Market", outlet: "HalalWallet", date: "Dec 2026", href: "https://www.halalwallet.us/blog/gulf-vs-us-halal-etfs" },
  { title: "Bitcoin Breaks Key Trendline as Altcoins Signal Weakness First",       outlet: "The Coin Headlines", date: "2026", href: null },
  { title: "What Are Tokenized Equities? Everything You Need to Know",             outlet: "The Coin Headlines", date: "2026", href: null },
  { title: "High Beta Crypto Assets See Deepest Drawdowns in Synchronized Sell-Off", outlet: "TimesCrypto", date: "2026", href: null },
  { title: "Bitcoin at Risk Below $65,000 as March Jobs and CPI Reports Loom",     outlet: "TimesCrypto", date: "2026", href: null },
];
