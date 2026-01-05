const rejectPromise = new Promise((_, reject) => {
  setTimeout(() => {
    reject("Task 2: Promise rejected after 2 seconds");
  }, 2000);
});

rejectPromise.catch((error) => {
  console.error(error);
});
