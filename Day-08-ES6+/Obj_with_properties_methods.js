let name = "Hema";

let student = {
  name,
  greet() {
    console.log("Hello " + this.name);
  }
};

console.log(student);
student.greet();
