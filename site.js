'use strict';

// Explicit language URLs are separate search results. The automatic entry
// stays canonical at the root regardless of the visitor's saved preference.
(() => {
  const root = 'https://peterkuo.github.io/webTimer/';
  const locale = matchLanguage(new URLSearchParams(location.search).get('lang'));
  const canonical = document.createElement('link');
  canonical.rel = 'canonical';
  canonical.href = locale ? root + '?lang=' + locale : root;
  document.head.appendChild(canonical);

  if (location.origin !== 'https://peterkuo.github.io' ||
      !['/webTimer/', '/webTimer/index.html'].includes(location.pathname) ||
      navigator.onLine === false) return;

  // Never send the live document title (it contains the user's timer reading).
  const script = document.createElement('script');
  script.async = true;
  script.dataset.goatcounter = 'https://taione.goatcounter.com/count';
  script.dataset.goatcounterSettings = JSON.stringify({
    path: '/webTimer/', title: 'webTimer', no_events: true
  });
  script.src = 'https://gc.zgo.at/count.js';
  document.head.appendChild(script);
})();
