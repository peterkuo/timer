const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

// Exercise the real event handlers against a deterministic audio clock. This
// checks the requested samples and notices, not the device speaker or volume.
function page(blocked = false, portable = false, search = '') {
  let now = 0;
  const bursts = [];
  class AudioContext {
    state = 'running';
    get currentTime() { return now / 1000; }
    resume() { return Promise.resolve(); }
    createOscillator() {
      const tone = {
        frequency: {}, connect: v => v,
        start(time) { this.startAt = time; bursts.push(this); },
        stop(time) { this.stopAt = time ?? now / 1000; }
      };
      return tone;
    }
    createGain() {
      return { connect() {}, gain: { setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} } };
    }
  }
  const nodes = new Map();
  function find(key) {
    if (!nodes.has(key)) nodes.set(key, {
      textContent: '', options: [], classList: { toggle() {} }, hidden: true,
      add(item) { this.options.push(item); }, setAttribute() {}, close() {}, showModal() { this.open = true; }
    });
    return nodes.get(key);
  }
  const notices = ['warning', 'muted', 'blocked'].map(text => ({
    dataset: { text }, setAttribute(name, value) { this[name] = value; }
  }));
  find('#warning').querySelectorAll = () => notices;
  const context = vm.createContext({
    document: { documentElement: {}, querySelector: find, getElementById: () => null, addEventListener() {},
      querySelectorAll: selector => selector === '[data-text]' ? notices : [] },
    window: { AudioContext: blocked ? undefined : AudioContext, addEventListener() {} },
    location: { search, protocol: 'file:' }, navigator: { languages: ['en'] }, URLSearchParams,
    Option: class {}, Date: { now: () => now }, setInterval() {}, clearInterval() {}, setTimeout() {}, clearTimeout() {}
  });
  const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
  const scripts = portable
    ? [...read('webTimer.html').matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1])
    : ['version.js', 'timer.js', 'locales.js', 'home-names.js', 'app.js'].map(read);
  for (const source of scripts) vm.runInContext(source, context);
  const notice = () => {
    const visible = notices.filter(node => node['aria-hidden'] === 'false');
    assert.equal(visible.length, 1);
    return visible[0].textContent;
  };
  return { find, bursts, notice, context, act(action, time) {
    now = time;
    if (action.startsWith('#')) find(action).onclick();
    else context.dispatch(action);
  }};
}

test('standalone file starts without a network or storage and runs the alarm', () => {
  const { act, find, bursts } = page(false, true);
  act('2', 0);
  act('#start', 0);
  assert.equal(bursts[0].startAt, 2);
  act('tick', 2020);
  assert.equal(find('#mode').textContent, 'Time’s up');
  act('#clear', 2100);
  act('#start', 2200);
  assert.equal(find('#mode').textContent, 'Stopwatch');
});

test('audio deadline survives late UI ticks and pause cancels the old alarm', () => {
  const { act, bursts, find } = page();
  act('2', 0);
  act('#start', 0);
  assert.equal(bursts.length, 3);
  assert.equal(bursts[0].startAt, 2);
  act('#start', 550);
  assert.equal(bursts[0].stopAt, .55);
  act('#start', 5000);
  assert.equal(bursts[3].startAt, 6.45);
  act('tick', 6043);
  act('tick', 6550);
  assert.equal(find('#mode').textContent, 'Time’s up');
  assert.equal(bursts.length, 6);
  act('#clear', 6560);
  assert.equal(bursts[5].stopAt, 6.56);
});

test('unavailable audio keeps counting, warns the user and still shows completion', () => {
  const { act, find, notice } = page(true);
  act('1', 0);
  act('#start', 0);
  assert.match(notice(), /unavailable/);
  act('tick', 1500);
  assert.equal(find('#mode').textContent, 'Time’s up');
  assert.match(notice(), /retry/);
});

test('muting cancels queued audio and shows a visible warning', () => {
  const { act, bursts, notice } = page();
  act('2', 0);
  act('#start', 0);
  act('#sound', 300);
  assert.match(notice(), /muted/);
  assert.equal(bursts[0].stopAt, .3);
  act('tick', 2200);
  assert.equal(bursts.length, 3);
  act('#sound', 2300);
  assert.match(notice(), /Locking/);
});

test('preset ?t=0500 prefills entry, tapping display erases one digit, and normal warning stays quiet', () => {
  const { act, find, context } = page(false, false, '?t=0500');
  assert.match(context.document.title, /^05:00 · /);
  act('#time', 0);
  assert.match(context.document.title, /^00:50 · /);
  act('#warning', 0);
  assert.notEqual(find('dialog').open, true);
});

test('clearing a running timer offers undo that restores paused progress', () => {
  const { act, find, context } = page();
  act('1', 0);
  act('0', 0);
  act('#start', 0);
  act('#clear', 3000);
  assert.equal(find('#undoBar').hidden, false);
  assert.match(context.document.title, /^00:00 · /);
  act('#undoClear', 3200);
  assert.equal(find('#undoBar').hidden, true);
  assert.equal(find('#mode').textContent, 'Paused');
  assert.match(context.document.title, /^00:07 · /);
});
