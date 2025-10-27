"use client";
import Link from "next/link";
import { useTheme } from "../context/ThemeContext";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";

const Page = () => {
  const [books, setBooks] = useState([]);
  const { isDark } = useTheme();

  useEffect(() => {
    axios.get("http://localhost:5000/api/books").then((res) => setBooks(res.data));
  }, []);

  if (!isDark) {
    return (
      <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black text-gray-100 overflow-hidden">
        {/* Background Blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute -top-20 -left-20 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl"
            animate={{ y: [0, 30, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/25 rounded-full blur-3xl"
            animate={{ y: [0, -30, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Center Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 flex flex-col items-center text-center max-w-md w-[90%] bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 shadow-2xl"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="bg-gradient-to-r from-purple-500 to-cyan-400 p-4 rounded-full shadow-lg mb-6"
          >
            <Lock className="w-10 h-10 text-white" />
          </motion.div>

          {/* 👇 Changed text here */}
          <h1 className="text-3xl font-bold text-white mb-3">
            👋 Hey User, Please Login to Explore Books
          </h1>
          <p className="text-gray-400 mb-6 leading-relaxed">
            Books section access karne ke liye aapko login karna hoga.
            Kripya apne account se login karein ya naya account banayein.
          </p>

          <div className="flex gap-4 flex-wrap justify-center">
            <Link
              href="/Form"
              className="px-5 py-2.5 font-semibold text-sm rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all duration-300"
            >
              Login
            </Link>
            <Link
              href="/Form"
              className="px-5 py-2.5 font-semibold text-sm rounded-xl border border-gray-600 text-gray-300 hover:bg-white/10 transition-all duration-300"
            >
              Sign Up
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  // IF LOGGED IN → Show Books
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-8">
      <h1 className="text-4xl font-extrabold text-white mb-8 text-center">
        📚 All Books
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((book:any) => (
          <Link key={book._id} href={`/books/${book._id}`}>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 p-6 text-white shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <h2 className="text-xl font-semibold mb-2">{book.title}</h2>
              <p className="text-gray-300 mb-2">by {book.author}</p>
              <p className="text-gray-400 line-clamp-2 text-sm">
                {book.description || "No description available."}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Page;
