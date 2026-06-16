import { bench, suite } from './utils.js';

suite('07. Map vs Object: Lookup performance');

const N = 10_000;

// Build test data
const objData = {};
const mapData = new Map();
for (let i = 0; i < N; i++) {
  objData[`key-${i}`] = i;
  mapData.set(`key-${i}`, i);
}

// --- Object lookup ---
function lookupObject() {
  let sum = 0;
  for (let i = 0; i < N; i++) {
    sum += objData[`key-${i}`];
  }
  return sum;
}

// --- Map lookup (optimized for frequent add/delete) ---
function lookupMap() {
  let sum = 0;
  for (let i = 0; i < N; i++) {
    sum += mapData.get(`key-${i}`);
  }
  return sum;
}

// --- Bad: Object.keys iteration (creates array) ---
function iterateObjectKeys() {
  let sum = 0;
  for (const key of Object.keys(objData)) {
    sum += objData[key];
  }
  return sum;
}

// --- Good: Map iteration (native iterator, no array creation) ---
function iterateMap() {
  let sum = 0;
  for (const [, value] of mapData) {
    sum += value;
  }
  return sum;
}

// --- Bad: check existence in object (may traverse prototype) ---
function hasKeyObject() {
  let count = 0;
  for (let i = 0; i < N; i++) {
    if (`key-${i}` in objData) count++;
  }
  return count;
}

// --- Good: Map.has (O(1) guaranteed) ---
function hasKeyMap() {
  let count = 0;
  for (let i = 0; i < N; i++) {
    if (mapData.has(`key-${i}`)) count++;
  }
  return count;
}

bench('  Object lookup (10k)', lookupObject, 5_000);
bench('  Map lookup (10k)', lookupMap, 5_000);
bench('❌ Object.keys iteration', iterateObjectKeys, 5_000);
bench('✅ Map iteration (native)', iterateMap, 5_000);
bench('❌ "key" in object', hasKeyObject, 5_000);
bench('✅ Map.has()', hasKeyMap, 5_000);
