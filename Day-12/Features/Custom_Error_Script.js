class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

function checkName(name) {
  if (name === "") {
    throw new ValidationError("Name cannot be empty");
  }
  console.log("Name is valid");
}

try {
  checkName("");
} catch (error) {
  console.log(error.name + ":", error.message);
}
