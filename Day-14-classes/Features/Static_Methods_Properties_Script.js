class Student {
  static count = 0;

  constructor(name) {
    this.name = name;
    Student.count++;
  }

  static getCount() {
    return Student.count;
  }
}

const s1 = new Student("A");
const s2 = new Student("B");

console.log("Total Students:", Student.getCount());
