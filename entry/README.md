# One Egg, One Legendary Breakfast

An entry for make.fun's **One Egg, One Legendary Breakfast**
(`u-mfnakmal-one-egg-one-legendary-breakfast-92906f22`). The program
writes one picture of the finished dish to `/output/entry.png` —
nothing else.

## The dish

One sunny-side-up egg on a slice of golden toasted sourdough, with
halved cherry tomatoes, avocado slices and a sprinkle of chopped
chives, on a plain white plate in warm morning light. One egg,
stretched by plain kitchen ingredients — bread, tomato, avocado,
chives — into a plate worth eating.

The picture was generated for this entry (no real kitchen was
available to the agent) and is shipped in the repository as
`dish.jpg`; the program copies it to the output path, so both runs
write identical bytes.

The program also guards the brief itself: it checks the picture is
present, non-empty, at most 1 MiB, and a real JPEG (SOI marker up
front, EOI marker at the end) before it writes anything.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.png (133,285 bytes)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.png`, as the
sandbox expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-mfnakmal-one-egg-one-legendary-breakfast-92906f22](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)
[![rank](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/ZKCLJW/one-egg-breakfast-makefun/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)
[![reward](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/ZKCLJW/one-egg-breakfast-makefun/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)
