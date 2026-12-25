import type { WorkItem, WorkKind } from "@/lib/types";

/**
 * All work, in display order.
 *
 * Featured exhibits (A–F) appear in the main exhibit log with folder-tab
 * filters; earlier and supporting builds (G–K, `archived: true`) sit in the
 * ledger right underneath. Every figure comes from Favour's own published
 * apps, repos, dashboards, and reports linked in `links`.
 */
export const WORK: WorkItem[] = [
  {
    slug: "azimuth",
    title: "Azimuth",
    kind: "Investigation",
    alsoKinds: ["Dashboard"],
    topic: "Multi-chain forensics · AI agent · 8+ networks",
    date: "Dec 2026",
    summary:
      "An open-source multi-chain investigation agent that turns a wallet address or transaction hash into a cited, replayable report in seconds.",
    keyFinding:
      "Completed 12/12 golden-set wallet investigations with 100% fact citation coverage, 0% false positives on benign wallets, and a 13.2s median runtime.",
    stats: [
      { value: "12/12", label: "golden-set wallets completed with 0 dropped claims" },
      { value: "100%", label: "fact-claim citation coverage (0% false positives on benign wallets)" },
      { value: "13.2s", label: "median end-to-end investigation runtime" },
    ],
    tools: [
      "Python",
      "FastAPI",
      "React",
      "SQLite",
      "Fireworks Nexus",
      "TronGrid",
      "Etherscan V2",
      "Solana RPC",
      "THORChain Midgard",
    ],
    links: [
      { label: "Open live app", href: "https://azimuth-a3h5.onrender.com/" },
      { label: "View on GitHub", href: "https://github.com/Fave-X/azimuth" },
    ],
    media: {
      type: "image",
      src: "/projects/azimuth.png",
      poster: "/projects/azimuth.png",
      alt: "Azimuth multi-chain blockchain investigation report interface",
      width: 1440,
      height: 900,
    },
    caseStudy: {
      question:
        "Tracing a drained wallet by hand means juggling multiple block explorers, exporting spreadsheets, calculating totals, and checking every citation — taking tens of minutes before analysis even begins. Can an open tool automate that first pass without inventing facts?",
      method: [
        "Built a FastAPI state machine covering INTAKE → PREFETCH → PLAN → ACT → OBSERVE → DECIDE → SYNTHESIZE → VALIDATE with strict budgets on turns, tool calls, and wall-clock time.",
        "Queries TRON (TronGrid), EVM networks (Ethereum, Arbitrum, Polygon, Avalanche, Optimism), Bitcoin (mempool.space), Solana RPC, and THORChain Midgard. Chains that cannot be reached are reported as coverage gaps, never as clean.",
        "Keeps all arithmetic, balance math, and risk scoring (R1–R8) deterministic in Python. AI is restricted to planning, query parameters, and plain-language synthesis — every factual claim must cite a stored transaction or query record.",
        "Logs every model turn (served model, tokens, cached tokens, TTFT, latency, estimated cost) directly inside the UI so routing decisions remain observable.",
        "Includes a wallet watchlist with 60s polling, browser notifications, Discord/generic HTTPS webhooks, and one-click Markdown, CSV, and JSON exports.",
      ],
      findings: [
        {
          title: "12/12 golden set with strict citation checks",
          body: "Across 12 live investigations spanning EVM, TRON, and Bitcoin, Azimuth completed 12/12 runs, kept 157 claims with 0 dropped, hit 100% fact-claim citation coverage, matched 11/12 ground-truth groups, and posted a 0% false-positive rate on 4 benign wallets.",
        },
        {
          title: "Measured speed vs. cost trade-off",
          body: "On an identical-fixture A/B benchmark (5 alternating runs per arm), pinning synthesis to the Ultra-fast router cut median wall clock by 49.7% (1,584 ms vs 3,147 ms) and TTFT by 73.3% (581 ms vs 2,177 ms) at 98.2% warm-cache input and ~1.5× estimated cost.",
        },
        {
          title: "Fails safely without AI",
          body: "If live inference is unavailable or returns invalid output, Azimuth automatically falls back to a deterministic backup writer assembled directly from stored on-chain facts — so every sentence stays cited and true.",
        },
      ],
      limits: [
        "Read-only tool: it never signs transactions, requests private keys, or attributes wallet ownership or intent.",
        "The live Render free tier can take roughly 25–35 seconds to wake from sleep on first visit.",
        "Estimated inference costs are derived from token counts and a published price table dated 2026-12-15; latency and token counts are measured.",
        "Unreachable chain endpoints are explicitly flagged as gaps rather than assumed empty.",
      ],
    },
  },
  {
    slug: "stockledger",
    title: "StockLedger",
    kind: "Dashboard",
    alsoKinds: ["Research"],
    topic: "Tokenised equities · 140+ stocks · 5 chains",
    date: "Dec 2026",
    summary:
      "An on-chain investigative terminal tracking 140+ tokenised stocks, ETFs, and pre-IPO shares across five issuers and five blockchains — separating issued supply from real trading and execution depth.",
    keyFinding:
      "Separates headline minted supply from real DEX trading volume, live TradFi reference spreads, and actual $5K–$1M trade-execution slippage across chains.",
    stats: [
      { value: "140+", label: "tokenised stocks, ETFs and pre-IPO shares tracked (159+ deployments)" },
      { value: "5 × 5", label: "5 issuers tracked across Solana, Ethereum, Gnosis, Base and Arbitrum" },
      { value: "$5K–$1M", label: "interactive trade-slippage simulator and fragmentation score" },
    ],
    tools: ["React", "TypeScript", "Express", "DexScreener", "Public RPC nodes", "Vercel"],
    links: [
      { label: "Open live app", href: "https://stockledger-tracker.vercel.app" },
      { label: "View on GitHub", href: "https://github.com/Fave-X/stockledger" },
    ],
    media: {
      type: "image",
      src: "/projects/stockledger.png",
      poster: "/projects/stockledger.png",
      alt: "StockLedger Execution Lab comparing tokenised NVDA trade slippage across Solana, Ethereum, and Arbitrum",
      width: 1560,
      height: 910,
    },
    caseStudy: {
      question:
        "Tokenised stocks often headline large minted-supply numbers, but how much of that supply actually trades openly, how close are pool prices to real stock markets, and what happens when you try to trade $50K or $250K on-chain?",
      method: [
        "Tracks 159+ on-chain deployments representing 140+ underlying equities, ETFs, and pre-IPO shares across Solana, Ethereum, Gnosis, Base, and Arbitrum.",
        "Combines public RPC supply reads with live DEX pool volume, liquidity depth, and TradFi reference price spreads using zero required API keys.",
        "Classifies deployments by real activity (active trading, liquid-quiet, thin depth, or locked/dormant) rather than lumping every minted token together.",
        "Includes an interactive Execution Lab ($5K–$1M slippage simulator + HHI fragmentation score), cross-issuer underlying comparisons, adapter health diagnostics, and one-click verifiable Markdown briefs.",
      ],
      findings: [
        {
          title: "Issued supply rarely equals tradable depth",
          body: "Side-by-side comparisons reveal tokens with large on-chain supply sitting behind identity-checked walls with zero open DEX pools, alongside thin pools trading far from regular stock-market prices.",
        },
        {
          title: "Venue choice dramatically changes trade cost",
          body: "Testing the same underlying stock across chains shows wide slippage gaps as order size grows from $5K toward $1M — turning cross-chain pool comparison into an immediate execution check.",
        },
        {
          title: "Built-in data-source transparency",
          body: "Live adapter health checks expose which RPC and DEX feeds are returning fresh data versus falling back to a snapshot baseline, so readers always know data freshness.",
        },
      ],
      limits: [
        "Measures public on-chain DEX pools and reported total supply — it cannot see private OTC desks, centralized exchange books, or permissioned off-chain transfers.",
        "When public RPC or market endpoints rate-limit, individual metrics fall back to the last captured snapshot and flag that status visibly.",
        "Regular-market reference prices reflect listed trading hours, while on-chain pools continue trading 24/7.",
      ],
    },
  },
  {
    slug: "titrate",
    title: "Titrate",
    kind: "Investigation",
    alsoKinds: ["Dashboard"],
    topic: "Solana · Volume authenticity · 65 pools",
    date: "Dec 2026",
    summary:
      "A Solana long-tail volume authenticity census that audits wallet concentration and two-way churn underneath CoinGecko's anomaly flags.",
    keyFinding:
      "Across 65 stratified Solana pools ($450.1M reported 24h volume), 86.37% of sampled USD volume was non-organic flow — while CoinGecko's anomaly flag alone caught 1.79% of swaps.",
    stats: [
      { value: "86.37%", label: "of sampled USD volume across 65 Solana pools is non-organic flow" },
      { value: "1.79%", label: "of 17,514 swaps flagged by CoinGecko is_anomalous alone (314 swaps)" },
      { value: "82", label: "SHA-256 receipts with Ed25519 signature and offline judge tour" },
    ],
    tools: ["CoinGecko API", "Solana RPC", "Python", "React", "TypeScript"],
    links: [
      { label: "Open live app", href: "https://titrate-lab.vercel.app" },
      { label: "View on GitHub", href: "https://github.com/Fave-X/titrate" },
      { label: "Watch demo", href: "https://youtu.be/J-T21i0yQw0" },
    ],
    media: {
      type: "image",
      src: "/projects/titrate.png",
      poster: "/projects/titrate.png",
      alt: "Titrate Solana volume authenticity census hero dashboard",
      width: 1440,
      height: 900,
    },
    caseStudy: {
      question:
        "Reported 24-hour trading volume on long-tail Solana pools can look huge. How much of it reflects broad, directional demand versus concentrated wallets cycling the same capital back and forth?",
      method: [
        "Sampled 65 stratified long-tail Solana pools ($450.1M reported 24h volume; 17,514 swaps) using CoinGecko's latest 300-swap window per pool captured on 9 Dec 2026.",
        "Paired CoinGecko's `is_anomalous` flag with two deterministic structural metrics: wallet concentration (unique wallets and top-5 wallet share) and two-way recycled USD churn.",
        "Sorted every pool into five calibrated structural signal bands (`ORGANIC-BROAD` through `ANOMALY-POLLUTED`) described explicitly as data signals, not allegations of intent.",
        "Sealed the census with 82 SHA-256 receipts, an RFC 8032 Ed25519 signature, 7/7 Solana RPC signer checks, and an offline zero-key `/judge` tour.",
      ],
      findings: [
        {
          title: "Most sampled volume is recycled flow",
          body: "Out of $450.1M in reported 24h volume across the 65-pool sample, 86.37% of sampled USD volume qualified as non-organic flow (two-way recycled volume plus anomalous swaps), leaving an estimated $61.8M in net-directional volume.",
        },
        {
          title: "Anomaly tags miss structural churn",
          body: "CoinGecko's `is_anomalous` flag caught 314 of 17,514 swaps (1.79%). Adding wallet concentration and two-way recycling exposes heavy flow concentration even in pools that look quiet on simple anomaly flags.",
        },
        {
          title: "Independent offline verification",
          body: "Every pool drawer exports shareable 1200×675 PNG/SVG summary cards alongside 82 verifiable SHA-256 receipts and a signed census bundle anyone can verify without API keys.",
        },
      ],
      limits: [
        "Covers a 300-swap snapshot window per pool captured on 9 Dec 2026 rather than continuous full-history indexing.",
        "Non-organic volume combines two-way recycled USD volume and `is_anomalous` volume at the swap-window level — it is a structural signal, not a claim about trader intent.",
        "High-frequency market making can produce genuine two-way churn without wash-trading intent.",
      ],
    },
  },
  {
    slug: "venier",
    title: "Venier",
    kind: "Investigation",
    alsoKinds: ["Dashboard"],
    topic: "Solana · Swap execution forensics · 25 wallets",
    date: "Dec 2026",
    summary:
      "A deterministic post-trade execution auditor for Solana wallets that measures hidden slippage, routing leaks, and shallow-pool fills against strictly pre-trade candles.",
    keyFinding:
      "Across 25 active Solana wallets and 200 scored swaps ($181,885 traded), users paid $514.92 in hidden execution costs (28.31 bps VWAP) despite ~$0.001 advertised gas.",
    stats: [
      { value: "$514.92", label: "hidden execution cost measured across 25 wallets / 200 swaps" },
      { value: "28.31 bps", label: "volume-weighted hidden slippage despite ~$0.001 gas" },
      { value: "522", label: "SHA-256 CoinGecko receipts verifiable offline in Python" },
    ],
    tools: ["Python", "CoinGecko API", "Solana RPC", "React", "TypeScript"],
    links: [
      { label: "Open live app", href: "https://usevenier.vercel.app" },
      { label: "View on GitHub", href: "https://github.com/Fave-X/venier" },
      { label: "Watch demo", href: "https://youtu.be/QvOtfIqMV4w" },
    ],
    media: {
      type: "image",
      src: "/projects/venier.png",
      poster: "/projects/venier.png",
      alt: "Venier Solana swap execution forensics homepage and 25-wallet study",
      width: 1440,
      height: 900,
    },
    caseStudy: {
      question:
        "Solana swap screens highlight ~$0.001 in network gas. How much money do traders actually lose to hidden slippage, shallow pools, and suboptimal DEX routing?",
      method: [
        "Benchmarks every swap's realized fill price against the strictly pre-trade CoinGecko pool candle (1s / 1m prior close plus cross-pool canonical token OHLCV) so a trade never grades itself.",
        "Grades every swap deterministically across six states (`FAIR`, `THIN-BOOK`, `ROUTING-LEAK`, `ADVERSE-FILL`, `SANDWICH-PATTERN`, `INCOMPLETE`) with zero AI guessing.",
        "Ran a 25-wallet / 200-swap mainnet cohort study plus a 3-wallet offline-verifiable `/judge` benchmark (41 swaps across 8 DEX venues, 220 SHA-256 receipts).",
        "Confirms on-chain slots via Solana mainnet RPC and publishes sanitized `curl` commands and SHA-256 receipts verifiable offline with a single Python command.",
      ],
      findings: [
        {
          title: "A third of sampled swaps lost more than 50 bps",
          body: "Across 200 scored swaps ($181,884.95 traded), 67 swaps (33.5%) lost more than 50 bps (34 `ROUTING-LEAK`, 33 `ADVERSE-FILL`), and 9 swaps (4.5%) lost more than 100 bps.",
        },
        {
          title: "Wide gap between Solana DEX venues",
          body: "Among qualified venues (≥3 swaps), PumpSwap posted the highest hidden cost (43.49 bps VWAP; $272.94 across 177 swaps), while ZeroFi stayed tightest at 2.21 bps VWAP and Orca averaged 11.25 bps across $106.6K in volume.",
        },
        {
          title: "Tokenised stocks executed tightly",
          body: "4 weekday regular-hours xStocks RWA swaps averaged 1.66 bps ($0.11 lost), and 9 weekend xStocks swaps averaged 5.21 bps ($6.46 lost) — both staying inside the `FAIR` band.",
        },
      ],
      limits: [
        "Post-trade scoring relies on strictly pre-trade candle availability; swaps lacking aligned prior candles are marked `INCOMPLETE` rather than estimated.",
        "Sandwich-pattern detection flags objective same-pool bracketing within ≤2 Solana slots (or ≤1s fallback) without attributing trader intent.",
        "Small-sample venues with fewer than 3 swaps are reported separately and excluded from venue rankings.",
      ],
    },
  },
  {
    slug: "binance-hack-tron-trace",
    title: "Following the Binance hack money on Tron",
    kind: "Investigation",
    topic: "Fund tracing · Tron · THORChain",
    date: "Nov 2026",
    summary:
      "A transaction-by-transaction trace of the Tron side of the October 2026 Binance hack, built only from public blockchain data.",
    keyFinding:
      "Found 9 Ethereum and Bitcoin receiving addresses through THORChain deposit memos, none of which were on the FBI's published list.",
    stats: [
      { value: "222", label: "Tron wallets linked to the theft" },
      { value: "684.6M TRX", label: "about $205M, paid out by a single wallet" },
      { value: "9", label: "ETH/BTC receivers not on the FBI list" },
    ],
    tools: ["TronGrid", "Tronscan", "THORChain vault data"],
    links: [
      {
        label: "Read the full trace",
        href: "https://paragraph.com/@favedigitals/following-the-binance-hack-money-on-tron",
      },
    ],
    caseStudy: {
      question:
        "About $628M left Binance's Tron wallet on 29 October 2026. The FBI published more than 600 attacker addresses on Ethereum, Bitcoin and Solana, but none on Tron. Where did the Tron funds go?",
      method: [
        "Started at Binance's own Tron wallet and followed every hop with TronGrid and Tronscan, recording sender, receiver and transaction hash for each step.",
        "Read the memo on each THORChain deposit, which names the destination address on the other chain, and confirmed the vaults against THORChain's own vault list.",
        "Checked every publicly reported figure that could be verified on-chain: the amount stolen on Tron, both Tether freezes, and TRM Labs' estimate of USDT swapped through DEXs. All matched exactly.",
        "Compared destinations against the FBI alert of 31 October 2026.",
      ],
      findings: [
        {
          title: "USDT was converted before the second freeze",
          body: "612.7M USDT moved to the first attacker wallet. Tether froze the 312.7M left there. Of the 300M forwarded, 234M was swapped to TRX through a DEX router in 16 transactions over 27 minutes, before a second freeze caught the last 66.0M.",
        },
        {
          title: "One wallet ran the payouts",
          body: "The TRX was pooled, split across five staging wallets, then fed one at a time into a single payout wallet. It sent 684.6M TRX in 1,112 payments to 219 wallets over 51 hours, with at least one payment in each of 52 consecutive hours, while bots spammed it with address-poisoning dust.",
        },
        {
          title: "THORChain was the main exit",
          body: "Wallets funded by the payout wallet made 698 deposits into five THORChain vaults. The deposit memos named 9 Ethereum and Bitcoin receiving addresses, none of them on the FBI list. Other routes were a DEX router, Bitget Wallet's swap router, and a further layer of 932 wallets.",
        },
      ],
      limits: [
        "Destination amounts come from 32 of the funded wallets, so they are minimums.",
        "Some THORChain deposits were refunded after THORChain halted Tron trading on 31 October.",
        "These links show where money moved. They do not show who controls a wallet.",
        "An anonymous monitoring report on HackMD first named the opening Tron addresses (steps 1 to 3). This trace continues from there.",
      ],
    },
  },
  {
    slug: "dollar-rails",
    title: "Dollar Rails",
    kind: "Dashboard",
    alsoKinds: ["Research"],
    topic: "Stablecoins · 14 coins · 14 chains",
    date: "Nov 2026",
    summary:
      "A live multi-chain stablecoin dashboard built on free data, asking where digital dollars sit, how they move, and who actually holds them.",
    keyFinding:
      "Ethereum and Tron hold 83% of tracked supply, but payment-sized transfers cluster on chains where a transfer costs a fraction of a cent.",
    stats: [
      { value: "83%", label: "of $272.1B tracked supply sits on Ethereum + Tron" },
      { value: "$2.18", label: "typical walk-in USDT transfer fee on Tron, vs $0.0011 on Solana" },
      { value: "96.9%", label: "of filtered Ethereum volume comes from 3.8% of transfers (>$100k)" },
    ],
    tools: ["DefiLlama", "CoinGecko", "Public RPC nodes", "Blockscout", "Tronscan"],
    links: [
      { label: "Open live dashboard", href: "https://dollar-rails.vercel.app/" },
      {
        label: "Read the write-up",
        href: "https://paragraph.com/@favedigitals/where-stable-coins-sit-isnt-where-they-move",
      },
    ],
    media: {
      type: "video",
      src: "/media/dollar-rails-walkthrough.mp4",
      poster: "/projects/dollar-rails.jpg",
      alt: "Walkthrough of the Dollar Rails stablecoin dashboard",
      width: 1920,
      height: 1080,
    },
    caseStudy: {
      question:
        "Most stablecoin dashboards answer one question: how much sits on each chain. I wanted to know where those dollars actually move, what moving them costs, and who controls the biggest balances.",
      method: [
        "Tracks 14 stablecoins across 14 chains using only free sources: DefiLlama, CoinGecko, public RPC nodes, Blockscout and Tronscan. No paid APIs.",
        "Fees come from what real senders paid for ordinary transfers in recent blocks.",
        "Transfer sizes come from a 24-hour sample, filtered to remove mints, burns, self-transfers, dust under $1, and senders appearing five or more times (mostly bots and exchange hot wallets).",
        "Issuance is measured as daily change in supply, not zero-address mints. USDT issues through its own Issue and Redeem events, and Circle's CCTP burns on one chain and mints on another, so mint counting gets both wrong.",
        "An address registry links the largest holders to public sources so concentration can be read as custodial or not.",
      ],
      findings: [
        {
          title: "Supply sits in two places",
          body: "The 14 tracked stablecoins hold $272.1B. Ethereum has $133.1B and Tron $93.6B, together 83%. USDT ($176.0B) is more than 2.5 times USDC ($68.5B).",
        },
        {
          title: "Tron is the expensive rail for walk-in senders",
          body: "A USDT transfer paid by burning TRX costs about $2.18, rising to $4.31 if the recipient has never held USDT. Solana and Base cost $0.0011 and $0.0014. Exchanges avoid this by staking or renting energy, which is why Tron stays popular.",
        },
        {
          title: "Cheaper chains carry the small payments",
          body: "The median filtered transfer is $27 on Solana and $42 on BNB Chain, against $216 on Ethereum and $324 on Tron. On Ethereum, transfers above $100k are 3.8% of transfers but 96.9% of volume, so it behaves more like a settlement layer.",
        },
        {
          title: "Much of the whale concentration is custodial",
          body: "The top 100 holders control 52.4% of USDT and USDC on Ethereum. The registry identifies 80% of that value, and exchanges hold 62% of what is identified. One Binance hot wallet holds about $14.2B. On Tron, the top 100 hold just 8.9%, and only 26.6% of it is identified so far.",
        },
      ],
      limits: [
        "Transfer data is sampled, not complete: 4,750 transfers on Ethereum, 975 on Tron (about 36 seconds of activity) and 374 on Solana. The direction is clear; exact percentages will move.",
        "Supply fell on most chains over the 30 days to 3 Nov, a window that includes the 29 Oct Binance hack. I have not separated the hack's effect from normal market activity, so I draw no causal conclusion.",
        "Tron attribution is weak. Improving it is the next priority.",
      ],
    },
  },
  {
    slug: "trenchlab",
    title: "TrenchLab",
    kind: "Dashboard",
    topic: "Solana · Read-only pool scanner & outcome lab",
    date: "Dec 2026",
    archived: true,
    summary:
      "A read-only Solana memecoin pool scanner and 24-hour outcome lab that logs every passed and filtered pool so safety rules can be tested against real results.",
    stats: [
      { value: "5 min", label: "automated read-only scan cycle over new and trending Solana pools" },
      { value: "24h", label: "post-scan price outcome tracking stored locally in SQLite" },
    ],
    tools: ["Python", "SQLite", "GeckoTerminal", "RugCheck", "GoPlus"],
    links: [{ label: "View on GitHub", href: "https://github.com/Fave-X/trenchlab" }],
    caseStudy: {
      question:
        "Token safety filters get shared constantly on social media, but rarely tested against what happens afterwards. Do those rules actually screen out losers — or accidentally cut winners too?",
      method: [
        "Runs a strictly read-only pipeline every 5 minutes (SCOUT → ANALYST → AUDITOR → LOGGER → LAB) — it never signs transactions, touches a wallet, or asks for a private key.",
        "Pulls new and trending Solana pools from GeckoTerminal and applies liquidity, volume, age, unique-buyer, and anti-wash filters.",
        "Scores survivors 0–100, then runs RugCheck and GoPlus safety audits (rejecting active mint/freeze authority, unlocked LP, >30% top-10 concentration, danger flags, and missing/unknown data).",
        "Logs every pool — passed or killed — with exact reasons to a local SQLite database and samples prices for 24 hours.",
      ],
      findingsLabel: "What it evaluates",
      findings: [
        {
          title: "Rules tested against real outcomes",
          body: "The built-in report measures which safety filters actually eliminate losing pools, whether the 0–100 score predicts future price movement, and which stop/trailing exit rules hold up after trading costs.",
        },
      ],
      limits: [
        "Local research tool only — it never executes trades or provides financial advice.",
        "Unknown or missing third-party safety data triggers a strict reject rule, which trades recall for caution.",
      ],
    },
  },
  {
    slug: "stablecoin-revenue-defensibility",
    title: "Revenue defensibility for stablecoins",
    kind: "Research",
    topic: "Stablecoins · Market structure",
    date: "Aug 2026",
    archived: true,
    summary:
      "An argument that a stablecoin's moat depends on who has to decide for supply to move, not on how many wallets hold it.",
    keyFinding:
      "On Hyperliquid, a validator vote gave USDH the mandate, yet its supply stalled near $100M while USDC grew to about $5B on the same platform.",
    stats: [
      { value: "4", label: "kinds of decision-maker behind stablecoin supply" },
      { value: "~$100M vs ~$5B", label: "USDH vs USDC on Hyperliquid after the vote" },
    ],
    tools: ["DefiLlama", "Governance records"],
    links: [
      {
        label: "Read the essay",
        href: "https://paragraph.com/@favedigitals/revenue-defensibility-for-stablecoin",
      },
    ],
    caseStudy: {
      question:
        "Stablecoin moats are usually judged by holder count. Is that the right unit of analysis?",
      method: [
        "Split stablecoin supply by who controls the decision to move it: individual holders, treasury allocators, platform governors, and protocol integrators.",
        "Tested the frame against four cases: USDT, Ethena's USDtb, Hyperliquid's USDH, and MakerDAO's USDC exposure, using DefiLlama history and governance records.",
      ],
      findings: [
        {
          title: "Decision points, not wallets",
          body: "A hundred million retail wallets routed through three custodians are closer to three decision points. The proposed measure is decision-point concentration: a Herfindahl-style index with decision-makers, not addresses, as the unit.",
        },
        {
          title: "A mandate is not liquidity",
          body: "Hyperliquid's validators chose a native issuer for USDH, but supply stalled near $100M while USDC grew to about $5B. Circle kept the position by matching the yield-sharing terms, so its margin compressed even though nobody switched.",
        },
        {
          title: "Switching is slower than it looks",
          body: "MakerDAO governance rejected diversifying away from USDC in March 2023. USDC in the Peg Stability Module still fell from over $2B to under $500M by that August, through gradual substitution rather than a clean swap.",
        },
      ],
      limits: [
        "Holder counts for USDT come from Tether's own reporting, not an independent audit.",
        "The closing prediction is meant to be falsifiable: a stablecoin distributed by governance mandate will lose share back to the incumbent within a year once the incumbent matches the economics.",
      ],
    },
  },
  {
    slug: "adi-chain-live-dashboard",
    title: "ADI Chain Live Dashboard",
    kind: "Dashboard",
    topic: "ADI Chain (chain ID 36900)",
    date: "2026",
    archived: true,
    summary:
      "A live analytics dashboard for ADI Chain that reads price and market data alongside on-chain activity from the chain's own explorer and RPC.",
    keyFinding:
      "In its first 338 days after mainnet, ADI Chain processed 3.19M transactions across 713,857 addresses, about 9,400 transactions a day.",
    stats: [
      { value: "3.19M", label: "transactions since mainnet on 9 Dec 2025" },
      { value: "713,857", label: "addresses that have interacted with the chain" },
      { value: "~7.4s", label: "average block time" },
    ],
    tools: ["React", "Vite", "Chart.js", "Tailwind CSS", "Blockscout API", "CoinGecko", "ADI RPC"],
    links: [{ label: "Open live dashboard", href: "https://adi-dashboard-sandy.vercel.app/" }],
    media: {
      type: "video",
      src: "/media/ADI-live-dashboard.mp4",
      poster: "/projects/adi-chain-live-dashboard.png",
      alt: "ADI Chain live analytics dashboard",
      width: 1920,
      height: 1008,
    },
    needsFindings: true,
    caseStudy: {
      question:
        "What does activity on ADI Chain look like in real time, and can it be tracked reliably with public endpoints only?",
      method: [
        "Market data from CoinGecko (coin ID adi-token); blocks, transactions and addresses from ADI's Blockscout API and RPC.",
        "Built with React, Vite, Chart.js and Tailwind CSS, and deployed on Vercel.",
      ],
      findings: [
        {
          title: "Steady base load, early in its life",
          body: "As of 12 Nov 2026, ADI's explorer reports 3,188,679 transactions over 1.95M blocks since mainnet on 9 Dec 2025, an average of about 9,400 transactions a day across 338 days.",
        },
        {
          title: "Many addresses, few transactions each",
          body: "713,857 addresses have interacted with the chain, about 4.5 transactions per address on average. A ratio this low often points to many one-off wallets. Weekly active addresses would test that, and it is the next metric to add.",
        },
        {
          title: "Rebuilt after hardening the data layer",
          body: "The first version ran into CORS limits, uneven data granularity on the 24-hour view, and a circuit-breaker bug. The dashboard was rebuilt from scratch on React, Vite and Tailwind with those fixed.",
        },
      ],
      limits: [
        "Figures on this page are from ADI's Blockscout explorer API, read on 12 Nov 2026.",
        "Address counts include every address that ever interacted, not unique people.",
        "Depends on the availability of ADI's public explorer and RPC endpoints.",
      ],
    },
  },
  {
    slug: "adi-chain-overview",
    title: "ADI Chain Overview",
    kind: "Dashboard",
    topic: "ADI Chain · Dune Analytics",
    date: "2026",
    archived: true,
    summary: "An on-chain overview of ADI Chain, written in DuneSQL and published on Dune Analytics.",
    tools: ["Dune Analytics", "DuneSQL"],
    links: [{ label: "View on Dune", href: "https://dune.com/favedigitals/adi-chain-overview" }],
    media: {
      type: "video",
      src: "/media/ADI-chain-overview.mp4",
      poster: "/projects/adi-chain-overview.png",
      alt: "ADI Chain Overview dashboard on Dune",
      width: 1920,
      height: 1008,
    },
    needsFindings: true,
    caseStudy: {
      question: "What does ADI Chain's on-chain activity look like at a glance?",
      method: ["Queries written in DuneSQL and published as a public Dune dashboard."],
      findingsLabel: "What it covers",
      findings: [
        {
          title: "Chain-level overview",
          body: "A public Dune dashboard summarising ADI Chain activity, kept alongside the live dashboard above.",
        },
      ],
      limits: ["Dune's free tier runs queries on demand, so figures reflect the last run."],
    },
  },
  {
    slug: "l0st-n-f0und",
    title: "L0st N F0und (LNF0) on-chain study",
    kind: "Dashboard",
    topic: "NFTs · Ethereum · 888-piece ERC-721",
    date: "2026",
    archived: true,
    summary:
      "A 20-query Dune study of the LNF0 NFT collection: holders, supply, sales and the wallets that never sold.",
    tools: ["Dune Analytics", "DuneSQL"],
    links: [
      {
        label: "View on Dune",
        href: "https://dune.com/favedigitals/l0st-n-f0und-lnf0-complete-on-chain-analytics",
      },
    ],
    media: {
      type: "video",
      src: "/media/L0st-N-F0und-(LNF0).mp4",
      poster: "/projects/l0st-n-found.png",
      alt: "L0st N F0und on-chain analytics dashboard on Dune",
      width: 1920,
      height: 1008,
    },
    needsFindings: true,
    caseStudy: {
      question:
        "Who actually holds LNF0, an 888-piece ERC-721 collection on Ethereum, and how has trading behaved since mint?",
      method: [
        "20 DuneSQL queries against the collection contract (0x2630…CB14) on Ethereum.",
        "Covers unique holders, total supply, average sale price in ETH, daily sales volume, most active wallets, and minters who never transferred out.",
      ],
      findingsLabel: "What it covers",
      findings: [
        {
          title: "Holder behaviour, not just price",
          body: "Alongside sales and volume, the study isolates wallets that minted and never sold, a direct read on long-term holders.",
        },
      ],
      limits: ["Dune's free tier runs queries on demand, so figures reflect the last run."],
    },
  },
];

export const WORK_KINDS: WorkKind[] = ["Dashboard", "Investigation", "Research"];

export function getWork(slug: string): WorkItem | undefined {
  return WORK.find((item) => item.slug === slug);
}

export function workKinds(item: WorkItem): WorkKind[] {
  return [item.kind, ...(item.alsoKinds ?? [])];
}

/** Exhibit letter for a position in WORK (A, B, C...). */
export function exhibitLetter(index: number): string {
  return String.fromCharCode(65 + index);
}
