const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
     // User name
    email: { type: String, required: true }, // Add email for identity
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String, required: true },
    book: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Review", reviewSchema);
