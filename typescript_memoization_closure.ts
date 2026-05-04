function memoize(fn: (n: number) => number) {
  const cache: Record<number, number> = {};

  return function (n: number): number {
    if (cache[n] !== undefined) {
      return cache[n];
    }
    const result = fn(n);
    cache[n] = result;
    return result;
  };
}

const square = memoize((n) => n * n);

console.log(square(5)); // 25
console.log(square(5)); // cached: 25