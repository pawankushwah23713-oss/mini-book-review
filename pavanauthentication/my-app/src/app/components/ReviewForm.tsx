"use client";
import { useState } from "react";
import axios from "axios";
import { useTheme } from "../context/ThemeContext";

interface ReviewFormProps {
  bookId: string;
  onReviewAdded: () => void;
  userEmail: string; // logged-in user's email
}

export default function ReviewForm({ bookId, onReviewAdded, userEmail }: ReviewFormProps) {
  const { isDark, toggleTheme ,statusMessage, setStatusMessage} = useTheme();
  const [formData, setFormData] = useState({
  
    email: statusMessage,
    rating: 5,
    comment: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post(`http://localhost:5000/api/books/${bookId}/reviews`, formData);
      alert("✅ Review added successfully!");
      setFormData({ ...formData, rating: 5, comment: "" });
      onReviewAdded();
    } catch (err: any) {
      alert("❌ " + (err.response?.data?.message || "Failed to add review"));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow">
      
      <input
        type="number"
        name="rating"
        min={1}
        max={5}
        value={formData.rating}
        onChange={handleChange}
        required
        className="w-full border p-2 rounded mb-3"
      />
      <textarea
        name="comment"
        placeholder="Your Comment"
        value={formData.comment}
        onChange={handleChange}
        required
        className="w-full border p-2 rounded mb-3"
      />
      <button
        type="submit"
        className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
      >
        Submit Review
      </button>
    </form>
  );
}
