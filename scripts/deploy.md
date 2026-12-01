# Deploy saidonce to Onyx testnet

Official network only: chain id `onyx-1`, RPC `https://rpc.onyx.testnets.gno.land:443`, gnoweb `https://onyx.testnets.gno.land/`.
Do not use mainnet (`gnoland-1`). Do not spend personal funds.

## 1. Toolchain

```bash
curl -fsSL https://raw.githubusercontent.com/gnolang/gno/master/misc/install.sh | sh
export PATH="$HOME/.gno/bin:$PATH"
gno version   # this repository was tested with v1.8.0
```

## 2. Key and faucet (browser)

```bash
gnokey add saidonce-onyx
gnokey list   # copy the g1… address
```

Keep the key local (mode 600). Never commit it. Open https://faucet.gno.land, paste the address, pick **Onyx**, and claim test ugnot. If the faucet asks for a card or a deposit, stop.

```bash
gnokey query bank/balances/<g1-address> -remote https://rpc.onyx.testnets.gno.land:443
```

## 3. Set the on-chain path and broadcast

Every account can deploy under `gno.land/r/<g1-address>/…` without registering a name. In `realm/gnomod.toml`, set:

```toml
module = "gno.land/r/<g1-address>/saidonce"
gno = "0.9"
```

Then, from `realm/`:

```bash
gnokey maketx addpkg   -pkgpath "gno.land/r/<g1-address>/saidonce"   -pkgdir .   -gas-wanted 30000000 -gas-fee 60000ugnot -max-deposit 10000000ugnot   -chainid onyx-1 -remote https://rpc.onyx.testnets.gno.land:443   saidonce-onyx
```

Onyx may take a few seconds to enable a new package (package-approvals oracle). Then open:

`https://onyx.testnets.gno.land/r/<g1-address>/saidonce`

Call `SetLine` with `gnokey maketx call`, record the transaction hash and the gnoweb URL in `docs/data/board.json` and `docs/RESULTS.md`. Change the module path back only if you need to keep local tests on `gno.land/r/demo/saidonce`.
