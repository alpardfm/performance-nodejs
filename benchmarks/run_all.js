/**
 * Run all benchmarks sequentially.
 */

const benchmarks = [
  '01_allocation.js',
  '02_string_building.js',
  '03_array_preallocate.js',
  '04_object_shape.js',
  '05_concurrency.js',
  '06_io_batching.js',
  '07_map_vs_object.js',
  '08_json_processing.js',
  '09_loop_optimization.js',
  '10_algorithm.js',
];

for (const file of benchmarks) {
  await import(`./${file}`);
}

console.log('\n✅ All benchmarks completed.\n');
