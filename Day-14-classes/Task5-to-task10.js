// ===============================
// Activity 3: Static Methods & Properties
// ===============================

// Person class
class Person {
  constructor(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }

  // Task 7: Getter for full name
  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  // Task 8: Setter to update name
  set fullName(name) {
    const parts = name.split(" ");
    this.firstName = parts[0];
    this.lastName = parts[1];
  }

  // Task 5: Static method
  static genericGreeting() {
    return "Hello! Welcome to the system.";
  }
}

// Call static method (NO object needed)
console.log(Person.genericGreeting());


// ===============================
// Student class with static property
// ===============================
class Student extends Person {
  static studentCount = 0; // Task 6

  constructor(firstName, lastName, age, studentId) {
    super(firstName, lastName, age);
    this.studentId = studentId;
    Student.studentCount++; // increment count
  }
}

// Create students
const s1 = new Student("Hemavathi", "Bajire", 20, "ST101");
const s2 = new Student("Anju", "Rani", 21, "ST102");

// Log total students
console.log("Total Students:", Student.studentCount);


// ===============================
// Activity 4: Getters and Setters
// ===============================

const person1 = new Person("John", "Doe", 25);

// Getter
console.log("Full Name:", person1.fullName);

// Setter
person1.fullName = "Jane Smith";
console.log("Updated Full Name:", person1.fullName);


// ===============================
// Activity 5: Private Fields (Optional)
// ===============================

// Task 9 & 10
class Account {
  #balance = 0; // private field

  deposit(amount) {
    this.#balance += amount;
    console.log("After Deposit:", this.#balance);
  }

  withdraw(amount) {
    if (amount <= this.#balance) {
      this.#balance -= amount;
      console.log("After Withdrawal:", this.#balance);
    } else {
      console.log("Insufficient balance");
    }
  }
}

// Create account and test
const acc1 = new Account();
acc1.deposit(1000);
acc1.withdraw(300);
acc1.withdraw(800);
