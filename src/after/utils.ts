/**
 * STRONG TYPING EXAMPLES - Utility Functions
 * Generic utilities with complete type safety
 */

// ✅ Generic deep clone with proper typing
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj)) as T;
}

// ✅ GroupBy with generic type parameters
export function groupBy<T, K extends keyof T>(
  array: ReadonlyArray<T>,
  key: K
): ReadonlyMap<T[K], ReadonlyArray<T>> {
  const groups = new Map<T[K], T[]>();

  for (const item of array) {
    const groupKey = item[key];
    const existing = groups.get(groupKey) ?? [];
    groups.set(groupKey, [...existing, item]);
  }

  return groups;
}

// ✅ Type guard function with proper return type
export function isDefined<T>(value: T | null | undefined): value is T {
  return value !== null && value !== undefined;
}

// ✅ Assert function that narrows types
export function assertExists<T>(
  value: T | null | undefined,
  message?: string
): asserts value is T {
  if (value === null || value === undefined) {
    throw new Error(message ?? 'Value does not exist');
  }
}

// ✅ Type guard for non-null values
export function isNotNull<T>(value: T | null): value is T {
  return value !== null;
}

// ✅ Generic debounce with proper function typing
export function debounce<T extends ReadonlyArray<unknown>>(
  func: (...args: T) => void,
  wait: number
): (...args: T) => void {
  let timeout: ReturnType<typeof setTimeout> | undefined;

  return function (...args: T): void {
    if (timeout !== undefined) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => func(...args), wait);
  };
}

// ✅ Async debounce for promises
export function debounceAsync<T extends ReadonlyArray<unknown>, R>(
  func: (...args: T) => Promise<R>,
  wait: number
): (...args: T) => Promise<R> {
  let timeout: ReturnType<typeof setTimeout> | undefined;
  let latestPromise: Promise<R> | undefined;

  return function (...args: T): Promise<R> {
    if (timeout !== undefined) {
      clearTimeout(timeout);
    }

    latestPromise = new Promise<R>((resolve, reject) => {
      timeout = setTimeout(() => {
        func(...args)
          .then(resolve)
          .catch(reject);
      }, wait);
    });

    return latestPromise;
  };
}

// ✅ Retry with proper generic typing and error handling
export async function retry<T>(
  fn: () => Promise<T>,
  maxAttempts: number = 3,
  delayMs: number = 1000
): Promise<T> {
  let lastError: Error | undefined;

  for (let i = 0; i < maxAttempts; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      if (i < maxAttempts - 1) {
        await sleep(delayMs * Math.pow(2, i));
      }
    }
  }

  throw lastError ?? new Error('Retry failed with unknown error');
}

// ✅ Sleep with explicit Promise<void> return
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ✅ Pick with proper type preservation
export function pick<T extends object, K extends keyof T>(
  obj: T,
  keys: ReadonlyArray<K>
): Pick<T, K> {
  const result = {} as Pick<T, K>;

  for (const key of keys) {
    if (key in obj) {
      result[key] = obj[key];
    }
  }

  return result;
}

// ✅ Omit with type safety
export function omit<T extends object, K extends keyof T>(
  obj: T,
  keys: ReadonlyArray<K>
): Omit<T, K> {
  const result = { ...obj };

  for (const key of keys) {
    delete result[key];
  }

  return result;
}

// ✅ Merge with proper type inference
export function merge<T extends object, U extends object>(
  target: T,
  source: U
): T & U {
  return { ...target, ...source };
}

// ✅ Deep merge with recursive typing
export function deepMerge<T extends object, U extends object>(
  target: T,
  source: U
): T & U {
  const result = { ...target } as T & U;

  for (const key in source) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      const sourceValue = source[key];
      const targetValue = (target as Record<string, unknown>)[key];

      if (
        typeof sourceValue === 'object' &&
        sourceValue !== null &&
        typeof targetValue === 'object' &&
        targetValue !== null &&
        !Array.isArray(sourceValue)
      ) {
        (result as Record<string, unknown>)[key] = deepMerge(
          targetValue as object,
          sourceValue as object
        );
      } else {
        (result as Record<string, unknown>)[key] = sourceValue;
      }
    }
  }

  return result;
}

// ✅ Unique with generic array type
export function unique<T>(array: ReadonlyArray<T>): ReadonlyArray<T> {
  return Array.from(new Set(array));
}

// ✅ Flatten with proper depth typing
export function flatten<T>(array: ReadonlyArray<T | ReadonlyArray<T>>): ReadonlyArray<T> {
  return array.flat() as ReadonlyArray<T>;
}

// ✅ Chunk with proper return type
export function chunk<T>(
  array: ReadonlyArray<T>,
  size: number
): ReadonlyArray<ReadonlyArray<T>> {
  if (size <= 0) {
    throw new Error('Chunk size must be positive');
  }

  const chunks: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size) as T[]);
  }
  return chunks;
}

