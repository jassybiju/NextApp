import BlogCard from "@/components/BlogCard";
import Hero from "@/components/Hero";
import { Blog } from "@/types/type";
import React from "react";

const BlogPage = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const blogs = await res.json();

  return (
    <main>
      <Hero />
      <div className="grid">
        {blogs.map((blog: Blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>
    </main>
  );
};

export default BlogPage;
