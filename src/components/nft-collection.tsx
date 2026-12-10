import { useState } from "react";
import { CHAIN, NFT_COLLECTION, NFT_COLLECTION_EXPLORER_URL } from "@/config/polyx";
import { ArrowUpRight, Check, Copy } from "@/components/icons";
import { cn } from "@/lib/format";

function useCopy(value: string) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked */
    }
  };
  return { copied, copy };
}

function ContractRow({ compact = false }: { compact?: boolean }) {
  const { copied, copy } = useCopy(NFT_COLLECTION.address);
  return (
    <div className="flex items-stretch gap-2">
      <a
        href={NFT_COLLECTION_EXPLORER_URL}
        target="_blank"
        rel="noreferrer"
        title={`View on ${CHAIN.explorer}`}
        className={cn(
          "flex min-w-0 flex-1 items-center gap-2 rounded-2xl border border-line-strong bg-ink/70 px-3.5 py-2 font-mono text-fg transition hover:border-white/25",
          compact ? "min-h-12 text-[12px]" : "min-h-14 text-[13px] sm:text-[14px]",
        )}
      >
        <span className="break-all">{NFT_COLLECTION.address}</span>
        <ArrowUpRight className="size-3.5 shrink-0 text-faint" />
      </a>
      <button
        type="button"
        onClick={() => void copy()}
        aria-label="Copy NFT contract address"
        className={cn(
          "btn-ghost shrink-0 px-4 text-[13px]",
          compact ? "h-12" : "h-14",
          copied && "border-volt/50 text-volt",
        )}
      >
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
        <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
        <span className="sr-only sm:hidden">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}

/** Full NFT collection panel for the landing page. */
export function NftCollectionSection() {
  return (
    <section id="nft" className="wrap mt-6 md:mt-8">
      <div className="panel noise relative overflow-hidden p-6 sm:p-10">
        <div className="pointer-events-none absolute -top-32 -right-32 size-[380px] rounded-full bg-iris/15 blur-[100px]" />
        <div className="relative grid grid-cols-1 gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
          <div className="min-w-0">
            <span className="chip border-volt/25 bg-volt/[0.06] text-volt">
              <span className="live-dot size-1.5 rounded-full bg-volt" />
              NFT collection live
            </span>
            <h2 className="h-display mt-5 text-3xl leading-[1.05] sm:text-[40px]">The POLYX NFT collection.</h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
              Diamond-cut busts for the early POLYX believers, on {CHAIN.longName}. Check the contract on {CHAIN.explorer} before you mint.
            </p>
          </div>
          <div className="min-w-0">
            <p className="eyebrow text-[10px]">NFT contract ({CHAIN.name})</p>
            <div className="mt-3">
              <ContractRow />
            </div>
            <a
              href={NFT_COLLECTION.openseaUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-volt mt-3 h-14 w-full text-[15px]"
            >
              Mint / View on OpenSea
              <ArrowUpRight className="size-[18px]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Compact NFT collection card for the checker page. */
export function NftCollectionCard({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-2xl border border-line bg-surface/60 p-4 sm:p-5", className)}>
      <div className="flex items-center justify-between gap-3">
        <p className="eyebrow text-[10px]">POLYX NFT contract ({CHAIN.name})</p>
        <span className="chip border-volt/25 bg-volt/[0.06] text-volt">Live</span>
      </div>
      <div className="mt-3">
        <ContractRow compact />
      </div>
      <a
        href={NFT_COLLECTION.openseaUrl}
        target="_blank"
        rel="noreferrer"
        className="btn-volt mt-2.5 h-12 w-full text-[14px]"
      >
        Mint / View on OpenSea
        <ArrowUpRight className="size-4" />
      </a>
    </div>
  );
}
