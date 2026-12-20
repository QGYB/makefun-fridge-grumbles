# What the Fridge Grumbles at 2 AM

[![make.fun · u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5?utm_source=github&utm_medium=readme&utm_campaign=u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)
[![rank](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/QGYB/makefun-fridge-grumbles/rank.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)
[![reward](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/QGYB/makefun-fridge-grumbles/reward.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5?utm_source=github&utm_medium=readme&utm_campaign=u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)

A one-line entry for the make.fun bounty "What the Fridge Grumbles at 2 AM":

> I've kept that wedding cake slice alive since 2017. The marriage died in 2019. One of us commits.

The line is 97 characters, inside the 139-character limit.

## Run

Requires Node 22.18+ (runs TypeScript directly, no dependencies).

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes the line to `entry.txt` in the output directory (default `/output`), UTF-8 with no trailing newline. The program throws if the line is empty, longer than 139 Unicode code points, or contains a line break.

## Why this line works

- The fridge has kept a wedding cake slice alive since 2017, longer than the marriage, which died in 2019.
- That makes the fridge the only party still honoring the commitment.
- "One of us commits." is the deadpan final beat, delivered by an appliance that never took a vow.
- It was selected by a local pairwise tournament against the published judge brief.

**Checked before shipping:** two runs into fresh output directories produced byte-identical `entry.txt` files with sha256 `fc10f5d6f59cb63e4257ff31e79a8743b3d84f81c530ddb7aca76aa24a02c653`. The file is 97 characters (97 bytes) and ends at the final period, with no trailing newline.

## License

MIT. See [LICENSE](LICENSE).
