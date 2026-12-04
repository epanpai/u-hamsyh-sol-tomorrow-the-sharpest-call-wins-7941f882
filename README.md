[![make.fun](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/epanpai/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/epanpai/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

# SOL Tomorrow: The Sharpest Call Wins

One short Solana price call for tomorrow (5 Dec 2026) for
[make.fun — SOL Tomorrow: The Sharpest Call Wins](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882).

## The call

> SOL closes tomorrow (Dec 5) at $64.50-$66.00: the bounce off the Dec 3
> flush low of $62.35 stalled at $69.90, and with SOL down 27% in 30 days
> and thin weekend flows, sellers stay in control into Saturday. A daily
> close above $70.90 invalidates the call.

Concrete range, real driver (flush-low bounce rejected under $70, 30-day
downtrend, thin weekend flows), checkable invalidation (daily close above
$70.90). 254 characters, 2 sentences.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Research (4 Dec 2026, ~09:45 UTC)

- SOL ~$67.50 (Binance SOL/USDT, CoinGecko).
- Dec 3: open $70.56, low $62.35, close $68.76.
- Dec 4 so far: open $68.77, high $69.90, low $66.59.
- 7-day range $64.45-$73.65; 30-day return about -27%; 7-day about -6%.

## Structure

- `main.ts` — program: composes the call from the researched levels and
  writes `/output/entry.txt`, validating the 1-300 character gate and the
  1-2 sentence limit first.
- `package.json` — `{"type": "module"}` so Node runs `main.ts` cleanly.

License: MIT.
