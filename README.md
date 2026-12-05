# RealRun — real-world runtimes for portable power stations

> Manufacturers quote lab numbers. RealRun quotes owners.
> How long did *your* station actually run *your* fridge, CPAP, or furnace — in a real outage, on a real night?

PowerRun calculates what a station *should* run. RealRun records what it *did* run. One run file per test, submitted by the person who ran it. No code needed — if you can fill in a form, you can contribute.

## How it works

1. **You run a test** — one station, one device, start to empty. Note the hours.
2. **You add one file** in `runs/` — copy `runs/TEMPLATE.json`, fill it in, open a PR.
3. **We validate it** — `npm test` checks every run file: real numbers, a source, no guessed figures.
4. **The leaderboard updates** — `npm run leaderboard` rebuilds `LEADERBOARD.md` from all the runs.

That's it. One file, one PR, one contributor.

## The leaderboard

See [LEADERBOARD.md](LEADERBOARD.md) — longest real runtimes, by device. CPAP, fridge, furnace, Starlink, and more, ranked by measured hours.

## A run file, in full

```json
{
  "station": "Anker SOLIX C1000 Gen 2",
  "stationCapacityWh": 1024,
  "device": "CPAP, humidifier + heated tube",
  "deviceWatts": 55,
  "runtimeHours": 15.8,
  "type": "planning",
  "testedBy": "wattandhour.com",
  "date": "2026-11-28",
  "notes": "Calculated from Watt & Hour CPAP research: 1,024Wh x 0.85 / 55W. Planning figure, not a measured overnight run.",
  "source": "https://wattandhour.com/cpap-battery-backup/"
}
```

- `type` is `"measured"` (you timed it yourself, start to empty) or `"planning"` (calculated from a published test). Measured beats planning — say which one it is, honestly.
- `runtimeHours` is what you actually got. Not the box, not the app estimate.
- `source` is a link, a photo, or a short note on how you measured it. No source, no merge.

## What counts as a good run

- One station + one device, timed start to empty (or to the device stopping).
- Real numbers only. If you didn't measure it, don't submit it as measured.
- Say what was plugged in and what wasn't — a fridge with the door closed is not a fridge being opened all night.
- Cold matters: note the temperature if it was below 10°C / 50°F. Lithium hates the cold.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md). Good first issues are labelled `good first issue` — most of them are just "add your run".

## Why this exists

Power station marketing is all best-case numbers. Owners in an outage need the opposite: what actually happened, on whose station, running what, for how long. That only exists if owners share it. This repo is the place to share it.

Built by [Aitzaz Khan](https://zazideveloper.com/) — companion to [PowerRun](https://github.com/zazikhan/powerrun), the runtime calculator, and [Watt & Hour](https://wattandhour.com/), where the seed figures were first published.

## Licence

MIT — see [LICENSE](LICENSE).
