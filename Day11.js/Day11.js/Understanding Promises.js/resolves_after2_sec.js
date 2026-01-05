const resolvePromise = new Promise((resolve) => {
  setTimeout(() => {
    resolve("Task 1: Promise resolved after 2 seconds");
  }, 2000);
});

resolvePromise.then((message) => {
  console.log(message);
});
