// RealRun validator — zero dependencies.
// Checks every run file in runs/ (except TEMPLATE.json).
// Usage: node scripts/validate.js
const fs = require('node:fs');
const path = require('node:path');

const runsDir = path.join(__dirname, '..', 'runs');
const required = ['station', 'stationCapacityWh', 'device', 'deviceWatts', 'runtimeHours', 'type', 'testedBy', 'date', 'notes', 'source'];

function validate(file) {
  const errors = [];
  let run;
  try {
    run = JSON.parse(fs.readFileSync(path.join(runsDir, file), 'utf8'));
  } catch (e) {
    return [`${file}: not valid JSON (${e.message})`];
  }
  for (const field of required) {
    if (run[field] === undefined || run[field] === '') errors.push(`${file}: missing ${field}`);
  }
  if (typeof run.stationCapacityWh !== 'number' || run.stationCapacityWh <= 0) errors.push(`${file}: stationCapacityWh must be a positive number`);
  if (typeof run.deviceWatts !== 'number' || run.deviceWatts <= 0) errors.push(`${file}: deviceWatts must be a positive number`);
  if (typeof run.runtimeHours !== 'number' || run.runtimeHours <= 0 || run.runtimeHours > 500) errors.push(`${file}: runtimeHours must be between 0 and 500`);
  if (!['measured', 'planning'].includes(run.type)) errors.push(`${file}: type must be "measured" or "planning"`);
  if (run.date && !/^\d{4}-\d{2}-\d{2}$/.test(run.date)) errors.push(`${file}: date must be YYYY-MM-DD`);
  if (run.date && new Date(run.date) > new Date()) errors.push(`${file}: date is in the future`);
  // A measured run should beat the naive maths by a plausible margin, not by magic:
  // runtime * watts should not exceed capacity by more than 20% (inverter losses work the other way).
  if (typeof run.runtimeHours === 'number' && typeof run.deviceWatts === 'number' && typeof run.stationCapacityWh === 'number') {
    const usedWh = run.runtimeHours * run.deviceWatts;
    if (usedWh > run.stationCapacityWh * 1.2) errors.push(`${file}: runtime x watts (${usedWh.toFixed(0)}Wh) exceeds station capacity (${run.stationCapacityWh}Wh) by too much — check the numbers`);
  }
  return errors;
}

function main() {
  const files = fs.readdirSync(runsDir).filter((f) => f.endsWith('.json') && f !== 'TEMPLATE.json').sort();
  let errors = [];
  for (const file of files) errors = errors.concat(validate(file));
  if (files.length === 0) errors.push('no run files found in runs/');
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exit(1);
  }
  console.log(`OK: ${files.length} run(s) valid`);
}

if (require.main === module) main();
module.exports = { validate };
