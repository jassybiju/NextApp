import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h2 className="text-xl font-bold text-indigo-600">MyBlog</h2>

        <div className="space-x-6">
          <Link href="/" className="hover:text-indigo-600 transition">
            Home
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
