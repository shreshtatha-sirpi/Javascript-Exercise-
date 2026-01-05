let promise = new Promise((resolve, reject) => {
  let success = false;
  success ? resolve("Success") : reject("Failed");
});

promise
  .then(result => console.log(result))
  .catch(error => console.log("Promise Error:", error));
