import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { catalog } from "../src/app/(site)/_work/catalog.mjs";
import { stories } from "../src/app/(site)/_work/stories.mjs";
import { featured, results } from "../src/app/(site)/_work/results.mjs";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");
const site = (path) => read("src/app/(site)/" + path);

test("the homepage, walkthroughs and library point to identifiable project results", async () => {
  assert.match(await site("page.js"), /<FeaturedResult \/>/);
  assert.match(await site("proof/page.js"), /<Results \/>/);
  assert.match(await site("proof/page.js"), /id=\{story\.id\} key=\{story\.id\}>\s*<noscript>/);
  assert.doesNotMatch(await site("proof/Walkthrough.js"), /id=\{id\}/);
  assert.match(await site("_work/Results.js"), /href="\/proof#results"/);
  assert.match(await site("portfolio/Library.js"), /"\/proof#" \+ item.evidenceId/);
  const ids = results.map((entry) => entry.id);
  assert.equal(ids.length, new Set(ids).size);
  for (const { evidenceId } of catalog) {
    if (evidenceId) assert.ok(ids.includes(evidenceId), evidenceId);
  }
  for (const { id, type, name, source, tour } of results) {
    assert.match(id, /^[a-z]+(-[a-z]+)*$/);
    assert.ok(!stories.some((story) => story.id === id));
    const related = catalog.find((item) => item.evidenceId === id);
    assert.ok(related && related.name.startsWith(name), id);
    assert.equal(related.tour, tour);
    assert.ok(["Client project", "Internal validation", "Automated test"].includes(type));
    assert.ok(source.label && source.href);
    if (source.href.startsWith("/")) {
      assert.match(source.href, /^\/[a-z/-]+(#[a-z-]+)?$/);
      const [path, hash] = source.href.slice(1).split("#");
      const content = await site(path + "/page.js");
      if (hash) assert.ok(content.includes('id="' + hash + '"'));
    } else {
      assert.match(source.href, /^https:\/\/github\.com\/irsiya247\/stlautomate-next\/blob\/[0-9a-f]{40}\/tests\/[a-z-]+\.test\.mjs$/);
    }
  }
});

test("the featured rating belongs to one named project and quotes its published review", async () => {
  assert.equal(featured.id, "client-review");
  assert.equal(featured.type, "Client project");
  assert.equal(featured.source.href, "/automation-fix-sprint#upwork-review");
  const { review, fields } = featured;
  assert.deepEqual([review.platform, review.period, review.score], ["Upwork", "June 2026", 5]);
  const original = (await site("automation-fix-sprint/page.js")).split('id="upwork-review"')[1].split("</section>")[0];
  for (const text of [review.quote, review.author, review.organization]) assert.ok(original.includes(text), text);
  assert.deepEqual(fields, ["Call duration", "Sentiment", "Call summary", "Recording link"]);
  assert.match(original, /call duration, sentiment analysis, AI summaries, and recording URLs/);
  assert.ok(results.every((entry) => !entry.review || entry.type === "Client project"));
});

test("the internal result stays within the published product note and active ledger", async () => {
  const validation = results.find((entry) => entry.id === "agent-floor-result");
  assert.equal(validation.type, "Internal validation");
  assert.match(validation.outcome, /our own customer system/);
  const ledger = JSON.parse(await read("docs/marketing/credibility-ledger.json"));
  const hubspot = ledger.entries.find((row) => row.entity_name === "HubSpot");
  assert.equal(hubspot.status_active_or_historical, "active");
  assert.ok(hubspot.allowed_phrasing.includes(validation.finding));
  assert.ok((await site("products/page.js")).includes(validation.finding.replace(/^Agent Floor /, "")));
});

test("the dated intake report discloses simulation and matches the linked test and route", async () => {
  const intake = results.find((entry) => entry.id === "intake-tests");
  assert.equal(intake.type, "Automated test");
  assert.match(intake.outcome, /fictional requests and a simulated destination/);
  assert.equal(intake.period, "December 20, 2026");
  assert.deepEqual(intake.checks.map((check) => check.input), ["Complete project brief", "Missing project goal", "Repair inquiry"]);
  assert.match(intake.checks[1].observed, /rejected the request before forwarding/);
  assert.ok(intake.source.href.endsWith("/789326865a359b8403363a352f97c7950213deb1/tests/demand-capture.test.mjs"));
  // If either file changes, recheck the published evidence against the new behavior.
  for (const [path, expected] of [
    ["tests/demand-capture.test.mjs", "703ebf45ab3b39d9e9cbcc28603c42659080a8918065828cd5f25b3c189d501a"],
    ["src/app/api/lead/route.js", "da00bc2b94b6310d30655c0b22cf80aac5f576d07bb498d47fb156cc11286ed6"],
  ]) {
    const source = (await read(path)).replaceAll("\r\n", "\n");
    assert.equal(createHash("sha256").update(source).digest("hex"), expected, path + " changed. Verify the intake report.");
  }
});
