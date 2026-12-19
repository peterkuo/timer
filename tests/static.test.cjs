const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const asset = name => fs.readFileSync(path.join(__dirname, '..', name));

test('offline install covers the page, scripts, styles and home screen icons under a project path', async () => {
  const scope = 'https://example.org/webTimer/';
  const manifest = JSON.parse(asset('manifest.webmanifest'));
  for (const field of ['start_url', 'scope']) assert.equal(new URL(manifest[field], scope).href, scope);
  assert.equal(manifest.display, 'standalone');
  const listeners = {};
  const files = new Set();
  const cache = { match: async () => undefined, addAll: requests => requests.forEach(request => files.add(request.url)) };
  const self = { registration: { scope }, skipWaiting() {}, addEventListener: (event, handler) => listeners[event] = handler };
  const context = vm.createContext({
    self, caches: { open: async () => cache },
    Request: class { constructor(url) { this.url = url; } },
    importScripts: path => vm.runInContext(asset(path).toString(), context)
  });
  vm.runInContext(asset('sw.js').toString(), context);
  let installation;
  listeners.install({ waitUntil: task => installation = task });
  await installation;
  assert.equal(files.size, 0);
  listeners.message({ data: 'prime-browser', ports: [], waitUntil: task => installation = task });
  await installation;
  const links = [...asset('index.html').toString().matchAll(/(?:href|src)="(\.\/[^"]+)"/g)].map(m => m[1]);
  for (const url of [...links, manifest.start_url, './index.html', ...manifest.icons.map(i => i.src)]) {
    assert.ok(files.has(url), url);
  }
  for (const url of files) {
    assert.ok(new URL(url, scope).href.startsWith(scope));
    const data = asset(url === './' ? 'index.html' : url);
    assert.ok(data.length > 0);
    if (url.endsWith('.png')) {
      const size = Number(url.match(/(\d+)\.png/)[1]);
      assert.equal(data.readUInt32BE(16), size);
      assert.equal(data.readUInt32BE(20), size);
    }
  }
});

test('opening and worker replacement keep the installed release until a manual request', async () => {
  const events = {}, calls = [], replies = [];
  let online = 2, installed = 2;
  const version = n => new Response("const RELEASE = 'v00" + n + "';");
  const cache = {
    match:async () => version(installed),
    addAll:async requests => {
      calls.push('install');
      assert.ok(requests.length > 5);
      if (online === 4) throw Error('incomplete download');
      installed = online;
    }
  };
  const self = {registration:{scope:'https://example.org/app/'},
    addEventListener(type, fn) { events[type] = fn; }, skipWaiting(){}, clients:{claim(){}}};
  vm.runInNewContext(asset('sw.js').toString(), {self, Request:class {},
    caches:{open:async () => cache, keys:async () => ['webapp:https://example.org/other/:manual']},
    fetch:async url => { calls.push(url); return version(online); }});
  let ready;
  const event = {waitUntil(p) { ready = p; }, ports:[{postMessage:n => replies.push(n)}]};
  for (const stage of ['install','activate']) {
    events[stage](event);
    await ready;
  }
  assert.deepEqual(calls, []);
  for (online of [2,3,4]) {
    events.message({...event, data:'check-and-update'});
    await ready;
  }
  assert.deepEqual(calls,['./version.js','./version.js','install','./version.js','install']);
  assert.deepEqual(replies,[2,3,null]);
  assert.equal(installed,3);
});

test('Help offers manual installation only on the hosted page', () => {
  const page = asset('index.html').toString();
  const offline = asset('webTimer.html').toString();
  assert.match(page, /id="update".*data-text="checkUpdate"/);
  assert.equal(require('../locales.js').messages['zh-TW'].checkUpdate, '檢查更新並安裝');
  assert.match(offline, /data-text="fixedVersion"/);
  assert.doesNotMatch(offline, /id="update"|serviceWorker/);
});
