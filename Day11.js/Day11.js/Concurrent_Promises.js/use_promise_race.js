const promiseA = new Promise((resolve) =>
  setTimeout(() => resolve("Promise A resolved"), 1000)
);

const promiseB = new Promise((resolve) =>
  setTimeout(() => resolve("Promise B resolved"), 2000)
);

const promiseC = new Promise((resolve) =>
  setTimeout(() => resolve("Promise C resolved"), 1500)
);

Promise.race([promiseA, promiseB, promiseC]).then((value) => {
  console.log("Task 9 (Promise.race):", value);
});
