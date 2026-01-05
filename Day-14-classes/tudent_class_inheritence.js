class Student extends Person {
  constructor(name, age, studentId) {
    super(name, age);
    this.studentId = studentId;
  }

  getStudentId() {
    return this.studentId;
  }
}

const student1 = new Student("Anu", 19, "ST101");
console.log("Student ID:", student1.getStudentId());
