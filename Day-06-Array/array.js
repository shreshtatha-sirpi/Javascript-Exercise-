// Task 1: Create array from 1 to 5
let numbers = [1, 2, 3, 4, 5];
console.log("Array:", numbers);

// Task 2: First and last element
console.log("First element:", numbers[0]);
console.log("Last element:", numbers[numbers.length - 1]);

// Task 3: push()
numbers.push(6);
console.log("After push:", numbers);

// Task 4: pop()
numbers.pop();
console.log("After pop:", numbers);

// Task 5: shift()
numbers.shift();
console.log("After shift:", numbers);

// Task 6: unshift()
numbers.unshift(1);
console.log("After unshift:", numbers);

// Task 7: map() – double values
let doubled = numbers.map(num => num * 2);
console.log("Doubled array:", doubled);

// Task 8: filter() – even numbers
let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log("Even numbers:", evenNumbers);

// Task 9: reduce() – sum of elements
let sum = numbers.reduce((total, num) => total + num, 0);
console.log("Sum:", sum);

// Task 10: for loop iteration
console.log("Using for loop:");
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}

// Task 11: forEach() iteration
console.log("Using forEach:");
numbers.forEach(num => {
  console.log(num);
});
