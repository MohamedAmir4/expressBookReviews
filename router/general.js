const express = require("express");
const router = express.Router();
const books = require("./booksdb.js");
const { authenticateToken } = require("../auth/middleware.js");

// Task 1: Get all books
router.get("/", (req, res) => {
  return res.status(200).json(books);
});

// Task 2: Get book by ISBN
router.get("/isbn/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const book = books[isbn];

  if (!book) {
    return res.status(404).json({ message: `No book found with ISBN: ${isbn}` });
  }

  return res.status(200).json(book);
});

// Task 3: Get books by Author
router.get("/author/:author", (req, res) => {
  const author = req.params.author.toLowerCase();
  const result = {};

  for (const [isbn, book] of Object.entries(books)) {
    if (book.author.toLowerCase().includes(author)) {
      result[isbn] = book;
    }
  }

  if (Object.keys(result).length === 0) {
    return res.status(404).json({ message: `No books found by author: ${req.params.author}` });
  }

  return res.status(200).json(result);
});

// Task 4: Get books by Title
router.get("/title/:title", (req, res) => {
  const title = req.params.title.toLowerCase();
  const result = {};

  for (const [isbn, book] of Object.entries(books)) {
    if (book.title.toLowerCase().includes(title)) {
      result[isbn] = book;
    }
  }

  if (Object.keys(result).length === 0) {
    return res.status(404).json({ message: `No books found with title: ${req.params.title}` });
  }

  return res.status(200).json(result);
});

// Task 5: Get book reviews
router.get("/review/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const book = books[isbn];

  if (!book) {
    return res.status(404).json({ message: `No book found with ISBN: ${isbn}` });
  }

  if (Object.keys(book.reviews).length === 0) {
    return res.status(200).json({ message: "No reviews yet for this book.", reviews: {} });
  }

  return res.status(200).json(book.reviews);
});

// Task 8: Add/Modify a book review (Logged in users only)
router.put("/auth/review/:isbn", authenticateToken, (req, res) => {
  const isbn = req.params.isbn;
  const { review } = req.query;
  const username = req.user.username;

  if (!books[isbn]) {
    return res.status(404).json({ message: `No book found with ISBN: ${isbn}` });
  }

  if (!review) {
    return res.status(400).json({ message: "Review text is required as a query parameter." });
  }

  books[isbn].reviews[username] = review;

  return res.status(200).json({
    message: `Review by '${username}' added/updated for ISBN ${isbn}.`,
    reviews: books[isbn].reviews,
  });
});

// Task 9: Delete book review (Logged in users - own reviews only)
router.delete("/auth/review/:isbn", authenticateToken, (req, res) => {
  const isbn = req.params.isbn;
  const username = req.user.username;

  if (!books[isbn]) {
    return res.status(404).json({ message: `No book found with ISBN: ${isbn}` });
  }

  if (!books[isbn].reviews[username]) {
    return res.status(404).json({ message: `No review by '${username}' found for ISBN ${isbn}.` });
  }

  delete books[isbn].reviews[username];

  return res.status(200).json({
    message: `Review by '${username}' deleted for ISBN ${isbn}.`,
    reviews: books[isbn].reviews,
  });
});

module.exports = router;
