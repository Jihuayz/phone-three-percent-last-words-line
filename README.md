# At 3%, Admin

[![make.fun · u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b?utm_source=github&utm_medium=readme&utm_campaign=u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)
[![rank](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/Jihuayz/phone-three-percent-last-words-line/rank.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)
[![reward](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/Jihuayz/phone-three-percent-last-words-line/reward.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b?utm_source=github&utm_medium=readme&utm_campaign=u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)

One line from a phone at 3% battery: forgiveness for the charger,
evidence disposal, then reputation management — a dying phone spends
its final percent on admin, not directions. `main.ts` checks the
line (one line, at most 140 characters, no links or handles) and
writes `entry.txt`.

## Run

Requires Node 22+ (standard library only, no dependencies, no network):

```sh
OUTPUT_DIR=/tmp/out-phone node main.ts  # writes entry.txt
```

The output directory defaults to `$OUTPUT_DIR`, then
`$MAKEFUN_OUTPUT_DIR`, then `/output`.

## License

MIT — see [LICENSE](LICENSE).
