# runs/

One JSON file per real-world test. Copy `TEMPLATE.json`, rename it, fill it in.

## File name

`runs/<yourname>-<station>-<device>.json` — lowercase, hyphens only.
Example: `runs/ava-river3-fridge.json`

## Fields

| Field | Required | What it is |
|---|---|---|
| `station` | yes | Station name, exactly as the maker writes it, e.g. "Anker SOLIX C1000 Gen 2" |
| `stationCapacityWh` | yes | Capacity in Wh, from the spec sheet |
| `device` | yes | What it powered, e.g. "CPAP, humidifier + heated tube" |
| `deviceWatts` | yes | Running watts of the device (label / manual) |
| `runtimeHours` | yes | Hours you actually got, start to empty (one decimal max) |
| `type` | yes | `"measured"` (you timed it) or `"planning"` (calculated from a published test) |
| `testedBy` | yes | Your name, handle, or site |
| `date` | yes | Date of the test, `YYYY-MM-DD` |
| `notes` | yes | Conditions that mattered: temperature, Eco mode, door openings, what else was plugged in |
| `source` | yes | Link, photo, or a short note on how it was measured |

## Rules

- `runtimeHours` must be over 0 and under 500.
- `deviceWatts` must be over 0. `stationCapacityWh` must be over 0.
- `date` must be a real date, not in the future.
- No guessed numbers. If a field is a guess, the run doesn't belong here.
