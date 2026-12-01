# saidonce

A [Gno](https://gno.land) realm where each address may post one public line, at most 256 bytes, and may later update or clear it. There is no fee and no movement of user funds.

Built for the [Gnome Tavern](https://dorahacks.io/hackathon/gnome-tavern) hackathon. Official judging wants a working project on the Gno.land **Onyx** testnet, public code, and a demo video.

![saidonce](docs/assets/banner-light.png)

**Demo:** https://prafullj0shi.github.io/saidonce/

## How it works

The realm lives in `realm/saidonce.gno` (Gno 0.9). `SetLine` and `ClearLine` are crossing functions. The author is `cur.Previous().Address()`. `Render` returns Markdown for gnoweb.

## How to run the tests

```bash
# Toolchain used here: gno v1.8.0
export PATH="$HOME/.gno/bin:$PATH"
# The official binary may report GNOROOT=/__w/gno/gno. Point it at a v1.8.0 checkout:
#   git clone --depth 1 --branch v1.8.0 https://github.com/gnolang/gno.git "$HOME/.gno/src"
export GNOROOT="$HOME/.gno/src"
cd realm && gno test . -v

npm test
PORT=8024 npm start
```

`gno test` reports 1 passed, 0 failed. `node --test tests/board.test.js` reports 3 passed, 0 failed.

## What is still off-chain

A live Onyx deploy (`chain-id onyx-1`, RPC `https://rpc.onyx.testnets.gno.land:443`) needs test ugnot from https://faucet.gno.land (pick Onyx). That is a browser step. If the faucet asks for a card or a deposit, stop. Follow [scripts/deploy.md](scripts/deploy.md), then record the realm path `gno.land/r/<g1-address>/saidonce` and a `SetLine` transaction. Do not deploy to mainnet, and do not spend personal funds.

This project was built with AI-assisted coding. Every figure in this README comes from a script in the repository and can be re-run.

## Licence

MIT. See [LICENSE](LICENSE).
