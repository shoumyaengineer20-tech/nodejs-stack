// Base type
type User = {
  id: number;
  name: string;
  email: string;
  age: number;
  isActive: boolean;
};

// ---------------------------------------------
// 1. Readonly Utility
// ---------------------------------------------
function showcaseReadonly(user: Readonly<User>) {
  console.log("Readonly User:", user);

  // ❌ This will cause a compile-time error
  // user.name = "New Name";

  // Allowed: only read operations
  return user.name;
}

// ---------------------------------------------
// 2. Partial Utility
// ---------------------------------------------
function updateUser(user: User, updates: Partial<User>): User {
  // Partial allows updating only some fields
  const updatedUser = { ...user, ...updates };

  console.log("Updated User:", updatedUser);
  return updatedUser;
}

// ---------------------------------------------
// 3. Pick Utility
// ---------------------------------------------
function getUserPreview(user: User): Pick<User, "id" | "name"> {
  // Only selecting specific fields
  const preview = {
    id: user.id,
    name: user.name,
  };

  console.log("User Preview:", preview);
  return preview;
}

// ---------------------------------------------
// Demo Runner Function
// ---------------------------------------------
function runUtilityDemo() {
  const user: User = {
    id: 1,
    name: "Shoumya",
    email: "shoumya@example.com",
    age: 30,
    isActive: true,
  };

  // Readonly demo
  showcaseReadonly(user);

  // Partial demo
  updateUser(user, { age: 31 }); // Only updating age

  // Pick demo
  getUserPreview(user);
}

// Execute
runUtilityDemo();