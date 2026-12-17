'use strict';

const find = selector => document.querySelector(selector);
const keys = [...document.querySelectorAll('#keys button')];
const storageKey = 'mint-timer-v1';
let state = initial();
let sound = true;
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  state = restore(saved?.timer);
  sound = saved?.sound !== false;
} catch { /* Storage can be unavailable in private browsing. */ }

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ timer: state, sound }));
  } catch { /* Continue in memory. */ }
}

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
  find('#time').ariaLabel = Number(text.slice(0, 2)) + ' 分 ' + Number(text.slice(2)) + ' 秒';
  document.title = text.slice(0, 2) + ':' + text.slice(2) + ' 薄荷計時器';
}

let audio;
let ringing;
const tones = new Set();
let mutedByBrowser = false;
function prepareAudio() {
  if (!sound) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    audio.onstatechange = showNotice;
    audio.resume().catch(showNotice);
    mutedByBrowser = false;
  } catch { mutedByBrowser = true; }
}

function beep(count) {
  if (!sound || !audio || (count > 1 && audio.state !== 'running')) return;
  for (let i = 0; i < count; i++) {
    const start = audio.currentTime + i * .18;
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

function alarm() {
  clearInterval(ringing);
  for (const tone of tones) tone.stop();
  tones.clear();
  if (state.phase !== 'done' || !sound || !audio) return;
  const until = Date.now() + 60000;
  beep(3);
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

function showNotice() {
  let note = '';
  if (state.phase === 'running' || state.phase === 'done') {
    if (sound && (mutedByBrowser || audio?.state !== 'running')) note = '輕觸啟用聲音';
    else if (lock) note = '螢幕常亮';
  } else if (state.phase === 'idle' && duration(state.entry) === MAX_MS && Number(state.entry) > 9959) {
    note = '上限 99 分 59 秒';
  }
  find('#notice').textContent = note;
}

const labels = {
  idle: ['開始', 'M6 4 20 12 6 20Z'],
  paused: ['繼續', 'M6 4 20 12 6 20Z'],
  running: ['暫停', 'M6 4h3v16H6zM15 4h3v16h-3z'],
  done: ['停止', 'M5 5h14v14H5z']
};
function render() {
  const { phase, up } = state;
  find('.timer').className = 'timer ' + phase + (up ? ' up' : '');
  find('#start span').textContent = labels[phase][0];
  find('#symbol').setAttribute('d', labels[phase][1]);
  find('#mode').textContent = phase === 'done' ? (up ? '已達上限' : '時間到')
    : phase === 'paused' ? '已暫停' : up ? '正計時' : '倒數計時';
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
    save();
    render();
    syncLock();
    alarm();
  }
  showTime(now);
  clearTimeout(timeout);
  if (state.phase === 'running') {
    const ms = reading(state, now);
    const delay = state.up ? 1000 - ms % 1000 : ms % 1000 || 1000;
    timeout = setTimeout(() => dispatch('tick'), delay);
  }
}

keys.forEach(key => key.onclick = () => dispatch(key.textContent));
find('#start').onclick = () => {
  prepareAudio();
  dispatch('start');
};
find('#clear').onclick = () => dispatch('clear');
find('#sound').onclick = () => {
  sound = !sound;
  if (sound) prepareAudio();
  alarm();
  if (sound && state.phase !== 'done') beep(1);
  save();
  render();
};
find('#help').onclick = () => find('dialog').showModal();
find('.screen').onclick = () => {
  if (state.phase === 'running' || state.phase === 'done') {
    prepareAudio();
    alarm();
  }
};
document.addEventListener('keydown', event => {
  if (find('dialog').open || event.ctrlKey || event.metaKey || event.altKey) return;
  if (/^[0-9]$/.test(event.key)) dispatch(event.key);
  if (event.key === 'Escape' || event.key === 'Delete') dispatch('clear');
  if (['Enter', ' '].includes(event.key) && event.target === document.body) {
    event.preventDefault();
    if (!event.repeat) find('#start').click();
  }
});

function refresh() {
  dispatch('tick');
  syncLock();
  if (!document.hidden && audio && sound) audio.resume().catch(showNotice);
}
document.addEventListener('visibilitychange', refresh);
window.addEventListener('pageshow', refresh);
render();
refresh();
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(error => console.warn('離線快取無法啟用', error));
}
