const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

// Register a new user
public_users.post("/register", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (username && password) {
    if (!isValid(username)) {
      users.push({ username: username, password: password });
      return res.status(200).json({ message: "User successfully registered. Now you can login" });
    } else {
      return res.status(404).json({ message: "User already exists!" });
    }
  }
  return res.status(404).json({ message: "Unable to register user." });
});

// Get the book list available in the shop
public_users.get('/', function (req, res) {
  return res.status(200).send(JSON.stringify(books, null, 4));
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    return res.status(200).json(books[isbn]);
  }
  return res.status(404).json({ message: "Book not found" });
});

// Get book details based on author
public_users.get('/author/:author', function (req, res) {
  const author = req.params.author;
  let matchingBooks = [];
  let keys = Object.keys(books);

  keys.forEach((key) => {
    if (books[key].author.toLowerCase() === author.toLowerCase()) {
      matchingBooks.push(books[key]);
    }
  });

  if (matchingBooks.length > 0) {
    return res.status(200).json(matchingBooks);
  }
  return res.status(404).json({ message: "No books found for this author" });
});

// Get all books based on title
public_users.get('/title/:title', function (req, res) {
  const title = req.params.title;
  let matchingBooks = [];
  let keys = Object.keys(books);

  keys.forEach((key) => {
    if (books[key].title.toLowerCase() === title.toLowerCase()) {
      matchingBooks.push(books[key]);
    }
  });

  if (matchingBooks.length > 0) {
    return res.status(200).json(matchingBooks);
  }
  return res.status(404).json({ message: "No books found with this title" });
});

// Get book review
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  if (books[isbn]) {
    return res.status(200).json(books[isbn].reviews);
  }
  return res.status(404).json({ message: "Book not found" });
});

// ==================== TAREAS 10-13 (Promises / Async-Await con Axios) ====================

// Task 10: Get all books using async/await with Axios
const getAllBooksAsync = async () => {
  try {
    const response = await axios.get('http://localhost:5000/');
    console.log("All books:", response.data);
  } catch (error) {
    console.error("Error fetching all books:", error.message);
  }
};

// Task 11: Get book by ISBN using Promises with Axios
const getBookByISBN = (isbn) => {
  return axios.get(`http://localhost:5000/isbn/${isbn}`)
    .then(response => {
      console.log(`Book ISBN ${isbn}:`, response.data);
    })
    .catch(error => {
      console.error("Error fetching book by ISBN:", error.message);
    });
};

// Task 12: Get book by author using async/await with Axios
const getBooksByAuthorAsync = async (author) => {
  try {
    const response = await axios.get(`http://localhost:5000/author/${encodeURIComponent(author)}`);
    console.log(`Books by ${author}:`, response.data);
  } catch (error) {
    console.error("Error fetching books by author:", error.message);
  }
};

// Task 13: Get book by title using Promises with Axios
const getBooksByTitle = (title) => {
  return axios.get(`http://localhost:5000/title/${encodeURIComponent(title)}`)
    .then(response => {
      console.log(`Books titled ${title}:`, response.data);
    })
    .catch(error => {
      console.error("Error fetching books by title:", error.message);
    });
};

module.exports.general = public_users;