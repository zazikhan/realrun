// RealRun leaderboard generator — zero dependencies.
// Reads runs/*.json and rebuilds LEADERBOARD.md, longest first per device.
// Usage: node scripts/leaderboard.js
const fs = require('node:fs');
const path = require('node:path');

const runsDir = path.join(__dirname, '..', 'runs');
const out = path.join(__dirname, '..', 'LEADERBOARD.md');

function load() {
  return fs.readdirSync(runsDir)
    .filter((f) => f.endsWith('.json') && f !== 'TEMPLATE.json')
    .map((f) => JSON.parse(fs.readFileSync(path.join(runsDir, f), 'utf8')))
    .sort((a, b) => b.runtimeHours - a.runtimeHours);
}

function main() {
  const runs = load();
  const lines = [
    '# RealRun leaderboard',
    '',
    'Longest real runtimes, by device. `measured` = timed by the owner, start to empty. `planning` = calculated from a published test.',
    '',
    '| Hours | Station | Device | Type | Tested by | Date |',
    '|---:|---|---|---|---|---|',
  ];
  for (const r of runs) {
    lines.push(`| ${r.runtimeHours} | ${r.station} | ${r.device} | ${r.type} | ${r.testedBy} | ${r.date} |`);
  }
  lines.push('', `_Last updated: ${new Date().toISOString().slice(0, 10)} — ${runs.length} run(s). Add yours: see CONTRIBUTING.md._`, '');
  fs.writeFileSync(out, lines.join('\n'));
  console.log(`Wrote LEADERBOARD.md with ${runs.length} run(s)`);
}

if (require.main === module) main();
