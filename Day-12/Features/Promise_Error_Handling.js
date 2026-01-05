let promise = new Promise((resolve, reject) => {
  reject("Promise failed");
});

promise
  .then(result => console.log(result))
  .catch(error => console.log("Promise Error:", error));
