const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { validate } = require('../scripts/validate');

test('every run file in runs/ is valid', () => {
  const runsDir = path.join(__dirname, '..', 'runs');
  const files = fs.readdirSync(runsDir).filter((f) => f.endsWith('.json') && f !== 'TEMPLATE.json');
  assert.ok(files.length > 0, 'at least one run file should exist');
  const errors = files.flatMap(validate);
  assert.deepEqual(errors, []);
});

test('seed run: C1000 + heated CPAP is 15.8h', () => {
  const run = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'runs', 'wattandhour-c1000-cpap-heated.json'), 'utf8'));
  assert.equal(run.runtimeHours, 15.8);
  assert.equal(run.type, 'planning');
});
