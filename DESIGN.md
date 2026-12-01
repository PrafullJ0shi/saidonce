# saidonce — design

## What it is

saidonce is a Gno realm: each address may post one public line, at most 256 bytes, and may later update or clear it. There is no fee and no movement of user funds. gnoweb renders the board through `Render`.

This is the entry for the Gnome Tavern hackathon. Official judging wants a working project on the Gno.land Onyx testnet, public code, and a demo video.

## Colour and type

- Paper `#F6F2EA`, ink `#1A1916`, muted `#5E5A52`, line `#D9D3C7`.
- One accent: `#2C3A2E`, with a darker companion `#8FA396` on the dark banner only.
- Display: Gabarito. Body: Atkinson Hyperlegible. IBM Plex Mono only for addresses.
- No gradients, no glows, no emoji.

## Honesty

- The Gno source and `gno test` are the contract. The public page is a simulator of the same rules and does not talk to Onyx until a realm path is recorded.
- A live deploy needs test ugnot from the official faucet at https://faucet.gno.land (pick Onyx). That page is a browser step. If it asks for a card or a deposit, stop.
- Do not spend personal funds. Do not deploy to mainnet (`gnoland-1`).
