fetch("https://invalid-url.com")
  .then(response => {
    if (!response.ok) {
      throw new Error("Network response was not OK");
    }
    return response.json();
  })
  .then(data => console.log(data))
  .catch(error => console.log("Fetch Error:", error.message));
