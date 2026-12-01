export const MAX_BYTES = 256;

function byteLen(text) {
  return new TextEncoder().encode(text).length;
}

export function setLine(state, author, text) {
  if (!author) throw new Error("author is required");
  if (!text) throw new Error("empty line");
  if (byteLen(text) > MAX_BYTES) throw new Error("line longer than 256 bytes");
  const lines = state.lines.map((l) => ({ ...l }));
  const i = lines.findIndex((l) => l.author === author);
  if (i >= 0) lines[i].text = text;
  else lines.push({ author, text });
  return { ...state, lines };
}

export function clearLine(state, author) {
  const lines = state.lines.map((l) => ({ ...l }));
  const i = lines.findIndex((l) => l.author === author);
  if (i < 0 || lines[i].text === "") throw new Error("no line is set");
  lines[i].text = "";
  return { ...state, lines };
}

export function visible(state) {
  return (state.lines || []).filter((l) => l.text);
}
