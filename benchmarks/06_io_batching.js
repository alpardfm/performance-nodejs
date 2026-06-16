import { bench, suite } from './utils.js';

suite('06. I/O Batching: Individual vs Bulk operations');

// Simulate database-like operations (synchronous for benchmarking)
const store = new Map();

function dbInsertOne(key, value) {
  store.set(key, value);
}

function dbInsertBulk(entries) {
  for (const [key, value] of entries) {
    store.set(key, value);
  }
}

// --- Bad: individual inserts with overhead per call ---
function insertOneByOne() {
  store.clear();
  for (let i = 0; i < 1000; i++) {
    // Simulate per-call overhead (validation, logging, etc.)
    const key = `key-${i}`;
    const value = { id: i, data: `value-${i}`, timestamp: Date.now() };
    dbInsertOne(key, value);
  }
}

// --- Good: prepare all data, insert in bulk ---
function insertBulk() {
  store.clear();
  const entries = new Array(1000);
  for (let i = 0; i < 1000; i++) {
    entries[i] = [`key-${i}`, { id: i, data: `value-${i}`, timestamp: Date.now() }];
  }
  dbInsertBulk(entries);
}

// --- Bad: transform + insert one at a time ---
function transformAndInsertNaive(rawData) {
  const results = [];
  for (const item of rawData) {
    const transformed = { ...item, processed: true, score: item.value * 2 };
    results.push(transformed);
  }
  return results;
}

// --- Good: bulk transform with map ---
function transformBulk(rawData) {
  return rawData.map(item => ({ ...item, processed: true, score: item.value * 2 }));
}

const rawData = Array.from({ length: 10_000 }, (_, i) => ({ id: i, value: Math.random() }));

bench('❌ Insert one-by-one (1000)', insertOneByOne, 5_000);
bench('✅ Insert bulk (1000)', insertBulk, 5_000);
bench('❌ Transform + insert naive (10k)', () => transformAndInsertNaive(rawData), 5_000);
bench('✅ Transform bulk with map (10k)', () => transformBulk(rawData), 5_000);
