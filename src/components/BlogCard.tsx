import { Blog } from '@/types/type'
import Link from 'next/link'
import React from 'react'

const BlogCard = ({blog} : {blog : Blog}) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-6">
      <h3 className="text-xl font-semibold mb-3 text-black">{blog.title}</h3>
      <p className="text-gray-600 mb-4">{blog.body}</p>

      <Link
        href={`/blog/${blog.id}`}
        className="text-indigo-600 font-medium hover:underline"
      >
        Read More →
      </Link>
    </div>  )
}

export default BlogCard