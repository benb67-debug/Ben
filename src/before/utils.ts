/**
 * WEAK TYPING EXAMPLES - Utility Functions
 * Common utilities with poor type safety
 */

// ❌ Generic-like function without actual generics
export function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

// ❌ Array helper with 'any' types
export function groupBy(array: any[], key: string) {
  return array.reduce((result, item) => {
    const group = item[key];
    if (!result[group]) {
      result[group] = [];
    }
    result[group].push(item);
    return result;
  }, {});
}

// ❌ No type guard, just a boolean check
export function isDefined(value) {
  return value !== null && value !== undefined;
}

// ❌ Type assertion function without proper typing
export function assertExists(value, message?) {
  if (!value) {
    throw new Error(message || 'Value does not exist');
  }
  return value; // Type not narrowed
}

// ❌ Debounce without proper function typing
export function debounce(func, wait: number) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// ❌ Retry logic with weak typing
export async function retry(fn, maxAttempts = 3) {
  let lastError;
  for (let i = 0; i < maxAttempts; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      await sleep(Math.pow(2, i) * 1000);
    }
  }
  throw lastError;
}

// ❌ Sleep with no return type
export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ❌ Object manipulation without proper types
export function pick(obj, keys: string[]) {
  const result = {};
  keys.forEach((key) => {
    if (key in obj) {
      result[key] = obj[key];
    }
  });
  return result;
}

// ❌ Omit function with weak typing
export function omit(obj, keys: string[]) {
  const result = { ...obj };
  keys.forEach((key) => {
    delete result[key];
  });
  return result;
}

// ❌ Merge without preserving types
export function merge(target, ...sources: any[]) {
  return Object.assign({}, target, ...sources);
}

// ❌ Array helpers with no generics
export function unique(array: any[]) {
  return [...new Set(array)];
}

export function flatten(array: any[]) {
  return array.flat();
}

export function chunk(array: any[], size: number) {
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

// ❌ Sorting without type safety
export function sortBy(array: any[], key: string, order = 'asc') {
  return array.sort((a, b) => {
    const aVal = a[key];
    const bVal = b[key];
    if (order === 'asc') {
      return aVal > bVal ? 1 : -1;
    }
    return aVal < bVal ? 1 : -1;
  });
}

// ❌ Validation without proper type guards
export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function isURL(value) {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

// ❌ Object comparison without types
export function isEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

// ❌ Cache implementation with 'any'
export class SimpleCache {
  private data;
  private ttl;

  constructor(ttlMs?) {
    this.data = new Map();
    this.ttl = ttlMs || 60000;
  }

  set(key, value) {
    this.data.set(key, {
      value,
      expires: Date.now() + this.ttl,
    });
  }

  get(key) {
    const entry = this.data.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expires) {
      this.data.delete(key);
      return null;
    }
    return entry.value;
  }

  clear() {
    this.data.clear();
  }
}

// ❌ Pipeline function without proper typing
export function pipe(...fns) {
  return (initialValue) => {
    return fns.reduce((value, fn) => fn(value), initialValue);
  };
}

// ❌ Compose without generics
export function compose(...fns) {
  return pipe(...fns.reverse());
}
