/**
 * ============================================================================
 *  POLYX: the ONE file to edit.
 * ============================================================================
 *
 *  Every name, address, rate, link and date the site shows comes from here.
 *  Anything marked  PLACEHOLDER  is waiting on real details from the team.
 *  Leaving a value as `null` or "" is always safe: the site hides that link or
 *  prints "To be announced" instead of inventing a number.
 *
 *  Server-side overrides (set in Vercel, no rebuild of this file needed):
 *    POLYX_RPC_URL              RPC for the chain below (defaults to the public RPC)
 *    POLYX_NFT_ADDRESS          NFT collection address (overrides nft.address)
 *    GOOGLE_FORM_ACTION         https://docs.google.com/forms/d/e/<id>/formResponse
 *    GOOGLE_FORM_WALLET_ENTRY   entry.<number> for the wallet question
 *    GOOGLE_FORM_ALLOCATION_ENTRY  optional entry.<number> for the computed allocation
 *  Client-side (VITE_ prefix, read at build time):
 *    VITE_WALLETCONNECT_PROJECT_ID  Reown / WalletConnect project id
 *    VITE_SITE_URL                  public origin, e.g. https://getpolyx.xyz (OG tags)
 * ============================================================================
 */

export type ChainKey = "arbitrum" | "base" | "ethereum" | "optimism" | "polygon";

/** Chain presets. Pick one with PROJECT.chain below; nothing else hardcodes a network. */
export const CHAINS = {
  arbitrum: {
    id: 42161,
    name: "Arbitrum",
    longName: "Arbitrum One",
    rpcUrl: "https://arb1.arbitrum.io/rpc",
    explorer: "Arbiscan",
    explorerUrl: "https://arbiscan.io",
    nativeSymbol: "ETH",
  },
  base: {
    id: 8453,
    name: "Base",
    longName: "Base",
    rpcUrl: "https://mainnet.base.org",
    explorer: "BaseScan",
    explorerUrl: "https://basescan.org",
    nativeSymbol: "ETH",
  },
  ethereum: {
    id: 1,
    name: "Ethereum",
    longName: "Ethereum Mainnet",
    rpcUrl: "https://ethereum-rpc.publicnode.com",
    explorer: "Etherscan",
    explorerUrl: "https://etherscan.io",
    nativeSymbol: "ETH",
  },
  optimism: {
    id: 10,
    name: "Optimism",
    longName: "OP Mainnet",
    rpcUrl: "https://mainnet.optimism.io",
    explorer: "Optimistic Etherscan",
    explorerUrl: "https://optimistic.etherscan.io",
    nativeSymbol: "ETH",
  },
  polygon: {
    id: 137,
    name: "Polygon",
    longName: "Polygon PoS",
    rpcUrl: "https://polygon-bor-rpc.publicnode.com",
    rpcBackup: "https://polygon.drpc.org",
    explorer: "PolygonScan",
    explorerUrl: "https://polygonscan.com",
    nativeSymbol: "POL",
  },
} as const;

export const PROJECT = {
  name: "POLYX",
  /** Operator wording used in Terms and Privacy, mid-sentence (lowercase "the"). */
  operator: "the POLYX team",
  /** PLACEHOLDER: official domain, shown in the safety notice. */
  domain: "getpolyx.xyz",
  /** PLACEHOLDER: public contact address. Empty hides it. */
  contactEmail: "" as string,
  /** Network the checker reads (Polygon PoS mainnet). */
  chain: "polygon" as ChainKey,
  /** Date the Terms and Privacy pages were last updated (display only). */
  legalUpdated: "9 November 2026",
} as const;

export const CHAIN = CHAINS[PROJECT.chain];

