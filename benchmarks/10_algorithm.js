import { bench, suite } from './utils.js';

suite('10. Algorithm: O(n²) vs O(n) vs O(n log n)');

const testData = Array.from({ length: 10_000 }, (_, i) => i);
const testA = Array.from({ length: 5_000 }, (_, i) => i);
const testB = Array.from({ length: 5_000 }, (_, i) => i + 2500);

// --- Bad: O(n²) — nested loop for duplicates ---
function hasDuplicateNaive(items) {
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      if (items[i] === items[j]) return true;
    }
  }
  return false;
}

// --- Good: O(n) — Set lookup ---
function hasDuplicateSet(items) {
  const seen = new Set();
  for (const item of items) {
    if (seen.has(item)) return true;
    seen.add(item);
  }
  return false;
}

// --- Bad: O(n*m) — nested loop for intersection ---
function intersectionNaive(a, b) {
  const result = [];
  for (const x of a) {
    for (const y of b) {
      if (x === y) { result.push(x); break; }
    }
  }
  return result;
}

// --- Good: O(n+m) — Set-based intersection ---
function intersectionSet(a, b) {
  const setA = new Set(a);
  return b.filter(x => setA.has(x));
}

// --- Bad: Array.includes in loop O(n²) ---
function uniqueWithIncludes(items) {
  const result = [];
  for (const item of items) {
    if (!result.includes(item)) result.push(item);
  }
  return result;
}

// --- Good: Set O(n) ---
function uniqueWithSet(items) {
  return [...new Set(items)];
}

bench('❌ Duplicate check O(n²) [10k]', () => hasDuplicateNaive(testData), 5);
bench('✅ Duplicate check O(n) Set [10k]', () => hasDuplicateSet(testData), 5_000);
bench('❌ Intersection O(n*m) [5k×5k]', () => intersectionNaive(testA, testB), 5);
bench('✅ Intersection O(n+m) Set [5k×5k]', () => intersectionSet(testA, testB), 5_000);
bench('❌ Unique with includes O(n²)', () => uniqueWithIncludes(testData), 5);
bench('✅ Unique with Set O(n)', () => uniqueWithSet(testData), 5_000);
