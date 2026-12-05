# Contributing to RealRun

No code needed. A run is one JSON file — about 5 minutes.

## Add your run

1. Fork the repo.
2. Copy `runs/TEMPLATE.json` to `runs/<yourname>-<station>-<device>.json` — e.g. `runs/ava-river3-fridge.json`. Lowercase, hyphens only.
3. Fill in every field. See `runs/README.md` for what each one means.
4. Run `npm test` — it validates every run file, including yours.
5. Open a PR. One run per PR, so each one can be checked on its own.

## Rules

- **Measured means measured.** Only use `"type": "measured"` if you timed it yourself, start to empty. Otherwise use `"planning"` and say how it was calculated.
- **No guessed numbers.** If you don't know the watts, look it up on the device label or manual and link it in `source`.
- **One station, one device.** Two devices at once is a different test — submit it as its own file and say so in `notes`.
- **Be honest about conditions.** Temperature, door openings, Eco mode on/off — anything that changed the result goes in `notes`.
- **Don't edit other people's runs.** If you think one is wrong, open an issue — don't rewrite their file.

## Add something else

- Found a bad run? Open an issue with the file name and what's wrong.
- Want a new device or station in the seed data? Open an issue first — say what it is and where the spec comes from.
- Want to improve the validator or leaderboard? PRs welcome — keep them zero-dependency, like the rest of the repo.

## What happens after you open a PR

A maintainer checks the numbers against the source, runs `npm test`, and merges it. Your run then appears in `LEADERBOARD.md` on the next leaderboard rebuild. Thank you — every run makes the next person's outage decision easier.
