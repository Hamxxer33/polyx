import { test } from "node:test";
import assert from "node:assert/strict";
import { buildTasks, normalizeXPostUrl, prunedDone } from "./tasks.ts";

const nftPost = { id: "nft-post", postUrl: "https://x.com/polyx_market/status/2130849224199643170" };

test("exactly one task: the POLYX NFT post", () => {
  const t = buildTasks(nftPost);
  assert.equal(t.length, 1);
  assert.equal(t[0].id, "nft-post");
  assert.equal(t[0].href, nftPost.postUrl);
  assert.equal(t[0].kind, "x");
});

test("prunes ticks from the removed tasks", () => {
  const t = buildTasks(nftPost);
  assert.deepEqual(prunedDone(["follow-x", "engage-post-2125156016644108697", "telegram", "nft-post"], t), ["nft-post"]);
  assert.deepEqual(prunedDone("nope", t), []);
});

test("accepts X and Twitter post links and normalizes them", () => {
  assert.equal(normalizeXPostUrl("https://x.com/someone/status/1234567890123"), "https://x.com/someone/status/1234567890123");
  assert.equal(normalizeXPostUrl("  twitter.com/Someone/status/1234567890123?s=46 "), "https://x.com/Someone/status/1234567890123");
  assert.equal(normalizeXPostUrl("https://mobile.twitter.com/a_b/statuses/1234567890123"), "https://x.com/a_b/status/1234567890123");
  assert.equal(normalizeXPostUrl("https://x.com/i/status/1234567890123"), "https://x.com/i/status/1234567890123");
});

test("rejects links that are not X posts", () => {
  for (const bad of ["", "hello", "https://x.com/someone", "https://example.com/a/status/1234567890123", "0x1234"]) {
    assert.equal(normalizeXPostUrl(bad), null, bad);
  }
});
