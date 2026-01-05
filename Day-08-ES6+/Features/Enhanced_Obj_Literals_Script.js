let name = "shreshta";
let key = "course";

let student = {
  name,
  [key]: "B.Voc",
  greet() {
    console.log("Hello " + this.name);
  }
};

console.log(student);
student.greet();
