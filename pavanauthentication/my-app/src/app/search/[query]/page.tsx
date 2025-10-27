"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTheme } from "@/app/context/ThemeContext";
import { use } from "react";

type Book = {
  _id: string;
  title: string;
  author: string;
  image?: string;
};

export default function SearchResultsPage({ params }: { params: Promise<{ query: string }> }) {
  const { statusMessage } = useTheme();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  const { query } = use(params);

  useEffect(() => {
    if (!statusMessage) return;
    const fetchBooks = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/books/author/${query}`);
        const filtered = res.data.filter((book: Book) =>
          book.author.toLowerCase().includes(query.toLowerCase())
        );
        setBooks(filtered);
      } catch (err) {
        console.error("❌ Error fetching books", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, [query, statusMessage]);

  if (!statusMessage) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-pink-50 to-purple-100">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-10 shadow-2xl text-center max-w-md"
        >
          <h1 className="text-3xl font-extrabold mb-4 text-gray-800">🚫 Please Login First</h1>
          <p className="text-gray-600 mb-6">You need to be logged in to view search results.</p>
          <Link
            href="/Form"
            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-xl font-semibold hover:scale-105 transition-transform duration-300 shadow-lg"
          >
            Go to Login
          </Link>
        </motion.div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-pink-50 to-purple-100">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-16 h-16 border-4 border-t-indigo-500 border-b-purple-500 rounded-full"
        ></motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold mb-8 text-center bg-gradient-to-r from-purple-600 to-indigo-500 bg-clip-text text-transparent">
        🔍 Search Results for "{query}"
      </h1>

      {books.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No books found by this author.</p>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {books.map((book, index) => (
            <motion.div
              key={book._id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/60 dark:bg-gray-800/50 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              {book.image ? (
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-48 object-cover rounded-t-2xl"
                />
              ) : (
                <div className="w-full h-48 bg-gradient-to-r from-indigo-400 to-purple-400 flex items-center justify-center text-white font-bold text-3xl rounded-t-2xl">
                  📖
                </div>
              )}
              <div className="p-4 flex flex-col justify-between h-[calc(100%-12rem)]">
                <div>
                  <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-1 line-clamp-2">
                    {book.title}
                  </h2>
                  <p className="text-indigo-600 font-medium text-sm mb-2">{book.author}</p>
                </div>
                <Link
                  href={`/books/${book._id}`}
                  className="mt-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2 rounded-xl text-center font-semibold hover:scale-105 transition-transform duration-300 shadow-md"
                >
                  View Details →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
