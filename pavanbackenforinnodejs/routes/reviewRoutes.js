const express = require("express");
const Review = require("../models/Review");
const Book = require("../models/Book");
const router = express.Router();

// ✅ Add a review to a book
router.post("/:bookId/reviews", async (req, res) => {
  try {
    const {  email, rating, comment } = req.body;
    const { bookId } = req.params;

    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ message: "Book not found" });

    // Check if the same user (email) already reviewed this book
    const existingReview = await Review.findOne({ book: bookId, email });
    if (existingReview) {
      return res.status(400).json({ message: "You have already reviewed this book!" });
    }

    const review = await Review.create({
      
      email,
      rating,
      comment,
      book: bookId,
    });

    res.status(201).json({ message: "Review added successfully!", review });
  } catch (err) {
    res.status(500).json({ message: "Error adding review", error: err.message });
  }
});

// ✅ Get all reviews for a book
router.get("/:bookId/reviews", async (req, res) => {
  try {
    const reviews = await Review.find({ book: req.params.bookId })
      .sort({ createdAt: -1 })
      .populate("book", "title author");
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: "Error fetching reviews", error: err.message });
  }
});

// ✅ Delete a review (only by same email)
router.delete("/:bookId/reviews/:reviewId", async (req, res) => {
  try {
    const { email } = req.body; // email from frontend (current logged-in user)
    const { bookId, reviewId } = req.params;

    const review = await Review.findOne({ _id: reviewId, book: bookId });

    if (!review) return res.status(404).json({ message: "Review not found" });

    // Check ownership
    if (review.email !== email) {
      return res.status(403).json({ message: "You can only delete your own review!" });
    }

    await Review.deleteOne({ _id: reviewId });
    res.json({ message: "Review deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting review", error: err.message });
  }
});

module.exports = router;
