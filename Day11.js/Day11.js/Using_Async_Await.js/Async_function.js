// Task 4: Using async/await with resolved promise

const resolvePromise = new Promise((resolve) => {
  setTimeout(() => {
    resolve("Task 4: Promise resolved successfully");
  }, 2000);
});

async function asyncResolve() {
  const result = await resolvePromise;
  console.log(result);
}

asyncResolve();
