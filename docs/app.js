import { setLine, clearLine, visible } from "./board.js";

const DEMO = "g1demoholder0000000000000000000000demo";
const listEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const textEl = document.getElementById("text");
let state = { lines: [] };
let fixture = null;

function render() {
  listEl.replaceChildren();
  const rows = visible(state);
  if (!rows.length) {
    const p = document.createElement("p");
    p.className = "note";
    p.textContent = "No lines have been posted yet.";
    listEl.append(p);
    return;
  }
  for (const row of rows) {
    const art = document.createElement("article");
    const h = document.createElement("h3");
    h.textContent = row.author;
    const p = document.createElement("p");
    p.textContent = row.text;
    art.append(h, p);
    listEl.append(art);
  }
}

function run(fn) {
  try {
    fn();
    statusEl.textContent = "This page is a simulator of the Gno realm rules. It does not send a transaction on Onyx.";
    render();
  } catch (err) {
    statusEl.textContent = err.message;
  }
}

document.getElementById("set").addEventListener("click", () => {
  run(() => { state = setLine(state, DEMO, textEl.value); });
});
document.getElementById("clear").addEventListener("click", () => {
  run(() => { state = clearLine(state, DEMO); });
});
document.getElementById("reset").addEventListener("click", () => {
  state = { lines: (fixture.lines || []).map((l) => ({ ...l })) };
  statusEl.textContent = "Sample line restored. This is a fixture, not an Onyx post.";
  render();
});

fetch("./data/board.json")
  .then((r) => r.json())
  .then((data) => {
    fixture = data;
    state = { lines: (data.lines || []).map((l) => ({ ...l })) };
    statusEl.textContent = data.realm
      ? "A realm path is recorded. This page is still a simulator until you post from a wallet."
      : "No Onyx realm is recorded yet. The sample line is a fixture.";
    render();
  })
  .catch((err) => { statusEl.textContent = err.message; });
