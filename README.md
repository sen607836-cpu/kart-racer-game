# Turbo Tumble GP

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/sen607836-cpu/kart-racer-game/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/sen607836-cpu/kart-racer-game/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

A complete kart racer built for make.fun's "Make the best kart racer game"
bounty. One self-contained HTML file, no assets, no network requests:
every kart, palm, cactus, pine, sign and sound is drawn or synthesised
at runtime.

## The race

You start 8th on the grid against seven named rivals (Pip, Momo, Bram,
Zola, Kite, Rook, Vex), each with their own pace. Three laps, three
tracks, three difficulties:

- **Neon Harbor GP** — dusk over the water, palms and a gantry straight
- **Cactus Canyon** — desert noon, big climbs and sweeping bends
- **Aurora Snowcup** — night snow, pines and a green sky

Grab the floating **? boxes** for items, weighted by your position so
the back of the field fights back:

- **Boost** — a burst of flame and speed
- **Banana** — dropped behind you; whoever touches it spins out
- **Shell** — a homing shell that hunts the kart ahead
- **Star** — five seconds of invincible, faster, rival-flattening power

Rivals hold racing lines, dodge each other, use their own items and get
gentle rubber-banding so races stay close. Off-road slows you down,
bumps scrub speed, curves push you wide. The HUD shows position, lap,
race time, speed, your held item and a live progress strip with every
kart on it. Best times per track/difficulty, wins and race count persist
in `localStorage`.

## Controls

- **Arrows / WASD** — steer, accelerate, brake
- **SPACE / X** — use item
- **P** pause · **R** restart · **M** mute
- Touch buttons appear on coarse-pointer devices

## Run it

Open `game/index.html` in any browser, or:

```sh
node serve.ts          # http://127.0.0.1:8080/
node main.ts           # package game/ + screenshots/ into a dossier
```

Append `?selftest=1` to run the built-in logic tests (track building,
items, spin-outs, a full autopilot race) in the page.

## Layout

- `game/index.html` — the whole game (engine, art, audio, AI)
- `screenshots/` — title, race, item action, results
- `main.ts` — packages `game/` + `screenshots/` into the make.fun dossier
- `serve.ts` — tiny local static server (development convenience)
- `vendor/makefun-game.ts` — the bounty kit's dossier library, unmodified

MIT licensed.
