// Step 1: Create the book object
const book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  year: 1925
};

// Step 2: Add method to update the year
book.updateYear = function (newYear) {
  this.year = newYear;
};

// Step 3: Update the year
book.updateYear(2024);

// Step 4: Log the updated object
console.log(book);
