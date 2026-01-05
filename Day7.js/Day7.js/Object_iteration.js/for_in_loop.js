// Step 1: Create the book object
const book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  year: 1925
};

// Step 2: Iterate using for...in loop
for (let key in book) {
  console.log(key + ": " + book[key]);
}
