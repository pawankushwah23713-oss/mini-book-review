"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTheme } from "@/app/context/ThemeContext";// 👈 Import ThemeContext

export default function Home() {
  const [books, setBooks] = useState([]);
  const { isDark, statusMessage } = useTheme(); // 👈 Get login status

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/books")
      .then((res) => setBooks(res.data))
      .catch((err) => console.error("Error fetching books:", err));
  }, []);

  // ✅ If not logged in → Show "Please login" animation
  if (!isDark) {
    return (
      <div
        className={`min-h-screen flex flex-col items-center justify-center ${
          isDark
            ? "bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white"
            : "bg-gradient-to-br from-indigo-100 via-pink-50 to-purple-200 text-gray-800"
        }`}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-6xl font-extrabold mb-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-transparent bg-clip-text animate-pulse">
            🔒 Please Login First
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Access to the book collection is restricted.  
            <br /> Login to continue exploring amazing reads.
          </p>
          <Link
            href="/Form" // 👈 Update with your login route
            className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl shadow-lg font-semibold hover:scale-110 transition-all duration-300"
          >
            🔑 Go to Login
          </Link>
        </motion.div>

        {/* Soft animated background blobs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="absolute inset-0 overflow-hidden"
        >
          <div className="absolute top-32 left-20 w-72 h-72 bg-purple-400/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-32 w-80 h-80 bg-indigo-400/30 rounded-full blur-3xl animate-pulse" />
        </motion.div>
      </div>
    );
  }

  // ✅ If logged in → Show book list
  return (
    <div
      className={`min-h-screen ${
        isDark
          ? "bg-gradient-to-br from-gray-900 via-gray-800 to-black"
          : "bg-gradient-to-br from-indigo-100 via-pink-50 to-purple-200"
      } p-10`}
    >
      {/* Title Section */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-extrabold text-center mb-10 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent"
      >
        📚 Explore Top Books
      </motion.h1>

      {/* Books Grid */}
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 place-items-center">
        {books.length === 0 ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gray-600 dark:text-gray-400 text-lg italic"
          >
            Loading books...
          </motion.p>
        ) : (
          books.map((book: any, index: number) => (
            <motion.div
              key={book._id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 1 }}
              className="relative w-72 h-96 bg-white/40 dark:bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-2xl"
            >
              {/* Book Image */}
              {book.image ? (
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-48 object-cover rounded-t-3xl"
                />
              ) : (
                <div className="w-full h-48 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-t-3xl flex items-center justify-center text-white font-bold text-2xl">
                  📖
                </div>
              )}

              {/* Book Info */}
              <div className="p-5 flex flex-col justify-between h-[calc(100%-12rem)]">
                <div>
                  <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-gray-100">
                    {book.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-3 italic">
                    by {book.author}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 line-clamp-3 text-sm">
                    {book.description?.substring(0, 100) || "No description available."}
                  </p>
                </div>

                <Link
                  href={`/books/${book._id}`}
                  className="mt-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2 rounded-xl text-center font-semibold hover:scale-105 transition-transform duration-300 shadow-md"
                >
                  View Details →
                </Link>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-16 text-center text-gray-600 dark:text-gray-400 text-sm"
      >
        Made with 💜 by <span className="font-semibold">Your Book App</span>
      </motion.footer>
    </div>
  );
}
