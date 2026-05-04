function createBankAccount(initialBalance: number) {
  let balance = initialBalance;

  return {
    deposit(amount: number) {
      balance += amount;
    },
    withdraw(amount: number) {
      balance -= amount;
    },
    getBalance() {
      return balance;
    }
  };
}

const account = createBankAccount(1000);

account.deposit(500);
account.withdraw(200);

console.log(account.getBalance()); // 1300