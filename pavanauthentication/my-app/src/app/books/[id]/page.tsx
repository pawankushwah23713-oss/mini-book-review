"use client";

import { useEffect, useState, ChangeEvent, FormEvent } from "react";
import axios from "axios";
import { useParams } from "next/navigation";
import { useTheme } from "@/app/context/ThemeContext";
import { motion } from "framer-motion";
import { Star, Trash2, BookOpen } from "lucide-react";

type Book = {
  _id: string;
  title: string;
  author: string;
  description: string;
  image?: string;
};

type Review = {
  _id?: string;
  user: string;
  email: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export default function BookDetailsPage() {
  const params = useParams();
  const id = params?.id as string | undefined;
  const { isDark, statusMessage } = useTheme();

  const [book, setBook] = useState<Book | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [form, setForm] = useState({
    email: statusMessage,
    rating: 5,
    comment: "",
  });

  useEffect(() => {
    if (!id) return;
    axios
      .get(`http://localhost:5000/api/books/${id}`)
      .then((res) => setBook(res.data))
      .catch((err) => console.error("❌ Error fetching book:", err));
  }, [id]);

  const fetchReviews = async () => {
    if (!id) return;
    try {
      const res = await axios.get(`http://localhost:5000/api/reviews/${id}/reviews`);
      setReviews(res.data);
    } catch (err) {
      console.error("❌ Error fetching reviews:", err);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [id]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.comment) return alert("⚠️ Please fill all fields!");
    try {
      await axios.post(`http://localhost:5000/api/reviews/${id}/reviews`, form);
      setForm({ email: statusMessage, rating: 5, comment: "" });
      fetchReviews();
    } catch (err) {
      console.error("❌ Error adding review:", err);
    }
  };

  const handleDelete = async (reviewId: string, reviewEmail: string) => {
    if (reviewEmail !== statusMessage) return alert("❌ You can only delete your own review!");
    try {
      await axios.delete(`http://localhost:5000/api/reviews/${id}/reviews/${reviewId}`, {
        data: { email: form.email },
      });
      fetchReviews();
    } catch (err) {
      console.error("❌ Error deleting review:", err);
    }
  };

  if (!book)
    return (
      <div className="h-screen flex justify-center items-center text-lg text-gray-500 animate-pulse">
        Loading book details...
      </div>
    );

  return (
    <div
      className={`min-h-screen ${
        isDark
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100"
          : "bg-gradient-to-br from-indigo-50 via-pink-50 to-purple-100 text-gray-900"
      } p-8 flex justify-center items-start`}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl w-full bg-white/20 dark:bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/20 p-10"
      >
        {/* Book Info */}
        <div className="flex flex-col md:flex-row gap-10 items-center md:items-start">
          {book.image && (
            <motion.img
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              src={book.image}
              alt={book.title}
              className="w-64 h-80 object-cover rounded-2xl shadow-lg border border-gray-300/30 hover:scale-105 transition-all duration-300"
            />
          )}
          <div className="flex-1">
            <h1 className="text-5xl font-extrabold mb-3 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              {book.title}
            </h1>
            <h2 className="text-xl mb-4 font-semibold">
              by <span className="text-indigo-500">{book.author}</span>
            </h2>
            <p className="leading-relaxed text-lg">{book.description}</p>
          </div>
        </div>

        {/* Add Review */}
        <div className="mt-12">
          <h2 className="text-3xl font-bold flex items-center gap-2 mb-4">
            <BookOpen className="text-purple-500" /> Add a Review
          </h2>
          <form
            onSubmit={handleSubmit}
            className="bg-white/30 dark:bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 shadow-inner space-y-4"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="number"
                name="rating"
                value={form.rating}
                onChange={handleChange}
                min={1}
                max={5}
                className="w-24 border border-gray-300 dark:border-gray-600 rounded-lg p-2 text-center font-bold text-indigo-600 focus:ring-2 focus:ring-indigo-400 bg-transparent"
              />
              <textarea
                name="comment"
                value={form.comment}
                onChange={handleChange}
                placeholder="Write your thoughts..."
                className="flex-1 border border-gray-300 dark:border-gray-600 rounded-lg p-3 bg-transparent focus:ring-2 focus:ring-pink-300 resize-none"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Submit Review
            </button>
          </form>
        </div>

        {/* User Reviews */}
        <div className="mt-12">
          <h2 className="text-3xl font-bold mb-4">User Reviews</h2>
          {reviews.length === 0 ? (
            <p className="text-gray-500 italic">No reviews yet — be the first to share!</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <motion.div
                  key={review._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/30 dark:bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-5 shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-indigo-600">{review.user}</h3>
                      <p className="text-sm text-gray-500">{review.email}</p>
                    </div>
                    <span className="flex items-center gap-1 text-yellow-500 font-semibold">
                      <Star className="w-4 h-4 fill-yellow-400" /> {review.rating}/5
                    </span>
                  </div>
                  <p className="text-gray-800 dark:text-gray-300 mt-2">{review.comment}</p>
                  <div className="flex justify-between mt-3 text-sm text-gray-500">
                    <small>{new Date(review.createdAt).toLocaleString()}</small>
                    {review.email === statusMessage && (
                      <button
                        onClick={() => handleDelete(review._id!, review.email)}
                        className="flex items-center gap-1 text-red-500 hover:text-red-600 transition-all"
                      >
                        <Trash2 className="w-4 h-4" /> Delete
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
