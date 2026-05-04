type User = {
  name: string;
};

function greet(this: User, greeting: string) {
  console.log(`${greeting}, ${this.name}`);
}

const user: User = { name: "Shoumya" };

// Using bind
const boundGreet = greet.bind(user, "Welcome");

// Call later
boundGreet();