// Task 1: Create the book object
const book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  year: 1925
};

// Task 2: Add method to return title and author
book.getDetails = function () {
  return this.title + " by " + this.author;
};

// Task 3: Call the method and log result
console.log(book.getDetails());
