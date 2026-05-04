const slowSquare = (n: number): number => {
  // simulate expensive operation
  for (let i = 0; i < 1e9; i++) {}
  return n * n;
};

const memoizedSquare = memoize(slowSquare);

console.log(memoizedSquare(5)); // slow
console.log(memoizedSquare(5)); // fast (cached)