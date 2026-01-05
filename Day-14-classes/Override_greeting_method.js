// Parent class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hello, my name is ${this.name}`;
  }
}

// Child class
class Student extends Person {
  constructor(name, age, studentId) {
    super(name, age);
    this.studentId = studentId;
  }
}

// Override greeting method
Student.prototype.greet = function () {
  return `Hello, I am ${this.name}. My Student ID is ${this.studentId}.`;
};

// Create object
const student1 = new Student("Hemavathi", 20, "ST101");

// Call overridden method
console.log(student1.greet());
