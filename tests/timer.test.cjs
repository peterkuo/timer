const { test } = require('node:test');
const assert = require('node:assert/strict');
const { initial, update, display, restore } = require('../timer.js');

function type(text) {
  return [...text].reduce((s, key) => update(s, key, 0), initial());
}

test('130 is 1:30, even with infrequent ticks', () => {
  const state = update(type('130'), 'start', 500);
  assert.equal(display(state, 500), '0130');
  assert.equal(display(state, 1499), '0130');
  assert.equal(display(state, 1500), '0129');
  assert.equal(display(state, 30500), '0100');
  assert.equal(display(state, 90499), '0001');
  assert.equal(update(state, 'tick', 90500).phase, 'done');
});

test('paused timer preserves milliseconds and can resume after a reload', () => {
  const state = update(type('2'), 'start', 0);
  const paused = update(state, 'start', 650);
  assert.equal(display(paused, 10000), '0002');
  const resumed = update(restore(JSON.parse(JSON.stringify(paused))), 'start', 10000);
  assert.equal(display(resumed, 10350), '0001');
  assert.equal(update(resumed, 'tick', 11350).phase, 'done');
});

test('restoring an expired countdown shows the alarm and recalls the original entry', () => {
  const running = update(type('130'), 'start', 0);
  const done = update(restore(JSON.parse(JSON.stringify(running))), 'tick', 300000);
  assert.equal(done.phase, 'done');
  assert.equal(display(done, 300000), '0000');
  assert.deepEqual(update(done, 'start', 300000), type('130'));
  assert.deepEqual(update(done, 'clear', 300000), initial());
});

test('zero starts a stopwatch, capped at 99:59', () => {
  const state = update(initial(), 'start', 500);
  assert.equal(state.up, true);
  assert.equal(display(state, 1499), '0000');
  assert.equal(display(state, 60500), '0100');
  const end = update(state, 'tick', 6001000);
  assert.equal(display(end, 6001000), '9959');
  assert.equal(end.phase, 'done');
});

test('digits roll over after four keys, normalize seconds and clamp at the limit', () => {
  assert.equal(display(type('12345'), 0), '2345');
  assert.equal(display(update(type('90'), 'start', 0), 0), '0130');
  assert.equal(display(update(type('9999'), 'start', 0), 0), '9959');
});

test('running timer ignores number keys, paused timer accepts a replacement', () => {
  const running = update(type('55'), 'start', 0);
  assert.equal(update(running, '2', 600), running);
  assert.deepEqual(update(update(running, 'start', 600), '1', 800), type('1'));
  assert.deepEqual(update(running, 'clear', 800), initial());
});

test('malformed stored data is discarded', () => {
  for (const invalid of [null, {}, { ...initial(), entry: '12345' }, { ...initial(), value: -1 }]) {
    assert.deepEqual(restore(invalid), initial());
  }
});
