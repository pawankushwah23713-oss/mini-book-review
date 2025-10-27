'use client';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200 mt-12">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* About */}
        <div>
          <h3 className="text-lg font-bold mb-2">BookApp</h3>
          <p className="text-gray-400 text-sm">
            Discover and review books from your favorite authors.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold mb-2">Quick Links</h3>
          <ul className="text-gray-400 space-y-1 text-sm">
            <li>
              <Link href="/" className="hover:text-white transition">Home</Link>
            </li>
            <li>
              <Link href="/books" className="hover:text-white transition">Books</Link>
            </li>
            <li>
              <Link href="/Form" className="hover:text-white transition">Login</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-bold mb-2">Contact</h3>
          <p className="text-gray-400 text-sm">support@bookapp.com</p>
          <p className="text-gray-400 text-sm">+91 9876543210</p>
          <div className="flex gap-3 mt-2">
            <a href="#" className="hover:text-white transition transform hover:scale-110">🌐</a>
            <a href="#" className="hover:text-white transition transform hover:scale-110">🐦</a>
            <a href="#" className="hover:text-white transition transform hover:scale-110">📘</a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 text-center py-4 text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} BookApp. All rights reserved.
      </div>
    </footer>
  );
}
