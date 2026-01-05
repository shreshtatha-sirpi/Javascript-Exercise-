class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

function validateInput(input) {
  try {
    if (input === "") {
      throw new ValidationError("Input cannot be empty");
    }
    console.log("Valid input:", input);
  } catch (error) {
    console.log(error.name + ":", error.message);
  }
}

validateInput("");
