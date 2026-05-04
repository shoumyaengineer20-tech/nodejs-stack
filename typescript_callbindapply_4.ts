function multiply(this: { factor: number }, value: number): number {
  return value * this.factor;
}

const obj = { factor: 10 };

const result1 = multiply.call(obj, 5);     // 50
const result2 = multiply.apply(obj, [6]);  // 60
const boundMultiply = multiply.bind(obj);
const result3 = boundMultiply(7);          // 70

console.log(result1, result2, result3);