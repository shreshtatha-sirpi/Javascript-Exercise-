function throwError() {
  try {
    throw new Error("Intentional error");
  } catch (error) {
    console.log("Error caught:", error.message);
  }
}

throwError();
