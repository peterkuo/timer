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

test('Search Console tag, language links, canonicals and sitemap match the supported locales', () => {
  const head = read('index.html').split('</head>')[0];
  const tags = head.match(/<meta\b[^>]*\bname="google-site-verification"[^>]*>/gi) || [];
  assert.equal(tags.length, 1);
  assert.match(tags[0], /content="sS6SFQzbdphaP0U0rp6P0CCp102t5rl9diOV5Gc1uXQ"/);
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
