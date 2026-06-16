import { bench, suite } from './utils.js';

suite('05. Concurrency: Sequential vs Promise.all vs Batched');

// Simulate async I/O (1ms per call)
function simulateIO(id) {
  return new Promise(resolve => setTimeout(() => resolve(id * 2), 1));
}

const ids = Array.from({ length: 50 }, (_, i) => i);

// --- Bad: sequential await (total time = N * latency) ---
async function fetchSequential() {
  const results = [];
  for (const id of ids) {
    results.push(await simulateIO(id));
  }
  return results;
}

// --- Good: Promise.all (parallel, total time = 1 * latency) ---
async function fetchParallel() {
  return Promise.all(ids.map(id => simulateIO(id)));
}

// --- Good: batched parallel (bounded concurrency) ---
async function fetchBatched(batchSize = 10) {
  const results = [];
  for (let i = 0; i < ids.length; i += batchSize) {
    const batch = ids.slice(i, i + batchSize);
    const batchResults = await Promise.all(batch.map(id => simulateIO(id)));
    results.push(...batchResults);
  }
  return results;
}

// Run async benchmarks manually
console.log('  (async benchmarks — measuring wall-clock time)\n');

async function runAsyncBench(name, fn, iterations = 10) {
  const start = performance.now();
  for (let i = 0; i < iterations; i++) {
    await fn();
  }
  const elapsed = performance.now() - start;
  const avg = elapsed / iterations;
  console.log(`  ${name.padEnd(40)} ${avg.toFixed(2).padStart(10)} ms/iter | ${iterations} iters`);
}

await runAsyncBench('❌ Sequential await (50 items)', fetchSequential);
await runAsyncBench('✅ Promise.all (50 items)', fetchParallel);
await runAsyncBench('✅ Batched parallel (batch=10)', fetchBatched);
