const axios = require("axios");

const BASE_URL = "http://localhost:5000/books";

// Task 10: Get all books – Using async/await with callback function
async function getAllBooks(callback) {
  try {
    const response = await axios.get(BASE_URL);
    callback(null, response.data);
  } catch (error) {
    callback(error, null);
  }
}

// Task 11: Search by ISBN – Using Promises
function searchByISBN(isbn) {
  return new Promise((resolve, reject) => {
    axios
      .get(`${BASE_URL}/isbn/${isbn}`)
      .then((response) => resolve(response.data))
      .catch((error) => reject(error.response?.data || error.message));
  });
}

// Task 12: Search by Author – Using async/await
async function searchByAuthor(author) {
  try {
    const response = await axios.get(`${BASE_URL}/author/${author}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
}

// Task 13: Search by Title – Using async/await
async function searchByTitle(title) {
  try {
    const response = await axios.get(`${BASE_URL}/title/${title}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
}

// ---- Run all tasks ----
async function runAll() {
  console.log("=== Task 10: Get All Books (async callback) ===");
  getAllBooks((err, data) => {
    if (err) return console.error("Error:", err.message);
    console.log("All Books:", JSON.stringify(data, null, 2));
  });

  // Wait a bit to let Task 10 print first
  await new Promise((r) => setTimeout(r, 500));

  console.log("\n=== Task 11: Search by ISBN (Promise) ===");
  searchByISBN(1)
    .then((data) => console.log("ISBN 1:", JSON.stringify(data, null, 2)))
    .catch((err) => console.error("Error:", err));

  await new Promise((r) => setTimeout(r, 500));

  console.log("\n=== Task 12: Search by Author (async/await) ===");
  try {
    const result = await searchByAuthor("Austen");
    console.log("Books by Austen:", JSON.stringify(result, null, 2));
  } catch (err) {
    console.error("Error:", err);
  }

  console.log("\n=== Task 13: Search by Title (async/await) ===");
  try {
    const result = await searchByTitle("Pride");
    console.log('Books with "Pride" in title:', JSON.stringify(result, null, 2));
  } catch (err) {
    console.error("Error:", err);
  }
}

runAll();
