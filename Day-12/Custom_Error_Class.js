class MyError extends Error {
  constructor(message) {
    super(message);
    this.name = "MyError";
  }
}

try {
  throw new MyError("This is a custom error");
} catch (error) {
  console.log(error.name + ":", error.message);
}
