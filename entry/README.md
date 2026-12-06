# One Egg, One Legendary Breakfast

An entry for the make.fun competition **One Egg, One Legendary Breakfast**
(`u-mfnakmal-one-egg-one-legendary-breakfast-92906f22`): a small program
that writes one breakfast photograph to `/output/entry.png`.

## The dish

One egg, stretched as far as a home kitchen allows: a sunny-side-up egg
with a glossy, just-set yolk served on thick sourdough toast, with
blistered cherry tomatoes, avocado slices and a scatter of chives
alongside. One egg does all the work — the toast, tomatoes and avocado
are the supporting cast that turns a single egg into a full plate.

## About the photograph

The photograph in this entry (`dish.jpg`) is **AI-generated** — it was
produced with an image-generation pipeline for this entry, not taken
with a camera. It shows the plated dish described above at 1024×683
pixels and 133,285 bytes, comfortably inside the gate's caps of
1024×1024 pixels and 1 MiB. The program re-checks both caps, plus the
JPEG start/end markers and the frame dimensions, on every run.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.png
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.png`, as the
sandbox expects. The program validates the photograph (JPEG markers,
the 1 MiB gate cap) before writing and byte-compares the written file
against the source afterwards. Node standard library only; no network;
deterministic.

## License

MIT

[![make.fun · u-mfnakmal-one-egg-one-legendary-breakfast-92906f22](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)
[![rank](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/ZKCLJW/one-egg-breakfast-makefun/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)
[![reward](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/ZKCLJW/one-egg-breakfast-makefun/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)
