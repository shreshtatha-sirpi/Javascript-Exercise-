fetch("https://invalid-url.com")
  .then(response => {
    if (!response.ok) {
      throw new Error("Invalid URL or Network Error");
    }
    return response.json();
  })
  .catch(error => console.log("Fetch Error:", error.message));
