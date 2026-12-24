import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { offlineHTML } from '../tools/offline.mjs';

const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n');

test('portable HTML is current, licensed and self-contained', () => {
  const html = read('webTimer.html');
  assert.equal(html, offlineHTML(), 'Run node tools/offline.mjs');
  const moreAppsTag = /<a id="moreApps" href="https:\/\/peterkuo\.github\.io\/webApps\/" target="_blank" rel="noopener noreferrer" data-text="moreApps">See more apps by TaiOne ↗<\/a>/g;
  assert.equal((html.match(moreAppsTag) || []).length, 1, 'Expected R042 moreApps link in offline HTML');
  assert.doesNotMatch(html.replace(moreAppsTag, ''), /\b(?:href|src)\s*=|goatcounter|google-site-verification|https?:\/\//i);
  assert.doesNotMatch(read('style.css'), /@import\b|url\(/i);
  assert.ok(html.includes(read('LICENSE').trimEnd()));
  assert.ok(html.includes(read('version.js').trim()));
  assert.ok(html.includes(read('style.css')));
  assert.match(html, /<meta name="author" content="TaiOne">/);
  assert.equal([...html.matchAll(/<script>/g)].length, 5);
});

test('Ctrl+S and Command+S use the same link as touch, leaving other shortcuts alone', () => {
  assert.match(read('index.html'), /id="offline" href="\.\/webTimer.html" download="timer.html"/);
  let onKey, downloads = 0;
  const document = {
    addEventListener(type, handler) { assert.equal(type, 'keydown'); onKey = handler; },
    getElementById(id) { assert.equal(id, 'offline'); return { click() { downloads++; } }; }
  };
  runInNewContext(read('download.js'), { document });
  function press(options) {
    let handled = false;
    onKey({ key: 's', ctrlKey: false, metaKey: false, cancelable: true,
      preventDefault() { handled = true; }, ...options });
    return handled;
  }
  assert.ok(press({ ctrlKey: true }));
  assert.ok(press({ metaKey: true, key: 'S' }));
  assert.ok(press({ ctrlKey: true, repeat: true }));
  for (const options of [{}, { ctrlKey: true, key: 'p' }, { ctrlKey: true, shiftKey: true },
    { metaKey: true, altKey: true }, { ctrlKey: true, cancelable: false }]) {
    assert.equal(press(options), false);
  }
  assert.equal(downloads, 2);
});
