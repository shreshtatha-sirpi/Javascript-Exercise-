fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then((response) => response.json())
  .then((data) => {
    console.log("Task 6 (Promises):", data);
  })
  .catch((error) => {
    console.error(error);
  });
