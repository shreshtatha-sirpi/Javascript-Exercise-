try {
  let result = 10 / 0;
  console.log("Result:", result);
} catch (error) {
  console.log("Error occurred:", error.message);
} finally {
  console.log("Execution completed");
}
