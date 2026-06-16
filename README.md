# ⚡ Performance Node.js

Practical performance optimization patterns in Node.js with benchmarks. Each pattern shows **Bad (naive)** vs **Good (optimized)** with measurable ops/s.

Zero dependencies. Pure Node.js 20+.

## Quick Start

```bash
# Run all benchmarks
make bench

# Run specific benchmark
make bench-02_string_building
make bench-10_algorithm
```

## Benchmarks

| # | Pattern | Principle |
|---|---------|-----------|
| 01 | Object Pool vs new | Minimize Allocations |
| 02 | String concat vs join | Implementation Optimization |
| 03 | Array pre-alloc vs push | Data Size Optimization |
| 04 | V8 Hidden Classes (monomorphic) | Hardware-Aligned Code |
| 05 | Sequential vs Promise.all | Parallelization |
| 06 | Individual vs bulk operations | External System Interaction |
| 07 | Map vs Object (lookup) | Implementation Optimization |
| 08 | JSON parse/stringify tricks | Data Size Optimization |
| 09 | Loop optimization (for vs forEach) | Minimize Overheads |
| 10 | O(n²) vs O(n) with Set | Algorithmic Optimization |

---

## Key Patterns

### 01. Object Pool (Minimize Allocations)
```javascript
// ❌ Creates GC pressure
const obj = { x: 0, y: 0, data: new Array(100) };

// ✅ Reuse objects from pool
const obj = pool.acquire();
```

### 02. String Building
```javascript
// ❌ O(n²) — copies entire string each iteration
result += item + ',';

// ✅ O(n) — single allocation
items.join(',');
```

### 03. Array Pre-allocation
```javascript
// ❌ Multiple re-allocations
const arr = []; arr.push(x);

// ✅ Single allocation
const arr = new Array(size); arr[i] = x;

// ✅ TypedArray for numbers (contiguous memory)
const arr = new Int32Array(size);
```

### 04. V8 Hidden Classes
```javascript
// ❌ Polymorphic — V8 can't optimize
const obj = {};
if (cond) obj.x = 1;  // Different shapes!

// ✅ Monomorphic — consistent shape
class Point { constructor(x, y) { this.x = x; this.y = y; } }
```

### 05. Concurrency
```javascript
// ❌ Sequential: 50 * 1ms = 50ms
for (const id of ids) await fetch(id);

// ✅ Parallel: max(1ms) = 1ms
await Promise.all(ids.map(id => fetch(id)));

// ✅ Batched (bounded concurrency)
for (const batch of chunks(ids, 10)) {
  await Promise.all(batch.map(fetch));
}
```

### 06. Bulk Operations
```javascript
// ❌ N insert calls (per-call overhead)
for (const item of items) db.insert(item);

// ✅ Single bulk insert
db.insertMany(items);
```

### 07. Map vs Object
```javascript
// Object: good for static shapes, JSON compat
// Map: better for frequent add/delete, non-string keys, iteration
const map = new Map();  // .has() is O(1), iteration native
```

### 08. JSON Optimization
```javascript
// ❌ Reviver/replacer = per-key function call
JSON.parse(str, reviver);

// ✅ For known shapes, manual template is faster
`{"id":"${e.id}","type":"${e.type}"}`;
```

### 09. Loop Patterns
```javascript
// ✅ Fastest: classic for loop (no function call overhead)
for (let i = 0; i < arr.length; i++)

// ❌ Slower: filter().map() creates 2 intermediate arrays
// ✅ Better: single pass for loop
```

### 10. Algorithm Choice
```javascript
// ❌ O(n²): arr.includes() in loop, nested loops
// ✅ O(n): Set for membership testing
const set = new Set(arr);
set.has(item);  // O(1)
```

---

## Performance Principles (Reference)

| # | Principle | Benchmark |
|---|-----------|-----------|
| 1 | Algorithmic Optimization | `10_algorithm` |
| 2 | Implementation Optimization | `02_string`, `07_map`, `09_loop` |
| 3 | Hardware-Aligned Code | `04_object_shape` (V8 inline caches) |
| 4 | Data-to-CPU Proximity | `03_array` (TypedArray = contiguous) |
| 5 | Data Size Optimization | `03_array`, `08_json` |
| 6 | Minimize Action Overheads | `01_allocation`, `09_loop` |
| 7 | Idle Time Utilization | `05_concurrency` |
| 8 | Parallelization | `05_concurrency` |
| 9 | External System Interaction | `06_io_batching` |
| 10 | Measure, Don't Assume | All benchmarks with ops/s |

---

## V8-Specific Tips

- **Monomorphic code**: Same object shapes → inline caching works
- **Avoid `delete`**: Turns object into dictionary mode
- **TypedArrays**: Contiguous memory, no boxing for numbers
- **Avoid `arguments`**: Use rest params `...args`
- **`--expose-gc`**: Call `global.gc()` before benchmarks for clean state

---

## Inspired By

- [Jenkov's Core Performance Optimization Principles](https://www.jenkov.com/tutorials/dev-essentials/software-performance-optimization-principles.html)
- [V8 Blog — Optimization Tips](https://v8.dev/blog)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

## License

MIT
