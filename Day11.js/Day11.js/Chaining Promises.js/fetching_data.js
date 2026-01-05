function fetchData(step, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Task 3: Data fetched from ${step}`);
    }, delay);
  });
}

fetchData("Server 1", 1000)
  .then((result) => {
    console.log(result);
    return fetchData("Server 2", 1000);
  })
  .then((result) => {
    console.log(result);
    return fetchData("Server 3", 1000);
  })
  .then((result) => {
    console.log(result);
  });
