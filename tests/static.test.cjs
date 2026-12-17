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
  const cache = { addAll: requests => requests.forEach(request => files.add(request.url)) };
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
