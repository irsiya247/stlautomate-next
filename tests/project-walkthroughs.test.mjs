import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { groups, catalog, kinds, selectGroups } from "../src/app/(site)/_work/catalog.mjs";
import { stories, findStory } from "../src/app/(site)/_work/stories.mjs";

const root = new URL("../src/app/(site)/", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");
const names = (...args) => selectGroups(...args).flatMap(({ entries }) => entries.map(({ name }) => name));

test("every example has a unique name, evidence type and three meaningful parts", () => {
  assert.equal(catalog.length, new Set(catalog.map((x) => x.name)).size);
  assert.equal(groups.length, new Set(groups.map((group) => group.id)).size);
  for (const { kind, input, action, result } of catalog) {
    assert.ok(kind);
    for (const value of [input, action, result]) assert.ok(value.trim().length > 20);
  }
  assert.deepEqual(names("", "", "Client project"), ["Phone Receptionist call records"]);
});

test("walkthroughs and library have matching destinations, steps and fallback", () => {
  assert.deepEqual(catalog.filter((x) => x.tour).map((x) => x.tour).sort(), stories.map((x) => x.id).sort());
  for (const story of stories) {
    assert.equal(findStory("#" + story.id), story);
    assert.equal(story.steps.length, 3);
    assert.ok(story.steps[0].next && story.steps[1].next);
    assert.ok(!story.steps[2].next);
    assert.equal(!!story.steps[1].alternative, !!story.refused);
  }
  assert.equal(findStory("#unknown"), stories[0]);
});

test("the sample decision keeps a disagreement visible and distinguishes refusal", () => {
  const tour = findStory("#approvals");
  assert.equal(tour.steps[2].caution, true);
  assert.deepEqual(tour.steps[2].rows.slice(-2), [["Agent reported", "Qualified"], ["Record shows", "New"]]);
  assert.match(tour.refused.status, /refused/i);
  assert.deepEqual(tour.refused.rows.at(-1), ["Authorized changes", "None"]);
});

test("search is case insensitive, uses all tokens and combines both filters", () => {
  assert.equal(names("   ").length, catalog.length);
  assert.ok(names("  N8N   cRm ").includes("Website inquiry routing"));
  assert.deepEqual(names("customer", "Calls & scheduling", "Client project"), ["Phone Receptionist call records"]);
  assert.deepEqual(names("", "Team tools", "Client project"), []);
  assert.deepEqual(names("no_matches_for_this"), []);
  for (const kind of kinds) {
    assert.equal(names("", "", kind).length, catalog.filter((x) => x.kind === kind).length);
  }
  for (const group of groups) assert.equal(names("", group.title).length, group.entries.length);
});

test("visible navigation, canonical pages and every evidence link resolve to local material", async () => {
  assert.match(await read("page.js"), /href="\/proof"[^>]*>See our work/);
  assert.match(await read("../components/Header.js"), /href: "\/proof", label: "Projects"/);
  for (const route of ["proof", "portfolio"]) {
    const source = await read(route + "/page.js");
    assert.ok(source.includes('canonical: "https://www.stlautomate.com/' + route + '"'));
    assert.ok((await read("layout.js")).includes('href="/' + route + '"'));
    assert.ok((await read("../sitemap.js")).includes('"/' + route + '"'));
  }
  const links = [...stories.map(({ link }) => link), ...catalog.map(({ source }) => source).filter(Boolean)];
  for (const [url] of links) {
    assert.match(url, /^\/[a-z/-]+(#[a-z-]+)?$/);
    const [path, hash] = url.slice(1).split("#");
    const source = await read(path + "/page.js");
    if (hash) assert.ok(source.includes('id="' + hash + '"'));
  }
});

test("illustrations contain no service calls, forms, storage or embedded destinations", async () => {
  for (const path of ["proof/Walkthrough.js", "portfolio/Library.js", "_work/catalog.mjs", "_work/stories.mjs"]) {
    assert.doesNotMatch(await read(path), /fetch\s*\(|XMLHttpRequest|sendBeacon|\b(local|session)Storage|https?:\/\/|<form|<iframe|\/api\//i);
  }
});
