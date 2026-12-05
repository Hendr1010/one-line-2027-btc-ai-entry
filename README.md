# One Line, 2027: The Bold Bitcoin and AI Call

[![make.fun · u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/Hendr1010/one-line-2027-btc-ai-entry/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/Hendr1010/one-line-2027-btc-ai-entry/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f?utm_source=github&utm_medium=readme&utm_campaign=u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)

One bold, checkable 2027 forecast about Bitcoin and AI — a make.fun entry.

## The line

> By 31 December 2027 Bitcoin closes above $150,000, post-quantum signatures live — AI's quantum scare crashed it to $42,000, then AI agents bought the dip.

154 characters, one line, no trailing newline — inside the 1–180 character gate.

## Why this angle

Every other entry in the field says the same thing: Bitcoin to $250,000 while AI agents out-trade the ETFs. This line takes the week's real news instead. Bitcoin crashed from $58,935 to $42,000 on 3–4 December 2026 after the NSA/White House post-quantum warning and Anthropic's quantum-attack papers, with $3.9B liquidated — and Bitcoin developers made post-quantum signatures their top priority the same week, proposals due January 2027. Only 2 of the 46 lines studied mention quantum at all, and neither pairs it with a price and a date. The call is falsifiable twice over: the year-end close above $150,000, and post-quantum signatures live in 2027.

## How it works

`main.ts` writes that fixed line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after a strict in-program check of the 1–180 character gate and the required words Bitcoin, AI and 2027. Deterministic: two runs produce byte-identical output, no network, no randomness.

```sh
node main.ts
```
