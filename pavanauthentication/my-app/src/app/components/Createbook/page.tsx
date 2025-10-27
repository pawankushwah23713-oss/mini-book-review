"use client";
import { useTheme } from "@/app/context/ThemeContext";
import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import Link from "next/link";

export default function BookForm() {
  const { isDark, toggleTheme } = useTheme();
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    description: "",
    image: "",
  });

  const handleChange = (e: { target: { name: any; value: any; }; }) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/books", formData);
      alert("✅ Book added successfully!");
      console.log(res.data);
      setFormData({ title: "", author: "", description: "", image: "" });
    } catch (err) {
      console.error(err);
      alert("❌ Failed to add book");
    }
  };

  // -------------------------------
  // IF LOGGED IN → Show form
  // ELSE → Show animated "Please Login" screen
  // -------------------------------
  if (!isDark) {
    return (
      <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black text-gray-100 overflow-hidden">
        {/* Background blobs */}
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
          {/* Lock Icon */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="bg-gradient-to-r from-purple-500 to-cyan-400 p-4 rounded-full shadow-lg mb-6"
          >
            <Lock className="w-10 h-10 text-white" />
          </motion.div>

          <h1 className="text-3xl font-bold text-white mb-3">
            🔐 Please Login First
          </h1>
          <p className="text-gray-400 mb-6 leading-relaxed">
            Aapko book add karne ke liye login karna zaroori hai.  
            Apna account access karke continue karein.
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

  // -------------------------------
  // LOGGED IN FORM
  // -------------------------------
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-white rounded-3xl shadow-2xl p-10 space-y-6 border border-gray-100"
      >
        <h2 className="text-4xl font-extrabold text-center text-gray-800 drop-shadow-md">
          📚 Add a New Book
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            name="title"
            placeholder="Book Title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-300 transition"
          />

          <input
            type="text"
            name="author"
            placeholder="Author"
            value={formData.author}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-purple-300 transition"
          />

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={4}
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-pink-300 transition"
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-200 transition"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white py-3 rounded-xl font-bold text-lg shadow-lg hover:opacity-90 hover:shadow-xl transition"
        >
          ➕ Add Book
        </button>
      </form>
    </div>
  );
}

