'use strict';

const find = selector => document.querySelector(selector);
const keys = [...document.querySelectorAll('#keys button')];
const storageKey = 'mint-timer-v1';
const languageKey = 'webTimer.language';
const schemaVersion = 1;
const language = find('#language');
const dialog = find('dialog');
let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
let t;
let state = initial();
let sound = true;
try {
  choice ||= matchLanguage(localStorage.getItem(languageKey));
  const raw = localStorage.getItem(storageKey);
  if (raw) {
    const saved = JSON.parse(raw);
    if (saved && typeof saved === 'object' &&
        (saved.schemaVersion === undefined || saved.schemaVersion === schemaVersion)) {
      state = restore(saved.timer);
      sound = saved.sound !== false;
    }
  }
} catch { /* Storage can be unavailable or corrupted in private browsing. */ }

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ schemaVersion, timer: state, sound }));
  } catch { /* Continue in memory. */ }
}

find('#version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, dict] of Object.entries(messages)) language.add(new Option(dict.name, code));
language.value = choice || 'auto';

function renderRich(container, text) {
  container.replaceChildren();
  for (const part of String(text).split('\n')) {
    const p = document.createElement('p');
    const chunks = part.split(/\*\*([^*]+)\*\*/g);
    chunks.forEach((chunk, i) => {
      if (!chunk) return;
      if (i % 2 === 1) {
        const strong = document.createElement('strong');
        strong.textContent = chunk;
        p.append(strong);
      } else {
        p.append(document.createTextNode(chunk));
      }
    });
    container.append(p);
  }
}

function translate() {
  const code = choice || detectLanguage(navigator.languages, navigator.language);
  t = messages[code];
  document.documentElement.lang = code;
  updateInstallName(code);
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  language.options[0].textContent = t.auto;
  for (const name of ['language', 'help', 'sound', 'close']) {
    const node = find('#' + name);
    node.setAttribute('aria-label', t[name]);
    node.title = t[name];
  }
  for (const node of document.querySelectorAll('[data-text]')) node.textContent = t[node.dataset.text];
  for (const node of document.querySelectorAll('[data-rich]')) renderRich(node, t[node.dataset.rich]);
  const shareUrl = find('#shareUrl');
  if (shareUrl) shareUrl.setAttribute('aria-label', t.share);
  const moreApps = find('#moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsLabel);
  for (const node of [find('.timer'), find('#keys')]) node.setAttribute('aria-label', t.timer);
  previous = null;
  render();
  showTime(Date.now());
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(languageKey, choice);
    else localStorage.removeItem(languageKey);
  } catch { /* The selection still works for this session. */ }
  const url = new URL(location.href);
  url.searchParams.delete('lang');
  if (location.protocol !== 'file:') history.replaceState(null, '', url);
  translate();
};
window.addEventListener('languagechange', () => { if (!choice) translate(); });

// Seven segments ordered clockwise from the top, then the middle bar.
const segments = [
  'M3 1H53L45 9H11Z', 'M55 2V49L51 53L46 48V11Z',
  'M55 106V59L51 55L46 60V97Z', 'M3 107H53L45 99H11Z',
  'M1 106V59L5 55L10 60V97Z', 'M1 2V49L5 53L10 48V11Z',
  'M6 54L11 49.5H45L50 54L45 58.5H11Z'
];
const patterns = ['012345', '12', '01346', '01236', '1256', '02356', '023456', '012', '0123456', '012356'];
const digit = '<svg viewBox="0 0 56 108" preserveAspectRatio="none">'
  + segments.map(d => '<path d="' + d + '"/>').join('') + '</svg>';
document.querySelectorAll('.pair').forEach(pair => { pair.innerHTML = digit.repeat(2); });
const digits = [...document.querySelectorAll('.pair svg')];

let previous;
function showTime(now) {
  const text = display(state, now);
  if (text === previous) return;
  previous = text;
  digits.forEach((svg, i) => {
    [...svg.children].forEach((bar, j) => bar.classList.toggle('lit', patterns[text[i]].includes(j)));
  });
  find('#time').setAttribute('aria-label', Number(text.slice(0, 2)) + ' ' + t.minutes + ' ' + Number(text.slice(2)) + ' ' + t.seconds);
  document.title = text.slice(0, 2) + ':' + text.slice(2) + ' · ' + homeNames[document.documentElement.lang];
}

let audio;
let ringing;
const tones = new Set();
let mutedByBrowser = false;
function prepareAudio() {
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    audio.onstatechange = () => {
      if (audio.state === 'running') {
        mutedByBrowser = false;
        queueAlarm();
      } else if (queuedAt !== undefined) {
        silence();
        queuedAt = undefined;
      }
      showNotice();
    };
    audio.resume().catch(() => {
      mutedByBrowser = true;
      showNotice();
    });
    mutedByBrowser = false;
  } catch { mutedByBrowser = true; }
}

