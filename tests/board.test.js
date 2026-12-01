"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const root = path.join(__dirname, "..");

describe("saidonce", () => {
  it("sets, updates and clears a single line per address", async () => {
    const { setLine, clearLine, visible } = await import(pathToFileURL(path.join(root, "docs/board.js")).href);
    let state = setLine({ lines: [] }, "g1a", "Opening the tavern at dusk.");
    assert.equal(visible(state).length, 1);
    state = setLine(state, "g1a", "Staying open until ten.");
    assert.equal(visible(state).length, 1);
    assert.equal(visible(state)[0].text, "Staying open until ten.");
    state = setLine(state, "g1b", "A second stool.");
    assert.equal(visible(state).length, 2);
    state = clearLine(state, "g1a");
    assert.equal(visible(state).length, 1);
    assert.equal(visible(state)[0].author, "g1b");
  });

  it("rejects an empty or over-long line", async () => {
    const { setLine, clearLine } = await import(pathToFileURL(path.join(root, "docs/board.js")).href);
    assert.throws(() => setLine({ lines: [] }, "g1a", ""), /empty/);
    assert.throws(() => setLine({ lines: [] }, "g1a", "a".repeat(257)), /256 bytes/);
    assert.throws(() => clearLine({ lines: [] }, "g1a"), /no line/);
  });

  it("ships a fixture with no Onyx realm path yet", () => {
    const data = JSON.parse(fs.readFileSync(path.join(root, "docs/data/board.json"), "utf8"));
    assert.equal(data.chainId, "onyx-1");
    assert.equal(data.realm, null);
    assert.equal(data.lines[0].text, "Opening the tavern at dusk.");
  });
});