// ✅ SortBy with generic key constraint
export function sortBy<T>(
  array: ReadonlyArray<T>,
  key: keyof T,
  order: 'asc' | 'desc' = 'asc'
): ReadonlyArray<T> {
  return [...array].sort((a, b) => {
    const aVal = a[key];
    const bVal = b[key];

    if (aVal === bVal) return 0;

    const comparison = aVal > bVal ? 1 : -1;
    return order === 'asc' ? comparison : -comparison;
  });
}

// ✅ Type guard for email validation
export function isEmail(value: unknown): value is string {
  return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// ✅ Type guard for URL validation
export function isURL(value: unknown): value is string {
  if (typeof value !== 'string') return false;

  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

// ✅ Deep equality check with proper typing
export function isEqual<T>(a: T, b: T): boolean {
  if (a === b) return true;
  if (typeof a !== 'object' || typeof b !== 'object') return false;
  if (a === null || b === null) return false;

  const keysA = Object.keys(a) as Array<keyof T>;
  const keysB = Object.keys(b) as Array<keyof T>;

  if (keysA.length !== keysB.length) return false;

  for (const key of keysA) {
    if (!keysB.includes(key)) return false;
    if (!isEqual(a[key], b[key])) return false;
  }

  return true;
}

// ✅ Cache with proper generic typing
export class SimpleCache<K, V> {
  private readonly data: Map<K, { value: V; expires: number }>;
  private readonly ttl: number;

  constructor(ttlMs: number = 60000) {
    this.data = new Map();
    this.ttl = ttlMs;
  }

  set(key: K, value: V): void {
    this.data.set(key, {
      value,
      expires: Date.now() + this.ttl,
    });
  }

  get(key: K): V | null {
    const entry = this.data.get(key);

    if (entry === undefined) {
      return null;
    }

    if (Date.now() > entry.expires) {
      this.data.delete(key);
      return null;
    }

    return entry.value;
  }

  has(key: K): boolean {
    return this.get(key) !== null;
  }

  delete(key: K): boolean {
    return this.data.delete(key);
  }

  clear(): void {
    this.data.clear();
  }

  get size(): number {
    // Clean expired entries
    for (const [key, entry] of this.data.entries()) {
      if (Date.now() > entry.expires) {
        this.data.delete(key);
      }
    }
    return this.data.size;
  }
}

// ✅ Pipeline function with proper type inference
export function pipe<A>(value: A): A;
export function pipe<A, B>(value: A, fn1: (a: A) => B): B;
export function pipe<A, B, C>(
  value: A,
  fn1: (a: A) => B,
  fn2: (b: B) => C
): C;
export function pipe<A, B, C, D>(
  value: A,
  fn1: (a: A) => B,
  fn2: (b: B) => C,
  fn3: (c: C) => D
): D;
export function pipe<A, B, C, D, E>(
  value: A,
  fn1: (a: A) => B,
  fn2: (b: B) => C,
  fn3: (c: C) => D,
  fn4: (d: D) => E
): E;
export function pipe(value: unknown, ...fns: Array<(arg: unknown) => unknown>): unknown {
  return fns.reduce((acc, fn) => fn(acc), value);
}

// ✅ Compose with proper overloads
export function compose<A>(fn1: (a: A) => A): (a: A) => A;
export function compose<A, B>(
  fn2: (b: B) => A,
  fn1: (a: A) => B
): (a: A) => A;
export function compose<A, B, C>(
  fn3: (c: C) => A,
  fn2: (b: B) => C,
  fn1: (a: A) => B
): (a: A) => A;
export function compose(
  ...fns: Array<(arg: unknown) => unknown>
): (arg: unknown) => unknown {
  return (initialValue: unknown) =>
    fns.reduceRight((acc, fn) => fn(acc), initialValue);
}

// ✅ Memoize with generic function typing
export function memoize<T extends ReadonlyArray<unknown>, R>(
  fn: (...args: T) => R
): (...args: T) => R {
  const cache = new Map<string, R>();

  return (...args: T): R => {
    const key = JSON.stringify(args);
    const cached = cache.get(key);

    if (cached !== undefined) {
      return cached;
    }

    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}

// ✅ Throttle with proper typing
export function throttle<T extends ReadonlyArray<unknown>>(
  func: (...args: T) => void,
  limit: number
): (...args: T) => void {
  let inThrottle: boolean = false;

  return function (...args: T): void {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

// ✅ Once function - execute only once
export function once<T extends ReadonlyArray<unknown>, R>(
  fn: (...args: T) => R
): (...args: T) => R {
  let called = false;
  let result: R;

  return (...args: T): R => {
    if (!called) {
      result = fn(...args);
      called = true;
    }
    return result;
  };
}
