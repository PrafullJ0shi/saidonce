<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.png">
    <img alt="saidonce: a Gno realm where each address may post one public line" src="docs/assets/banner-light.png" width="100%">
  </picture>
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-2C3A2E"></a>
  <img alt="Gno.land realm" src="https://img.shields.io/badge/Gno.land-realm-2C3A2E">
  <img alt="gno v1.8.0" src="https://img.shields.io/badge/gno-v1.8.0-2C3A2E">
  <img alt="gno test: 1 passed" src="https://img.shields.io/badge/gno%20test-1%20passed-2C3A2E">
  <img alt="Onyx testnet: not deployed" src="https://img.shields.io/badge/Onyx%20testnet-not%20deployed-2C3A2E">
</p>

# saidonce: a Gno.land smart contract realm for one public line per address

**saidonce** is a [Gno.land](https://gno.land) realm (a smart contract written in Gno, a
Go-like language) where each address may post one public line of up to 256 bytes, and later
update or clear it. The board renders as Markdown in gnoweb. There is no fee and no movement
of user funds. It comes with a web page that simulates the same rules.

**Live demo:** [prafullj0shi.github.io/saidonce](https://prafullj0shi.github.io/saidonce/)

![The saidonce page: one line per address](docs/assets/demo.png)

## What it does

- `SetLine(text)` stores or replaces the caller's line (1 to 256 bytes).
- `ClearLine()` removes it.
- `LineOf(address)` and `LineCount()` read the board.
- `Render("")` returns the whole board as Markdown, which gnoweb shows at the realm's URL.

## Why it matters

One line per address is the smallest useful public board: no moderation queue, no spam
flooding, and every line is signed by its author. It is also a compact, readable example of a
Gno realm with crossing functions and a gnoweb page.

## Status

Version 0.1.0. What is true today ([full results](docs/RESULTS.md)):

- `gno test` in `realm/` reports **1 passed, 0 failed** with gno v1.8.0 (set, update, clear and
  render in one test).
- `npm test` reports **3 passed, 0 failed** for the page's board rules.
- Not deployed to the Onyx testnet yet; the faucet is a browser step.

## Quick start (Windows)

You need [Node.js 18+](https://nodejs.org) and [Git](https://git-scm.com). In PowerShell:

```powershell
git clone https://github.com/PrafullJ0shi/saidonce
cd saidonce
npm start
```

Open http://localhost:8024 for the page, or open `docs/index.html` directly.

To test the realm you need the gno toolchain (v1.8.0). It is easiest on WSL, macOS or Linux:

```bash
git clone --depth 1 --branch v1.8.0 https://github.com/gnolang/gno.git "$HOME/.gno/src"
export GNOROOT="$HOME/.gno/src"
cd realm && gno test . -v
```

## Usage

After deployment, call the realm with `gnokey` on the Onyx testnet (`chain-id onyx-1`):

```bash
gnokey maketx call -pkgpath "gno.land/r/<your-g1-address>/saidonce" -func SetLine \
  -args "Hello from saidonce" -gas-fee 60000ugnot -gas-wanted 30000000 \
  -chainid onyx-1 -remote https://rpc.onyx.testnets.gno.land:443 -broadcast saidonce-onyx
```

Then open the realm path in gnoweb to see the board. Full deploy steps:
[scripts/deploy.md](scripts/deploy.md).

## How it works

```mermaid
flowchart LR
  U["Signer (g1 address)"] -->|"SetLine / ClearLine"| R["saidonce realm<br/>map: address → line"]
  R -->|"Render()"| W["gnoweb page<br/>Markdown board"]
```

`SetLine` and `ClearLine` are crossing functions; the author is `cur.Previous().Address()`, so
nobody can write another address's line. Details: [docs/METHOD.md](docs/METHOD.md).

## Tests

```bash
cd realm && gno test . -v
npm test
```

Results on 1 December 2026: `gno test` 1 passed, 0 failed; `npm test` 3 passed, 0 failed.

## Project structure

```text
realm/saidonce.gno        the realm
realm/saidonce_test.gno   gno test
realm/gnomod.toml         module file
docs/                     web page, method, results, roadmap
scripts/deploy.md         Onyx testnet deploy steps
tests/board.test.js       tests for the page's board rules
```

## Documentation

[Method](docs/METHOD.md) · [Results](docs/RESULTS.md) · [Roadmap](docs/ROADMAP.md) ·
[Changelog](CHANGELOG.md) · [Design notes](DESIGN.md) · [Deploy](scripts/deploy.md)

## Roadmap

- Deploy under `gno.land/r/<g1-address>/saidonce` on Onyx with free test ugnot, post one line, and
  record the gnoweb URL and transaction hash.
- Testnet only; no mainnet deploy is planned.

## Limits

- Not deployed yet, so there is no on-chain board to visit.
- One realm test covers the main path; edge cases such as a 257-byte line are covered by the
  page's tests rather than by `gno test`.
- Lines are public and stay in transaction history after they are cleared.

## Credits

Fonts: Gabarito, Atkinson Hyperlegible and IBM Plex Mono (SIL Open Font License). This project
was built with AI-assisted coding. Every figure in this README comes from a test in this
repository and can be re-run.

## Licence

MIT. See [LICENSE](LICENSE).
