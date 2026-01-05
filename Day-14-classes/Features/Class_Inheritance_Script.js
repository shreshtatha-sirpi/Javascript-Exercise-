class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hello, my name is ${this.name}`;
  }
}

class Student extends Person {
  constructor(name, age, studentId) {
    super(name, age);
    this.studentId = studentId;
  }

  // overridden method
  greet() {
    return `Hello, I am ${this.name}. My Student ID is ${this.studentId}`;
  }
}

const student1 = new Student("Hemavathi", 20, "ST101");
console.log(student1.greet());
