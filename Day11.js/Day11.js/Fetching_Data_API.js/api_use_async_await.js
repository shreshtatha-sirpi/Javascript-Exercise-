async function fetchPost() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    const data = await response.json();
    console.log("Task 7 (Async/Await):", data);
  } catch (error) {
    console.error(error);
  }
}

fetchPost();
