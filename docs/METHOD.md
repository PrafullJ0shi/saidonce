# Method

1. Write a Gno 0.9 realm. `SetLine` and `ClearLine` are crossing functions. The author is `cur.Previous().Address()`, the account that called in. A line is at most 256 bytes. Empty or over-long input panics. An update replaces the same author's row.
2. `Render` returns Markdown for gnoweb. `gno test` (with `GNOROOT` pointing at a v1.8.0 checkout) covers set, update, clear and the empty board.
3. The public page uses the same rules in JavaScript and ships a fixture line. It does not talk to Onyx.
4. A live deploy waits on a free Onyx faucet claim. See `scripts/deploy.md`.
