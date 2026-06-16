import { bench, suite } from './utils.js';

suite('09. Loop Optimization: for vs forEach vs reduce');

const data = Array.from({ length: 10_000 }, (_, i) => i);

// --- for loop (fastest — no function call overhead) ---
function sumForLoop() {
  let sum = 0;
  for (let i = 0; i < data.length; i++) {
    sum += data[i];
  }
  return sum;
}

// --- for...of (iterator overhead) ---
function sumForOf() {
  let sum = 0;
  for (const item of data) {
    sum += item;
  }
  return sum;
}

// --- forEach (function call per element) ---
function sumForEach() {
  let sum = 0;
  data.forEach(item => { sum += item; });
  return sum;
}

// --- reduce (function call + accumulator overhead) ---
function sumReduce() {
  return data.reduce((acc, item) => acc + item, 0);
}

// --- Bad: filter + map (2 iterations, 2 new arrays) ---
function filterMap() {
  return data.filter(x => x % 2 === 0).map(x => x * 2);
}

// --- Good: single pass with for loop ---
function filterMapSinglePass() {
  const result = [];
  for (let i = 0; i < data.length; i++) {
    if (data[i] % 2 === 0) {
      result.push(data[i] * 2);
    }
  }
  return result;
}

// --- Good: reduce as single pass ---
function filterMapReduce() {
  return data.reduce((acc, x) => {
    if (x % 2 === 0) acc.push(x * 2);
    return acc;
  }, []);
}

bench('✅ for loop (sum)', sumForLoop, 50_000);
bench('  for...of (sum)', sumForOf, 50_000);
bench('  forEach (sum)', sumForEach, 50_000);
bench('  reduce (sum)', sumReduce, 50_000);
bench('❌ filter + map (2 passes)', filterMap, 20_000);
bench('✅ Single pass for loop', filterMapSinglePass, 20_000);
bench('  Single pass reduce', filterMapReduce, 20_000);
