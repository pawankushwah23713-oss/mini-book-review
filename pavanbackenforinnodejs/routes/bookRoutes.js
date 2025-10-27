const express = require("express");
const Book = require("../models/Book");
const router = express.Router();

// Get all books
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// Add a book
router.post("/", async (req, res) => {
  const book = new Book(req.body);
  console.log(req.body);
  await book.save();
  res.json(book);
});

// Get single book by ID
router.get("/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);
  res.json(book);
});




router.get("/author/:authorName", async (req, res) => {
  try {
    const authorName = req.params.authorName;
    const books = await Book.find({
      author: new RegExp(authorName, "i"), // case-insensitive search
    });
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: "Error fetching books by author", error: err.message });
  }
});

module.exports = router;