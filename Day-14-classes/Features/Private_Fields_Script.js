class Account {
  #balance = 0;

  deposit(amount) {
    this.#balance += amount;
    console.log("Balance after deposit:", this.#balance);
  }

  withdraw(amount) {
    if (amount <= this.#balance) {
      this.#balance -= amount;
      console.log("Balance after withdrawal:", this.#balance);
    } else {
      console.log("Insufficient balance");
    }
  }
}

const acc = new Account();
acc.deposit(1000);
acc.withdraw(400);
acc.withdraw(700);
