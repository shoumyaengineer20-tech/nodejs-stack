const fibonacci = memoize((n: number): number => {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
});

// Usage
console.log(fibonacci(10)); // Calculated
console.log(fibonacci(10)); // Cached