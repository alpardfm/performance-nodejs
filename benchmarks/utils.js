/**
 * Minimal benchmark utility. Measures execution time and memory.
 */

export function bench(name, fn, iterations = 100_000) {
  // Warmup
  for (let i = 0; i < Math.min(1000, iterations / 10); i++) {
    fn();
  }

  // Force GC if available
  if (global.gc) global.gc();

  const memBefore = process.memoryUsage().heapUsed;
  const start = performance.now();

  for (let i = 0; i < iterations; i++) {
    fn();
  }

  const elapsed = performance.now() - start;
  const memAfter = process.memoryUsage().heapUsed;
  const opsPerSec = Math.round(iterations / (elapsed / 1000));
  const memDelta = Math.round((memAfter - memBefore) / 1024);

  console.log(
    `  ${name.padEnd(40)} ${elapsed.toFixed(2).padStart(10)} ms | ${opsPerSec.toLocaleString().padStart(12)} ops/s | ${memDelta > 0 ? '+' : ''}${memDelta} KB`
  );

  return { name, elapsed, opsPerSec, memDelta };
}

export function suite(title) {
  console.log(`\n${'='.repeat(80)}`);
  console.log(`  ${title}`);
  console.log(`${'='.repeat(80)}`);
}
