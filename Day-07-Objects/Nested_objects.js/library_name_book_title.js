// Step 1: Create book objects
const book1 = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  year: 1925
};

const book2 = {
  title: "1984",
  author: "George Orwell",
  year: 1949
};

const book3 = {
  title: "To Kill a Mockingbird",
  author: "Harper Lee",
  year: 1960
};

// Step 2: Create library object with nested books
const library = {
  name: "City Library",
  books: [book1, book2, book3]
};

// Step 3: Log library name
console.log(library.name);

// Step 4: Log book titles
library.books.forEach(function (book) {
  console.log(book.title);
});
