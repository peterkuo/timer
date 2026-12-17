const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { messages, matchLanguage } = require('../locales.js');

const root = 'https://peterkuo.github.io/webTimer/';
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

function load(url, online = true) {
  const tags = [];
  const document = {
    title: '01:30 · Timer',
    createElement: tag => ({ tag, dataset: {} }),
    head: { appendChild: item => tags.push(item) }
  };
  vm.runInNewContext(read('site.js'), {
    location: new URL(url), navigator: { onLine: online }, URLSearchParams, matchLanguage, document
  });
  return { canonical: tags.find(t => t.rel === 'canonical').href, scripts: tags.filter(t => t.tag === 'script') };
}

test('GoatCounter uses a fixed page name and never binds button events', () => {
  const { scripts } = load(root + '?lang=ja&test=private');
  assert.equal(scripts.length, 1);
  const [script] = scripts;
  assert.equal(script.src, 'https://gc.zgo.at/count.js');
  assert.equal(script.async, true);
  assert.equal(script.dataset.goatcounter, 'https://taione.goatcounter.com/count');
  assert.deepEqual(JSON.parse(script.dataset.goatcounterSettings), {
    title: 'webTimer', path: '/webTimer/', no_events: true
  });
});

test('no analytics on preview, file, fork, sibling projects or offline launch', () => {
  for (const url of ['http://127.0.0.1:4176/', 'file:///webTimer/index.html',
    'https://example.org/webTimer/', 'https://peterkuo.github.io/typing-studio/']) {
    assert.equal(load(url).scripts.length, 0);
  }
  assert.equal(load(root, false).scripts.length, 0);
});

test('Search Console tag, language links, canonicals and sitemap match the supported locales', () => {
  const head = read('index.html').split('</head>')[0];
  const tags = head.match(/<meta\b[^>]*\bname="google-site-verification"[^>]*>/gi) || [];
  assert.equal(tags.length, 1);
  assert.match(tags[0], /content="HnzafYSLquc9zjhIVdD4MhdyAKtm12UkWncQDFKzTZM"/);
  const alternate = [...head.matchAll(/rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)];
  const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(urls, [root, ...Object.keys(messages).map(code => root + '?lang=' + code)]);
  assert.deepEqual(alternate.map(m => m[2]), urls);
  for (const [, lang, href] of alternate) {
    assert.equal(load(href).canonical, href);
    if (href === root) assert.equal(lang, 'x-default');
    else assert.equal(matchLanguage(lang), new URL(href).searchParams.get('lang'));
  }
  assert.equal(load(root + '?lang=zh-HK&ref=abc').canonical, root + '?lang=zh-TW');
});
