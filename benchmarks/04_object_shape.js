import { bench, suite } from './utils.js';

suite('04. V8 Hidden Classes: Monomorphic vs Polymorphic');

// --- Good: consistent object shape (V8 inline caching works) ---
function createConsistentObjects() {
  const objects = [];
  for (let i = 0; i < 1000; i++) {
    objects.push({ x: i, y: i * 2, z: i * 3 }); // Same shape always
  }
  return objects;
}

// --- Bad: inconsistent shapes (V8 falls back to dictionary mode) ---
function createInconsistentObjects() {
  const objects = [];
  for (let i = 0; i < 1000; i++) {
    const obj = {};
    obj.x = i;
    if (i % 2 === 0) obj.y = i * 2;
    if (i % 3 === 0) obj.z = i * 3;
    if (i % 5 === 0) obj.w = i * 4;
    objects.push(obj);
  }
  return objects;
}

// --- Good: class-based (guaranteed shape) ---
class Point {
  constructor(x, y, z) {
    this.x = x;
    this.y = y;
    this.z = z;
  }
}

function createClassObjects() {
  const objects = [];
  for (let i = 0; i < 1000; i++) {
    objects.push(new Point(i, i * 2, i * 3));
  }
  return objects;
}

// Access benchmark — monomorphic vs polymorphic
function sumMonomorphic(objects) {
  let sum = 0;
  for (const obj of objects) {
    sum += obj.x + obj.y + obj.z;
  }
  return sum;
}

const consistent = createConsistentObjects();
const inconsistent = createInconsistentObjects();
const classObjs = createClassObjects();

bench('✅ Create consistent shapes', createConsistentObjects, 10_000);
bench('❌ Create inconsistent shapes', createInconsistentObjects, 10_000);
bench('✅ Create class instances', createClassObjects, 10_000);
bench('✅ Access monomorphic (consistent)', () => sumMonomorphic(consistent), 50_000);
bench('❌ Access polymorphic (inconsistent)', () => sumMonomorphic(inconsistent), 50_000);
bench('✅ Access class objects', () => sumMonomorphic(classObjs), 50_000);
