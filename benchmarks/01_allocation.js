import { bench, suite } from './utils.js';

suite('01. Object Allocation: new Object vs Object Pool');

// --- Bad: create new object every time (GC pressure) ---
function processNaive() {
  const obj = { x: 0, y: 0, z: 0, data: new Array(100) };
  obj.x = Math.random();
  return obj;
}

// --- Good: object pool — reuse pre-allocated objects ---
class ObjectPool {
  constructor(factory, size = 1000) {
    this.pool = Array.from({ length: size }, factory);
    this.index = 0;
  }

  acquire() {
    if (this.index >= this.pool.length) this.index = 0;
    return this.pool[this.index++];
  }
}

const pool = new ObjectPool(() => ({ x: 0, y: 0, z: 0, data: new Array(100) }));

function processPooled() {
  const obj = pool.acquire();
  obj.x = Math.random();
  return obj;
}

// --- Good: reuse Buffer (for binary data) ---
const sharedBuffer = Buffer.alloc(1024);

function processBufferReuse() {
  sharedBuffer.writeDoubleLE(Math.random(), 0);
  return sharedBuffer;
}

function processBufferNew() {
  const buf = Buffer.alloc(1024);
  buf.writeDoubleLE(Math.random(), 0);
  return buf;
}

bench('❌ new Object every call', processNaive, 500_000);
bench('✅ Object Pool (reuse)', processPooled, 500_000);
bench('❌ Buffer.alloc every call', processBufferNew, 200_000);
bench('✅ Buffer reuse (shared)', processBufferReuse, 200_000);
