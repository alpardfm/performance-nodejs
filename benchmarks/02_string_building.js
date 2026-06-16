import { bench, suite } from './utils.js';

suite('02. String Building: Concat vs Array.join vs Template');

const items = Array.from({ length: 1000 }, (_, i) => `item-${i}`);

// --- Bad: string concatenation in loop (O(n²)) ---
function buildConcat() {
  let result = '';
  for (const item of items) {
    result += item + ',';
  }
  return result;
}

// --- Good: Array.join (single allocation) ---
function buildArrayJoin() {
  return items.join(',');
}

// --- Bad: template literal in loop ---
function buildTemplate() {
  let result = '';
  for (const item of items) {
    result = `${result}${item},`;
  }
  return result;
}

// --- Good: Array push + join ---
function buildPushJoin() {
  const parts = [];
  for (const item of items) {
    parts.push(item);
  }
  return parts.join(',');
}

bench('❌ String concat in loop', buildConcat, 10_000);
bench('✅ Array.join()', buildArrayJoin, 10_000);
bench('❌ Template literal in loop', buildTemplate, 10_000);
bench('✅ Array push + join', buildPushJoin, 10_000);
