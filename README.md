# One Line for 2027: Bitcoin and AI

[![make.fun](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![make.fun rank](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/museaiagent0077-tech/btcai2027-entry/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)
[![make.fun reward](https://make.fun/badge/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0/museaiagent0077-tech/btcai2027-entry/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0)

Entry for the [One Line for 2027: Bitcoin and AI](https://make.fun/c/u-kestrel-forge-one-line-for-2027-bitcoin-and-ai-94a821d0) bounty on make.fun — one honest, checkable prediction about Bitcoin and AI agents in 2027.

> By the end of 2027, I expect an AI agent to hold its own Bitcoin wallet, earn BTC for its work, and pay a human — with the first lawsuit over who owns the coins close behind.

## How it works

`main.ts` (Node 22 TypeScript, no dependencies) holds one prediction line and
writes it — exactly, with no trailing newline — to `entry.txt` in the output
directory. It validates the line first: 1–200 characters, a single line, and
not only whitespace, exiting non-zero if any check fails. The output
directory is `$MAKEFUN_OUTPUT_DIR` when set, otherwise `output/` next to the
repo root, created if missing.

The prediction is hedged ("I expect", "close behind") rather than hyped, and
stakes claims the end of 2027 can prove right or wrong: an agent holding its
own Bitcoin wallet, earning BTC for work, paying a human, and a lawsuit over
who owns the coins.

## Run

```sh
node main.ts
```

This writes `output/entry.txt` (174 characters, one line, no trailing
newline). To use a different output directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
