// Step 1: Create the book object
const book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  year: 1925
};

// Step 2: Add method using `this`
book.getTitleAndYear = function () {
  return this.title + " (" + this.year + ")";
};

// Step 3: Call the method
console.log(book.getTitleAndYear());