export const TOKEN = {
  name: "POLYX",
  /** Ticker without the $ */
  symbol: "POLYX",
  /** PLACEHOLDER: token not live yet. ERC-20 address once deployed. Empty = "Not deployed yet". */
  address: "" as string,
  decimals: 18,
  /** Whole tokens. 10 billion. */
  totalSupply: 10_000_000_000 as number | null,
  /** Community airdrop share of supply, in percent. */
  airdropPercent: 8 as number | null,
} as const;

export const NFT = {
  /** PLACEHOLDER */
  name: "POLYX Genesis",
  /** PLACEHOLDER: NFT not live yet. ERC-721 collection on CHAIN. Empty = NFT reads off, site shows "launching soon". */
  address: "" as string,
  /** PLACEHOLDER: collection size. null = TBA. */
  supply: null as number | null,
  /** PLACEHOLDER: marketplace link. Empty hides the button. */
  marketUrl: "",
} as const;

/**
 * Allocation = min(txCount, txCap) x perTx  +  nftCount x perNft
 */
export const RATES = {
  /** Tokens per counted transaction. */
  perTx: 230 as number | null,
  /** Tokens per NFT held. null = TBA until collection size is known. */
  perNft: null as number | null,
  /** Max transactions counted per wallet (anti-farm). null = no cap. */
  txCap: null as number | null,
  /** A wallet needs at least this many transactions OR one NFT to qualify. */
  minTx: 1,
} as const;

/**
 * PLACEHOLDER: social handles. Empty strings remove the link everywhere
 * (header, footer, tasks). Handles only, no @.
 */
export const SOCIALS: { x: string; telegram: string; discord: string; posts: readonly string[] } = {
  x: "polyx_market",
  telegram: "polyxmarkets",
  discord: "", // full invite URL
  /** Required X post interactions (like, comment and repost on every listed post). */
  posts: [
    "https://x.com/polyx_market/status/2125156016644108697?a=E1ZyTB-tZjgeXu_nzu4&s=19",
    "https://x.com/polyx_market/status/2125408585949794813?a=TaMuSoGsBgVNuyo7X1k&s=46",
  ],
};

/**
 * The POLYX NFT collection on Polygon. Shown on the site with a copy button and an OpenSea link.
 * Display only: this does NOT switch on NFT balance reads in the checker (that is NFT.address /
 * POLYX_NFT_ADDRESS), so allocation results stay exactly as before.
 */
export const NFT_COLLECTION = {
  address: "0xe7f6c566744fe2046ccb8a817cb71006466f8b77",
  openseaUrl: "https://opensea.io/collection/polyx-440942926?os_ref=Polyx_market",
} as const;

export const NFT_COLLECTION_EXPLORER_URL = `${CHAIN.explorerUrl}/address/${NFT_COLLECTION.address}`;

/** The one community task: like, repost or quote the official POLYX NFT post on X, then submit your link. */
export const NFT_POST_TASK = {
  id: "nft-post",
  postUrl: "https://x.com/polyx_market/status/2130849224199643170",
  tweetId: "2130849224199643170",
} as const;

/** Extra campaign tasks shown after the social ones. */
export const EXTRA_TASKS: { id: string; label: string; detail: string; href: string }[] = [];

/** PLACEHOLDER: schedule. ISO strings in UTC, or null for "To be announced". */
export const SCHEDULE = {
  checkerOpens: "2026-11-09T00:00:00Z" as string | null,
  snapshotAt: null as string | null,
  claimOpensAt: null as string | null,
  /** Wallet submissions close at this time. null = open until announced. */
  submissionsCloseAt: null as string | null,
} as const;

/** True once an NFT address is configured here (server env POLYX_NFT_ADDRESS can also switch reads on). */
export const NFT_LIVE = /^0x[a-fA-F0-9]{40}$/.test(NFT.address);

export const WALLET_RE = /^0x[a-fA-F0-9]{40}$/;

export const TBA = "TBA";

export const SITE_URL = (
  (import.meta.env?.VITE_SITE_URL as string | undefined) ?? `https://${PROJECT.domain}`
).replace(/\/+$/, "");
