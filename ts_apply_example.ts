type User = {
  name: string;
};

function greet(this: User, greeting: string, punctuation: string) {
  console.log(`${greeting}, ${this.name}${punctuation}`);
}

const user: User = { name: "Shoumya" };

// Using apply
greet.apply(user, ["Hi", "!!"]);