type User = {
  name: string;
};

function greet(this: User, greeting: string, punctuation: string) {
  console.log(`${greeting}, ${this.name}${punctuation}`);
}

const user: User = { name: "Shoumya" };

// Using call
greet.call(user, "Hello", "!");