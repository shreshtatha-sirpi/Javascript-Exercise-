// use_axios.js
import axios from "axios";

async function fetchData() {
  const response = await axios.get("https://jsonplaceholder.typicode.com/posts/1");
  console.log(response.data);
}

fetchData();
