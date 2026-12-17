// Smoke test for Shakil Portfolio. Run with: node --test tests/smoke.test.js
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');

test('repository has essential files', ()=> {
  for (const file of ['README.md', 'LICENSE', 'Shakil-Khan-Portfolio.html']) {
    assert.ok(fs.existsSync(file), file + ' should exist');
  }
});

test('entry page is HTML', ()=> {
  const html = fs.readFileSync('Shakil-Khan-Portfolio.html', 'utf8');
  assert.match(html,/<html/i);
});
