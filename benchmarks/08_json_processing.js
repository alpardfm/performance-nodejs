import { bench, suite } from './utils.js';

suite('08. JSON Processing: Parse/Stringify optimization');

const sampleEvent = {
  id: 'evt-123',
  type: 'click',
  timestamp: 1700000000,
  userId: 'usr-456',
  payload: { action: 'button_checkout', value: 42.5 },
};
const jsonString = JSON.stringify(sampleEvent);

// --- Standard JSON.parse ---
function parseStandard() {
  return JSON.parse(jsonString);
}

// --- JSON.parse with reviver (slower due to per-key callback) ---
function parseWithReviver() {
  return JSON.parse(jsonString, (key, value) => {
    if (key === 'timestamp') return new Date(value * 1000);
    return value;
  });
}

// --- Standard JSON.stringify ---
function stringifyStandard() {
  return JSON.stringify(sampleEvent);
}

// --- JSON.stringify with replacer (overhead per key) ---
function stringifyWithReplacer() {
  return JSON.stringify(sampleEvent, (key, value) => {
    if (typeof value === 'number' && key !== 'timestamp') return Math.round(value);
    return value;
  });
}

// --- Good: manual string building (avoid JSON overhead for known shapes) ---
function stringifyManual() {
  const e = sampleEvent;
  return `{"id":"${e.id}","type":"${e.type}","timestamp":${e.timestamp},"userId":"${e.userId}"}`;
}

// --- Bad: repeated parse + stringify (unnecessary round-trip) ---
function parseAndReStringify() {
  const obj = JSON.parse(jsonString);
  return JSON.stringify(obj);
}

bench('  JSON.parse (standard)', parseStandard, 200_000);
bench('❌ JSON.parse with reviver', parseWithReviver, 200_000);
bench('  JSON.stringify (standard)', stringifyStandard, 200_000);
bench('❌ JSON.stringify with replacer', stringifyWithReplacer, 200_000);
bench('✅ Manual string build (known shape)', stringifyManual, 200_000);
bench('❌ Parse + re-stringify (round-trip)', parseAndReStringify, 200_000);
