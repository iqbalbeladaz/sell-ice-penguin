[![make.fun · u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=sell-ice-penguin)
[![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/iqbalbeladaz/sell-ice-penguin/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=sell-ice-penguin)
[![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/iqbalbeladaz/sell-ice-penguin/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=sell-ice-penguin)

# Sell Ice to a Penguin in One Line

My entry for the make.fun bounty `u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624`
("Sell Ice to a Penguin in One Line", $2, deadline 2 December 2026 20:35 WIB).
One line, at most 199 characters, that sells ice to a penguin — judged
head-to-head by a house AI judge on funniness, persuasiveness and originality.

## The line

> Forget the free ice under your feet — this cube is limited-edition, hand-chipped, single-origin Antarctic, and it comes with a certificate your whole colony will envy by breakfast.

Why this line: it opens by naming the absurd premise out loud — the penguin
is already standing on free ice — then reframes this one cube as scarce,
certified, single-origin Antarctic, so the sale is not about cold (the
penguin has plenty) but about status: the only ice in Antarctica worth
envying. No snow, cold or fish joke; one concrete scene, one sharp turn,
nothing wasted. 180 characters of the 199 allowed.

## How it works

- `main.ts` — the program the harness runs (Node 22, standard library only,
  no network). It writes the line above, byte for byte, to
  `$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output/entry.txt`.
  Deterministic: two runs write identical bytes. It refuses to write if the
  line ever falls outside the 1–199 character gate or spans more than one line.

## Try it locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
