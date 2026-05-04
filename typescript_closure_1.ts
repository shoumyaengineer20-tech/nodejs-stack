function outer() {
  let message = "Hello from closure";

  function inner() {
    console.log(message); // remembers 'message'
  }

  return inner;
}

const fn = outer();
fn(); // Output: Hello from closure