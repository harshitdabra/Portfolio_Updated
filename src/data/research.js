/**
 * Research section content.
 *
 * To make a report or sample readable: put the PDF in /public/reports/ and set
 * `href: "/reports/your-file.pdf"`. A report with `href: null` shows a
 * "Request copy" email link instead.
 */
export const reports = [
  {
    title: "Bitcoin Miners' Power Promises, Checked Against Their Filings",
    date:  "Dec 2026",
    desc:  "This report compares the hashrate, power and AI capacity targets set by ten listed bitcoin miners with the figures they later reported.",
    findings: [
      { stat: "5 of 7",   text: "Dated hashrate targets that were met, including one that Riot reached after lowering it." },
      { stat: "1,151 MW", text: "Critical IT capacity Riot has leased to AI tenants, of which 25 MW had been delivered by November 4, 2026." },
      { stat: "6",        text: "AI and power milestones with stated dates that were moved later during 2026." },
    ],
    href:  "/reports/bitcoin-miner-power-report-dec-2026.pdf",
  },
  {
    title: "Post-Quantum Cryptography Report",
    date:  "Dec 2026",
    desc:  "How the NSA's post-quantum warning hit Bitcoin, and which quantum-resistant networks rallied while it fell.",
    findings: [
      { stat: "-23%",   text: "Bitcoin's loss in the week after the warning, its worst week since June 2022." },
      { stat: "+44.1%", text: "ALGO's seven-day move, as Algorand pointed to its Falcon-secured accounts." },
      { stat: "$20.6B", text: "Value of the quantum-resistant token category on December 7." },
    ],
    href:  "/reports/post-quantum-crypto-nsa-warning.pdf",
  },
  {
    title: "Blockchain Trends Report",
    date:  "Q4 2026",
    desc:  "Quarterly read on stablecoins, tokenized assets, perp DEXs and protocol revenue.",
    findings: [
      { stat: "34% / 58%", text: "Hyperliquid's share of perp DEX volume against its share of open interest. Volume alone made newer venues look closer than they were." },
      { stat: "+58.65%",   text: "One-month growth in tokenized asset holders, while the value of those assets slipped 0.84%. Users arrived before capital did." },
      { stat: "~$300B",    text: "Where stablecoin supply held through 2026 after climbing through 2025." },
    ],
    href:  "/reports/blockchain-trends-report-q4-2026.pdf",
  },
  {
    title: "The Perp DEX Wars",
    date:  "Sep 2026",
    desc:  "Market structure of perpetual DEXs: who leads on volume and open interest, and where the revenue actually goes.",
    findings: [
      { stat: "$10.8B", text: "Daily perp DEX volume, now larger than the whole spot DEX market at $7.2B." },
      { stat: "$23.1B", text: "Open interest across tracked perp DEXs, up from close to zero in 2022." },
      { stat: "93%",    text: "Lighter's 30-day token return, the best of any major perp venue." },
    ],
    href:  "/reports/perp-dex-wars.pdf",
  },
  {
    title: "RWA Tokenization and the TradFi Convergence",
    date:  "Aug 2026",
    desc:  "Sizing tokenized real-world assets and tracking how asset managers and banks are moving them on-chain.",
    findings: [
      { stat: "$30.1B", text: "Active market cap of tokenized real-world assets, spread across 211 issuers." },
      { stat: "$4.0B",  text: "Of that deployed into DeFi as collateral or yield-bearing capital." },
      { stat: "$311B",  text: "Fund assets opened to tokenized share classes in Europe by BlackRock's August move." },
    ],
    href:  "/reports/rwa-tokenization-tradfi-convergence.pdf",
  },
];

/** Shorter market notes and explainers, newest first. */
export const samples = [
  { title: "Bitcoin Holds $63,700 While IBIT Drives ETF Inflows",                 date: "Jul 30, 2026", tag: "Market note", desc: "Liquidations flipped from longs to shorts right at the $63,700 bounce, with ETF demand led by IBIT.", href: "/reports/bitcoin-ibit-etf-inflows.pdf" },
  { title: "Bitcoin Is Pushing Higher While Gold, Silver and Stocks Lose Momentum", date: "Jul 27, 2026", tag: "Cross-asset", desc: "Bitcoin, gold, silver and the S&P 500 compared, and why three of them are stuck below the same kind of level.", href: "/reports/bitcoin-vs-gold-silver-stocks.pdf" },
  { title: "What Are Tokenized Equities? Everything You Need to Know",            date: "Jul 12, 2026", tag: "Explainer",   desc: "How a tokenized share works, who holds the real stock and why it can trade outside market hours.", href: "/reports/what-are-tokenized-equities.pdf" },
  { title: "Bitcoin Holds the Same Range After the Fed's Hawkish Surprise",       date: "Jun 18, 2026", tag: "Macro",       desc: "Why Bitcoin stayed inside $64k to $65k after a hawkish first press conference from the new Fed chair.", href: "/reports/bitcoin-fed-hawkish-surprise.pdf" },
  { title: "Bitcoin Jumps After Trump De-escalates Iran Tensions: What's Missing", date: "Jun 12, 2026", tag: "Macro",       desc: "A $2,300 rebound toward $63,400, and why it stalled with the FOMC four days away.", href: "/reports/bitcoin-trump-iran-de-escalation.pdf" },
  { title: "Why People Fear Bitcoin at the Bottom and Love It at the Top",        date: "Jun 12, 2026", tag: "Market cycles", desc: "How crowd emotion, not knowledge, makes people buy high and sell low in every Bitcoin cycle.", href: "/reports/why-people-fear-bitcoin-at-the-bottom.pdf" },
  { title: "What Are Real-World Assets (RWAs) in Crypto?",                        date: "May 31, 2026", tag: "Explainer",   desc: "From BlackRock's BUIDL to tokenized repo: what RWAs are and how big the market has become.", href: "/reports/what-are-real-world-assets.pdf" },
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
  { title: "High Beta Crypto Assets See Deepest Drawdowns in Synchronized Sell-Off", outlet: "TimesCrypto", date: "2026", href: null },
  { title: "Bitcoin at Risk Below $65,000 as March Jobs and CPI Reports Loom",     outlet: "TimesCrypto", date: "2026", href: null },
];
