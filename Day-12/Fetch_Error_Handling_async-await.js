async function fetchData() {
  try {
    let response = await fetch("https://invalid-url.com");

    if (!response.ok) {
      throw new Error("Network response was not OK");
    }

    let data = await response.json();
    console.log(data);

  } catch (error) {
    console.log("Async Fetch Error:", error.message);
  }
}

fetchData();
