/** Community task list. Pure, no imports. */
export type Task = { id: string; label: string; detail: string; href: string; kind: "x" | "telegram" | "discord" | "link" };

/** The single task on the site: the official POLYX NFT post on X. */
export function buildTasks(nftPost: { id: string; postUrl: string }): Task[] {
  if (!nftPost.id || !nftPost.postUrl) return [];
  return [
    {
      id: nftPost.id,
      label: "Like, repost or quote the POLYX NFT post",
      detail: "Open the NFT post on X, like it, repost or quote it, then submit your link",
      href: nftPost.postUrl,
      kind: "x",
    },
  ];
}

/** Drop saved ticks for tasks that no longer exist. */
export function prunedDone(saved: unknown, tasks: readonly Task[]): string[] {
  if (!Array.isArray(saved)) return [];
  const ids = new Set(tasks.map((t) => t.id));
  return saved.filter((id): id is string => typeof id === "string" && ids.has(id));
}

/**
 * Normalizes a submitted X post link. Accepts x.com or twitter.com status URLs
 * (with or without https, www or mobile) and returns the canonical
 * https://x.com/<user>/status/<id> form, or null when it is not a post link.
 */
export function normalizeXPostUrl(raw: string): string | null {
  const s = raw.trim();
  if (!s) return null;
  const m = s.match(/^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15}|i(?:\/web)?)\/status(?:es)?\/(\d{5,25})(?:[/?#].*)?$/i);
  if (!m) return null;
  const user = /^i(\/web)?$/i.test(m[1]) ? "i" : m[1];
  return `https://x.com/${user}/status/${m[2]}`;
}
