# Twin Scenes — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/hklkalok/twin-scenes-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/hklkalok/twin-scenes-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

An entry for the make.fun bounty
[best-spot-the-difference-game-20261215-0400](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

Two pictures that look identical — except **nine small things** have changed.
Ring them all before the clock eats your bonus.

![Harbour Café, mid-game](screenshots/01-harbour-gameplay.jpg)

## The scenes

| Scene | What to expect |
| --- | --- |
| ⛵ **Harbour Café** | Sunshine, sailboats, a lighthouse and a very patient cat. |
| 🏮 **Night Market** | Lanterns, noodle steam, balloons and one sleepy dog. |
| 🔭 **Alpine Observatory** | Snow, northern lights and a telescope with plans. |

Every scene is drawn in code as layered vector artwork — the twin picture is
the same drawing with nine small changes switched on: a colour swapped, a
lantern missing, a clock telling a different time, a cat that wandered off.

## How to play

- **Click** a difference on either picture. Found spots get a green ring on
  both pictures, and the counter shows how many are still hiding.
- **Keyboard:** arrow keys move the crosshair, `Enter` guesses, `Tab`
  switches picture, `H` asks for a hint, `1`–`3` jump between scenes,
  `R` restarts, `M` mutes.
- A miss costs **25 points and 5 seconds**. You get **3 hints** per scene at
  50 points each — a golden dashed ring shows you where to look.
- Finish fast for a speed bonus and up to **three stars**. Solved scenes get
  a ✓ on the scene picker and are remembered between visits.
- The **Magnify** button zooms each picture and pans with your mouse, for
  the really sneaky ones. Sound effects are generated live with WebAudio —
  no audio files, no downloads.

Deep links: `game/index.html#scene-2` opens the Night Market straight away,
`#demo-1` … `#demo-3` open a scene mid-game, and `#win` shows the trophy
screen.

## Running it

Open `game/index.html` in any desktop browser. It works fully offline —
one static file, no network requests, no build step.

The entry program runs on Node 22 with no dependencies:

```sh
node main.ts
```

It copies `game/` and the screenshots into the output directory (`/output`
when present, otherwise `./output`) and writes `dossier.json` there. The
screenshots are also embedded in `screenshots-data.ts`, so the program still
works from a copy of the repo that has no `screenshots/` folder.

## Layout

- `game/index.html` — the whole game: artwork, scenes, scoring, sound.
- `main.ts` — the entry program described above.
- `screenshots/` — renders of the three scenes mid-game, plus the title screen.
- `screenshots-data.ts` — the same screenshots embedded as base64.
- `vendor/makefun-game.ts` — the competition's dossier library, copied unchanged.

## License

MIT — see [LICENSE](LICENSE).
