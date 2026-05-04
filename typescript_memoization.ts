type AnyFunction<T = any> = (...args: any[]) => T;

function memoize<T>(fn: AnyFunction<T>): AnyFunction<T> {
  const cache = new Map<string, T>();

  return (...args: any[]): T => {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      console.log("Fetching from cache:", key);
      return cache.get(key)!;
    }

    console.log("Calculating result:", key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}