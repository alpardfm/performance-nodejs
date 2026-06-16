import { bench, suite } from './utils.js';

suite('03. Array Pre-allocation: push vs pre-sized');

const N = 10_000;

// --- Bad: dynamic push (multiple re-allocations) ---
function collectPush() {
  const result = [];
  for (let i = 0; i < N; i++) {
    result.push(i * 2);
  }
  return result;
}

// --- Good: pre-allocate with known size ---
function collectPrealloc() {
  const result = new Array(N);
  for (let i = 0; i < N; i++) {
    result[i] = i * 2;
  }
  return result;
}

// --- Good: typed array for numeric data (contiguous memory) ---
function collectTypedArray() {
  const result = new Int32Array(N);
  for (let i = 0; i < N; i++) {
    result[i] = i * 2;
  }
  return result;
}

// --- Bad: spread into new array (copy every iteration) ---
function collectSpread() {
  let result = [];
  for (let i = 0; i < 1000; i++) { // smaller N due to O(n²)
    result = [...result, i * 2];
  }
  return result;
}

bench('❌ Array push (dynamic)', collectPush, 10_000);
bench('✅ Pre-allocated Array', collectPrealloc, 10_000);
bench('✅ TypedArray (Int32Array)', collectTypedArray, 10_000);
bench('❌ Spread into new array (1k)', collectSpread, 1_000);
