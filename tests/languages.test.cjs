const { test } = require('node:test');
const assert = require('node:assert/strict');
const { messages, detectLanguage, matchLanguage } = require('../locales.js');
const { update, initial, display } = require('../timer.js');

test('Typing Studio locales and Bengali have complete UI and help text', () => {
  const supported = 'en zh-TW zh-CN hi th pt es id ja ko vi de fr it tr ru ar bn'.split(' ');
  assert.deepEqual(Object.keys(messages).sort(), supported.sort());
  for (const code of supported) {
    assert.equal(matchLanguage(code), code);
    assert.deepEqual(Object.keys(messages[code]), Object.keys(messages.en));
    assert.ok(Object.values(messages[code]).every(value => value.trim().length));
    assert.match(messages[code].installApple, /Safari/);
    assert.match(messages[code].installAndroid, /Chrome/);
    assert.match(messages[code].author, /TaiOne/);
    assert.match(messages[code].download, /HTML/);
    for (const key of ['warning', 'muted', 'blocked', 'heard', 'how', 'details', 'installApple', 'installAndroid', 'author', 'download']) {
      if (code !== 'en') assert.notEqual(messages[code][key], messages.en[key]);
    }
  }
});

test('an unsupported primary language goes straight to English', () => {
  assert.equal(detectLanguage(['pl-PL', 'pt-BR', 'es']), 'en');
  assert.equal(detectLanguage(['nl-NL', 'zh-TW'], 'zh-TW'), 'en');
  assert.equal(detectLanguage(['und', 'ja']), 'en');
  assert.equal(detectLanguage([]), 'en');
  assert.equal(detectLanguage(undefined, 'pl-PL'), 'en');
});

test('automatic language honors the primary locale and its regional variants', () => {
  assert.equal(detectLanguage(['es-419', 'en-GB']), 'es');
  assert.equal(detectLanguage(['ar-EG']), 'ar');
  assert.equal(detectLanguage(['bn-IN']), 'bn');
  assert.equal(detectLanguage([], 'pt-BR'), 'pt');
  assert.equal(detectLanguage(undefined, 'zh-HK'), 'zh-TW');
});

test('script wins over Chinese region', () => {
  for (const tag of ['zh-TW', 'zh_hk', 'zh-MO', 'zh-Hant-CN']) assert.equal(matchLanguage(tag), 'zh-TW');
  for (const tag of ['zh-CN', 'zh-SG', 'zh-Hans-HK', 'zh']) assert.equal(matchLanguage(tag), 'zh-CN');
});

test('backspace corrects entry but never changes a running timer', () => {
  let state = initial();
  for (const key of ['1','3','4','erase','0']) state = update(state, key, 0);
  assert.equal(display(state, 0), '0130');
  state = update(state, 'start', 0);
  assert.equal(update(state, 'erase', 30500), state);
  assert.equal(display(state, 30500), '0100');
});
