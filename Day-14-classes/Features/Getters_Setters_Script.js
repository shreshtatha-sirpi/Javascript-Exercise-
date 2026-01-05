class Person {
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  set fullName(name) {
    const parts = name.split(" ");
    this.firstName = parts[0];
    this.lastName = parts[1];
  }
}

const person1 = new Person("John", "Doe");
console.log("Full Name:", person1.fullName);

person1.fullName = "Jane Smith";
console.log("Updated Full Name:", person1.fullName);
