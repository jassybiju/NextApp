import BlogCard from "@/components/BlogCard";
import Hero from "@/components/Hero";
import { Blog } from "@/types/type";
import Link from "next/link";
import React from "react";

const HomePage = async () => {
  
  const res = await fetch('https://jsonplaceholder.typicode.com/posts/1')
  const post = await res.json()
  return (
    <main className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-indigo-600 to-purple-600 text-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6">Welcome to My Modern Blog</h1>
          <p className="text-lg opacity-90 mb-8">
            Explore web development tutorials, architecture insights, and modern
            tech trends.
          </p>
          <Link
            href="/blog"
            className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Explore Posts
          </Link>
        </div>
      </section>

      {/* Featured Post */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-10 text-center">Featured Post</h2>

        <div className="bg-white rounded-2xl shadow-lg p-10 hover:shadow-xl transition">
          <h3 className="text-2xl font-semibold mb-4">
            {post.title}
          </h3>
          <p className="text-gray-600 mb-6">
          {post.body}
          </p>

          <Link
            href="/blog/1"
            className="text-indigo-600 font-medium hover:underline"
          >
            Read Full Article →
          </Link>
        </div>
      </section>

      

      {/* Call To Action */}
      <section className="bg-indigo-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="mb-6 opacity-90">
            Subscribe to get the latest posts and tutorials delivered to your
            inbox.
          </p>
          <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition">
            Subscribe
          </button>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
