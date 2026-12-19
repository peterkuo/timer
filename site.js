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

const installedMode = navigator.standalone === true ||
  (typeof matchMedia === 'function' && matchMedia('(display-mode: standalone), (display-mode: minimal-ui)').matches);
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const button = document.getElementById('update');
  const status = document.getElementById('updateStatus');
  const workers = navigator.serviceWorker;
  workers.register('./sw.js', {updateViaCache:'none'})
    .catch(error => console.warn('Offline cache unavailable', error));

  function report(key) {
    status.dataset.text = key;
    status.textContent = messages[document.documentElement.lang][key];
  }

  // On a first, uncontrolled visit the network has already supplied this page.
  if (!workers.controller) {
    workers.ready.then(reg => reg.active.postMessage(installedMode ? 'prime-installed' : 'prime-browser'))
      .catch(()=>{});
  }
  const hint = document.querySelector('[data-text="updates"]');
  if (!installedMode && hint) {
    hint.dataset.text = 'browserUpdates';
    hint.textContent = messages[document.documentElement.lang].browserUpdates;
  }
  button.hidden = !installedMode;
  button.onclick = async () => {
    if (button.disabled) return;
    button.disabled = true;
    report('checking');
    const channel = new MessageChannel();
    let timer;
    try {
      const version = await new Promise((resolve, reject) => {
        timer = setTimeout(reject, 30000);
        channel.port1.onmessage = event => resolve(event.data);
        workers.ready.then(reg => {
          reg.active.postMessage('check-and-update', [channel.port2]);
        }).catch(reject);
      });
      if (!Number.isInteger(version)) throw Error('Update unavailable');
      if (version <= Number(RELEASE.slice(1))) report('latest');
      else {
        report('updated');
      }
    } catch {
      report('updateFailed');
    } finally {
      clearTimeout(timer);
      channel.port1.close();
      button.disabled = false;
    }
  };
}
