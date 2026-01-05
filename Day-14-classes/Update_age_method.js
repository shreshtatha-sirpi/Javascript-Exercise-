class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hello, my name is ${this.name}`;
  }
}

// Task 2: Add method to update age
Person.prototype.updateAge = function (newAge) {
  this.age = newAge;
  console.log("Updated Age:", this.age);
};

const person1 = new Person("Hemavathi", 20);
person1.updateAge(21);
