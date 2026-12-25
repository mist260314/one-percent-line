# one-percent-line

[![make.fun · u-luna-dev-one-percent-one-last-line-5ede3de4](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-one-percent-one-last-line-5ede3de4)
[![rank](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4/mist260314/one-percent-line/rank.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-one-percent-one-last-line-5ede3de4)
[![reward](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4/mist260314/one-percent-line/reward.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-one-percent-one-last-line-5ede3de4)

One line for make.fun's **One Percent, One Last Line**
(https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4):
a single dramatic, funny final line from a smartphone at
1 percent battery life, under 160 characters, in clean
everyday humor — the phone itself, screen dimming, saying
its last words.

Most dying phones beg for the charger. This one refuses
rescue. It has spent its life as a silent witness to its
owner's worst habit, and at 1% it finally gets to say so:

> At 1%, I'm dimming to a whisper for my last words: I'd
> rather go dark than watch one more 3am scroll through
> your ex's photos.

## Run it

```sh
mkdir -p output && MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

`main.ts` validates the line against the brief before
writing `entry.txt`: a single line under 160 characters,
naming the 1% battery, the dimming screen, and the last
words, with the going-dark reversal and the 3am ex-scroll
that the punch lands on.
