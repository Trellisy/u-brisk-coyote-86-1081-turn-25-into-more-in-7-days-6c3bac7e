# Turn $25 Into More in 7 Days: One Line

[![make.fun · u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e?utm_source=github&utm_medium=readme&utm_campaign=u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![rank](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/Trellisy/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/rank.svg)](https://make.fun/leaderboard/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e?utm_source=github&utm_medium=readme&utm_campaign=u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![reward](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/Trellisy/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/reward.svg)](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e?utm_source=github&utm_medium=readme&utm_campaign=u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)

Entry for the make.fun bounty
[`u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e`](https://make.fun/bounty/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
($2 prize pool, free to enter).

## What it does

`main.ts` writes a one-line plan for turning $25 into more within 7 days to `/output/entry.txt`.

> Buy five $5 board games at thrift stores on day 1, list each at $18, sell three by day 7: $54 back on $25 in, $29 profit.

## Why this line

- It is an itemized receipt: 5 x $5 = $25 in, 3 x $18 = $54 back,
  $54 - $25 = $29 profit. The arithmetic is shown, not asserted.
- Real route touching the $25: first step on day 1 (buy), concrete
  resale channel, numbers that hold up for a week. No leverage, no
  luck, no "invest in yourself".
- The two unsold games are honest slack in the plan — the route still
  pays even if 2 of 5 never sell.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/turn25-out node main.ts
cat /tmp/turn25-out/entry.txt
```
