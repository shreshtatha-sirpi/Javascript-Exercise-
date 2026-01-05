// ================================
// Day 1: Variables and Data Types
// ================================

// ---------- Activity 1: Variable Declaration ----------

// Task 1: Declare a variable using var, assign a number, and log it
var numberValue = 10;
console.log("Var number value:", numberValue);

// Task 2: Declare a variable using let, assign a string, and log it
let message = "Hello JavaScript";
console.log("Let string value:", message);

// ---------- Activity 2: Constant Declaration ----------

// Task 3: Declare a variable using const, assign a boolean, and log it
const isStudent = true;
console.log("Const boolean value:", isStudent);

// ---------- Activity 3: Data Types ----------

// Task 4: Create variables of different data types
let age = 20;                           // number
let name = "Anee";                     // string
let isOnline = false;                  // boolean
let student = { name: "Anee", age: 20 }; // object
let marks = [85, 90, 95];              // array

// Log value and type using typeof
console.log(age, typeof age);
console.log(name, typeof name);
console.log(isOnline, typeof isOnline);
console.log(student, typeof student);
console.log(marks, typeof marks);

// ---------- Activity 4: Reassigning Variables ----------

// Task 5: Reassign value using let
let score = 50;
console.log("Initial score:", score);

score = 80;
console.log("Reassigned score:", score);

// ---------- Activity 5: Understanding const ----------

// Task 6: Try reassigning const (will cause error if uncommented)
const pi = 3.14;
console.log("PI value:", pi);

// pi = 3.14159; // ❌ Error: Assignment to constant variable

// ---------- Feature Request 1: Variable Types Console Log ----------

let numVal = 25;
let strVal = "JavaScript";
let boolVal = true;
let objVal = { course: "JS" };
let arrVal = [1, 2, 3];

console.log("Value:", numVal, "Type:", typeof numVal);
console.log("Value:", strVal, "Type:", typeof strVal);
console.log("Value:", boolVal, "Type:", typeof boolVal);
console.log("Value:", objVal, "Type:", typeof objVal);
console.log("Value:", arrVal, "Type:", typeof arrVal);

// ---------- Feature Request 2: Reassignment Demo ----------

// let allows reassignment
let city = "Mangalore";
console.log("City:", city);

city = "Bangalore";
console.log("Updated city:", city);

// const does NOT allow reassignment
const country = "India";
console.log("Country:", country);

// country = "USA"; // ❌ Not allowed
