// Keep the original keypad entry and a millisecond snapshot at each run boundary.
const MAX_MS = 5999000;

function initial() {
  return { phase: 'idle', entry: '', up: false, value: 0, since: 0 };
}

function duration(entry) {
  const digits = Number(entry);
  return Math.min(MAX_MS, (Math.floor(digits / 100) * 60 + digits % 100) * 1000);
}

function reading(state, now) {
  if (state.phase !== 'running') return state.value;
  const elapsed = Math.max(0, now - state.since);
  return state.up ? Math.min(MAX_MS, state.value + elapsed) : Math.max(0, state.value - elapsed);
}

function display(state, now) {
  if (state.phase === 'idle') return state.entry.padStart(4, '0');
  const ms = reading(state, now);
  const seconds = state.up ? Math.floor(ms / 1000) : Math.ceil(ms / 1000);
  return String(Math.floor(seconds / 60) * 100 + seconds % 60).padStart(4, '0');
}

function update(state, action, now) {
  if (action === 'clear') return initial();
  if (action === 'erase' && state.phase === 'idle') return { ...state, entry: state.entry.slice(0, -1) };
  if (state.phase === 'running') {
    const value = reading(state, now);
    if (value === (state.up ? MAX_MS : 0)) return { ...state, phase: 'done', value };
    if (action === 'start') return { ...state, phase: 'paused', value };
    return state;
  }
  if (/^[0-9]$/.test(action)) {
    const prefix = state.phase === 'idle' ? state.entry : '';
    return { ...initial(), entry: (prefix + action).slice(-4) };
  }
  if (action !== 'start') return state;
  if (state.phase === 'done') return { ...initial(), entry: state.entry };
  if (state.phase === 'paused') return { ...state, phase: 'running', since: now };
  const value = duration(state.entry);
  return { ...state, phase: 'running', up: value === 0, value, since: now };
}

function restore(saved) {
  if (!saved || !['idle', 'running', 'paused', 'done'].includes(saved.phase)
      || typeof saved.entry !== 'string' || !/^\d{0,4}$/.test(saved.entry)
      || typeof saved.up !== 'boolean' || !Number.isSafeInteger(saved.since)
      || !Number.isInteger(saved.value) || saved.value < 0 || saved.value > MAX_MS) {
    return initial();
  }
  return saved;
}

if (typeof module !== 'undefined') module.exports = { initial, update, display, restore };
