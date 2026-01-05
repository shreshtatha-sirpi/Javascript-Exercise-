let score = 85;
let grade;

switch (true) {
  case (score >= 90): grade = "A"; break;
  case (score >= 75): grade = "B"; break;
  case (score >= 60): grade = "C"; break;
  default: grade = "F";
}

console.log(grade);