function beep(count, preview = false, at = audio?.currentTime) {
  if (!audio || (!preview && (!sound || audio.state !== 'running'))) return;
  for (let i = 0; i < count; i++) {
    const start = at + i * .18;
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.frequency.value = 1046;
    volume.gain.setValueAtTime(0, start);
    volume.gain.linearRampToValueAtTime(.23, start + .009);
    volume.gain.exponentialRampToValueAtTime(.001, start + .145);
    tone.connect(volume).connect(audio.destination);
    tones.add(tone);
    tone.onended = () => tones.delete(tone);
    tone.start(start);
    tone.stop(start + .15);
  }
}

function silence() {
  for (const tone of tones) {
    try { tone.stop(); } catch { /* Already stopped. */ }
  }
  tones.clear();
}

// Queue the first burst on the audio clock before the final UI tick. Recheck
// the deadline after visibility changes because mobile audio may be suspended.
let queuedAt;
function queueAlarm() {
  if (state.phase !== 'running' || !sound || audioBlocked()) return;
  const ms = reading(state, Date.now());
  const remaining = state.up ? MAX_MS - ms : ms;
  if (remaining > 3000 || remaining <= 0) {
    if (queuedAt !== undefined) silence();
    queuedAt = undefined;
    return;
  }
  const at = audio.currentTime + remaining / 1000;
  if (queuedAt !== undefined && Math.abs(at - queuedAt) < .08) return;
  if (queuedAt !== undefined) silence();
  queuedAt = at;
  beep(3, false, at);
}

function alarm() {
  clearInterval(ringing);
  const onTime = state.phase === 'done' && sound && queuedAt !== undefined &&
    !audioBlocked() && Math.abs(audio.currentTime - queuedAt) < .6;
  queuedAt = undefined;
  if (!onTime) silence();
  if (state.phase !== 'done' || !sound || !audio) return;
  const until = Date.now() + 60000;
  if (!onTime) beep(3);
  ringing = setInterval(() => {
    if (Date.now() >= until) clearInterval(ringing);
    else beep(3);
  }, 1200);
}

let lock;
let requestingLock = false;
async function syncLock() {
  if (state.phase !== 'running' || document.hidden) {
    const held = lock;
    lock = null;
    await held?.release().catch(() => {});
  } else if (!lock && !requestingLock && navigator.wakeLock) {
    requestingLock = true;
    try {
      const acquired = await navigator.wakeLock.request('screen');
      if (state.phase !== 'running' || document.hidden) await acquired.release();
      else {
        lock = acquired;
        acquired.addEventListener('release', () => {
          if (lock === acquired) lock = null;
          showNotice();
        });
      }
    } catch { /* The OS may decline, e.g. in low power mode. */ }
    finally { requestingLock = false; }
  }
  showNotice();
}

function audioBlocked() {
  return mutedByBrowser || audio?.state !== 'running';
}

function needsAudio() {
  return sound && (state.phase === 'running' || state.phase === 'done') && audioBlocked();
}

function showNotice() {
  find('#notice').textContent = state.phase === 'idle' && Number(state.entry) > 9959 ? t.limit : '';
  const blocked = needsAudio();
  const warning = find('#warning');
  const active = !sound ? 'muted' : blocked ? 'blocked' : 'warning';
  for (const message of warning.querySelectorAll('[data-text]')) {
    message.setAttribute('aria-hidden', String(message.dataset.text !== active));
  }
  warning.classList.toggle('alert', !sound || blocked);
  if (find('#feedback').textContent) find('#feedback').textContent = audioBlocked() ? t.blocked : t.heard;
}

const labels = {
  idle: ['start', 'M6 4 20 12 6 20Z'],
  paused: ['resume', 'M6 4 20 12 6 20Z'],
  running: ['pause', 'M6 4h3v16H6zM15 4h3v16h-3z'],
  done: ['stop', 'M5 5h14v14H5z']
};
function render() {
  const { phase, up } = state;
  find('.timer').className = 'timer ' + phase + (up ? ' up' : '');
  find('#start span').textContent = t[labels[phase][0]];
  find('#symbol').setAttribute('d', labels[phase][1]);
  find('#mode').textContent = phase === 'done' ? (up ? t.limit : t.done)
    : phase === 'paused' ? t.paused : up ? t.up : t.timer;
  find('#sound').setAttribute('aria-pressed', String(sound));
  keys.forEach(key => { key.disabled = phase === 'running'; });
  showNotice();
}

