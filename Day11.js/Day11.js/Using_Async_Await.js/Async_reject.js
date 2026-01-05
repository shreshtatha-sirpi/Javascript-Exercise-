// Task 5: Handling rejected promise using async/await

const rejectPromise = new Promise((_, reject) => {
  setTimeout(() => {
    reject("Task 5: Promise rejected successfully");
  }, 2000);
});

async function asyncReject() {
  try {
    await rejectPromise;
  } catch (error) {
    console.error(error);
  }
}

asyncReject();
