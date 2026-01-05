async function handlePromise() {
  try {
    let result = await promise;
    console.log(result);
  } catch (error) {
    console.log("Async Error:", error);
  }
}

handlePromise();