let timeout;
function dispatch(action) {
  const now = Date.now();
  const next = update(state, action, now);
  if (state !== next) {
    state = next;
    if (state.phase === 'done') dialog.close();
    save();
    render();
    syncLock();
    alarm();
  }
  showTime(now);
  clearTimeout(timeout);
  if (state.phase === 'running') {
    queueAlarm();
    const ms = reading(state, now);
    const delay = state.up ? 1000 - ms % 1000 : ms % 1000 || 1000;
    timeout = setTimeout(() => dispatch('tick'), Math.max(0, now + delay - Date.now()));
  }
}

keys.forEach(key => key.onclick = () => dispatch(key.textContent));
find('#start').onclick = () => {
  if (sound && ['idle', 'paused'].includes(state.phase)) prepareAudio();
  dispatch('start');
};
find('#clear').onclick = () => dispatch('clear');
find('#sound').onclick = () => {
  sound = !sound;
  if (sound) prepareAudio();
  alarm();
  if (sound && state.phase !== 'done') beep(1, true);
  save();
  render();
};
let toastTimer;
function showToast(message) {
  const toast = find('#toast');
  if (!toast) return;
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.toggle('show', true);
  toastTimer = setTimeout(() => {
    toast.classList.toggle('show', false);
  }, 1800);
}
function hideToast() {
  clearTimeout(toastTimer);
  const toast = find('#toast');
  if (toast) toast.classList.toggle('show', false);
}
find('#help').onclick = () => {
  find('#feedback').textContent = '';
  const shareStatus = find('#shareStatus');
  const shareUrl = find('#shareUrl');
  if (shareStatus) { shareStatus.textContent = ''; shareStatus.hidden = true; }
  if (shareUrl) shareUrl.hidden = true;
  hideToast();
  dialog.showModal();
};
const shareButton = find('#share');
if (shareButton) {
  shareButton.onclick = async () => {
    const more = find('#moreApps');
    const url = more ? new URL('../timer/', more.href).href : location.origin + location.pathname;
    const status = find('#shareStatus');
    const box = find('#shareUrl');
    status.hidden = true;
    box.hidden = true;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: homeNames[document.documentElement.lang], url });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }
    try {
      if (!navigator.clipboard?.writeText) throw Error();
      await navigator.clipboard.writeText(url);
      showToast(t.shareCopied);
    } catch {
      hideToast();
      box.value = url;
      box.hidden = false;
      status.textContent = t.shareManual;
      status.hidden = false;
      box.focus();
      box.select();
    }
  };
}
let errorShown = false;
function showError(reason) {
  if (errorShown || reason?.name === 'AbortError') return;
  const bar = find('#errorBar');
  if (!bar) return;
  errorShown = true;
  bar.hidden = false;
}
window.addEventListener('error', event => {
  if (event?.error || event?.message) showError(event.error);
});
window.addEventListener('unhandledrejection', event => {
  showError(event?.reason);
});
const errorReload = find('#errorReload');
if (errorReload) errorReload.onclick = () => location.reload();
const errorReset = find('#errorReset');
if (errorReset) errorReset.onclick = () => {
  try {
    localStorage.removeItem(storageKey);
    localStorage.removeItem(languageKey);
  } catch { /* Continue reloading even when storage is blocked. */ }
  location.reload();
};
find('#test').onclick = () => {
  prepareAudio();
  beep(3, true);
  find('#feedback').textContent = audioBlocked() ? t.blocked : t.heard;
};
find('#warning').onclick = () => {
  if (!sound) find('#sound').click();
  else if (needsAudio()) {
    prepareAudio();
    if (state.phase === 'done') alarm();
    else beep(1, true);
    showNotice();
  } else find('#help').click();
};
document.addEventListener('keydown', event => {
  if (dialog.open || event.target === language || event.ctrlKey || event.metaKey || event.altKey) return;
  if (typeof event.target?.matches === 'function' && event.target.matches('input, textarea, select')) return;
  if (event.key === '?') {
    event.preventDefault();
    find('#help').click();
    return;
  }
  if (/^[0-9]$/.test(event.key)) dispatch(event.key);
  if (event.key === 'Backspace') dispatch('erase');
  if (event.key === 'Escape' || event.key === 'Delete') dispatch('clear');
  if (['Enter', ' '].includes(event.key) && event.target === document.body) {
    event.preventDefault();
    if (!event.repeat) find('#start').click();
  }
});

function refresh() {
  dispatch('tick');
  syncLock();
  if (!document.hidden && audio && sound && ['running', 'done'].includes(state.phase)) {
    audio.resume().then(queueAlarm).catch(showNotice);
  }
}
document.addEventListener('visibilitychange', refresh);
window.addEventListener('pageshow', refresh);
translate();
refresh();
