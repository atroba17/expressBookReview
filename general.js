const axios = require('axios');

const BASE_URL = "http://localhost:5000";

// Task 10: Get the book list available in the shop (using async/await)
async function getAllBooks() {
  try {
    const response = await axios.get(`${BASE_URL}/`);
    console.log("All books:");
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.log("Error fetching all books:", error.message);
  }
}

// Task 11: Get book details based on ISBN (using Promises)
function getBookByISBN(isbn) {
  return axios.get(`${BASE_URL}/isbn/${isbn}`)
    .then((response) => {
      console.log(`Book with ISBN ${isbn}:`);
      console.log(JSON.stringify(response.data, null, 2));
      return response.data;
    })
    .catch((error) => {
      console.log(`Error fetching book with ISBN ${isbn}:`, error.message);
    });
}

// Task 12: Get book details based on author (using async/await)
async function getBooksByAuthor(author) {
  try {
    const response = await axios.get(`${BASE_URL}/author/${encodeURIComponent(author)}`);
    console.log(`Books by ${author}:`);
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.log(`Error fetching books by author ${author}:`, error.message);
  }
}

// Task 13: Get book details based on title (using Promises)
function getBooksByTitle(title) {
  return axios.get(`${BASE_URL}/title/${encodeURIComponent(title)}`)
    .then((response) => {
      console.log(`Books with title "${title}":`);
      console.log(JSON.stringify(response.data, null, 2));
      return response.data;
    })
    .catch((error) => {
      console.log(`Error fetching books with title ${title}:`, error.message);
    });
}

// Run all four (make sure the server is running on port 5000 first)
getAllBooks();
getBookByISBN(1);
getBooksByAuthor("Jane Austen");
getBooksByTitle("Fairy tales");

module.exports = { getAllBooks, getBookByISBN, getBooksByAuthor, getBooksByTitle };
