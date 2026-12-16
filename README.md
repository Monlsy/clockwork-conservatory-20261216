# clockwork-conservatory-20261216

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Monlsy/clockwork-conservatory-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Monlsy/clockwork-conservatory-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**The Clockwork Conservatory** — a spot-the-difference cabinet with six
hand-painted scenes: a glass conservatory, a harbor at first light, an
alpine cabin in blue-hour snow, a lantern night market, an observatory
hill, and a coral reef. Every scene exists twice; the clockwork copy
carries 7–10 differences (a repainted lantern, a missing gull, a snowman
who swapped his scarf, a treasure chest that opened…).

Click either picture to mark a difference — a brass ring appears on both
twins, the "still to find" counter drops, and the found difference is
named in the log below. Hovering mirrors your cursor onto the twin so
your eyes can walk both pictures at once. Three hints per scene make a
hiding place glint; wrong clicks cost points (and five seconds against
the clock); quick finds build a combo. Play unhurried or against the
scene timer, earn up to three stars per scene, and keep your best scores
between visits. Keyboard play is fully supported (arrows + Enter, H/P/R),
and every sound is a synthesised music-box chime.

All artwork is painted in canvas code from a single source per scene —
the two panels are the same painting with the listed differences flipped,
so they can never drift apart. No images, no network, no dependencies.

## Run it

```sh
python3 -m http.server -d game 8080   # then open http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # grader output + dossier.json
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=f6z2r33b&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
