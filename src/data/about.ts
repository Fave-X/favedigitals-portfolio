import type { TimelineEntry, ToolProof } from "@/lib/types";

export const ABOUT_COPY: string[] = [
  "I'm Favour, a blockchain analyst working as FaveDigitals. I investigate on-chain activity and build live, verifiable data tools from public blockchain records — publishing how I got each number and where the data runs out.",
  "My background is in lab analysis, so I work the same way on-chain: state the question, document the method, cross-check every figure that can be checked, and say plainly what the data cannot show.",
];

/** Web3 timeline. Years are owner-stated. */
export const TIMELINE: TimelineEntry[] = [
  {
    when: "2026",
    what: "Blockchain investigations, live data tools and research",
    detail:
      "Built Azimuth, StockLedger, Titrate, Venier, TrenchLab, Dollar Rails and ADI Chain dashboards, plus the Binance-hack trace on Tron and stablecoin market-structure research.",
  },
  {
    when: "2025",
    what: "Co-organiser, BlockFest Africa",
    detail: "Helped run one of Africa's large-scale Web3 conferences.",
  },
  {
    when: "2023 →",
    what: "Protocol testing and community support",
    detail: "Tested 50+ DeFi, Layer 2 and AI protocols including zkSync, Starknet, t3rn, XION and Somnia, and supported users of Union, Somnia and other testnets.",
  },
];

/** Each tool is listed with the work that shows it in use. */
export const TOOL_PROOF: ToolProof[] = [
  { tool: "Python, FastAPI, SQLite", proof: ["azimuth", "venier", "trenchlab"] },
  { tool: "React, TypeScript, Vite, Tailwind", proof: ["azimuth", "stockledger", "titrate", "adi-chain-live-dashboard"] },
  { tool: "Applied AI & citation validation", proof: ["azimuth"] },
  { tool: "TronGrid, Etherscan V2, Solana RPC, THORChain", proof: ["azimuth", "binance-hack-tron-trace", "titrate", "venier"] },
  { tool: "CoinGecko, DefiLlama, DexScreener, Blockscout", proof: ["stockledger", "dollar-rails", "titrate", "venier", "adi-chain-live-dashboard"] },
  { tool: "SQL (DuneSQL) & Dune Analytics", proof: ["adi-chain-overview", "l0st-n-f0und"] },
  { tool: "Research writing", proof: ["binance-hack-tron-trace", "dollar-rails", "stablecoin-revenue-defensibility"] },
];

/** Additional tools Favour uses across investigations and monitoring. */
export const ALSO_USES = ["Power BI", "Arkham", "Glassnode", "RugCheck", "GoPlus"];
