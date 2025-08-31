import React from 'react'

const BlogCard = ({ post }) => {
  return (
    <article className="bg-white border border-gray-200 rounded-lg hover:shadow-lg transition-all duration-300 cursor-pointer group">
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm text-gray-500">{post.date}</div>
          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
            {post.category}
          </span>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {post.title}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">{post.readTime}</span>
          <button className="text-blue-600 hover:text-blue-700 font-medium text-sm group-hover:underline">
            Read full post
          </button>
        </div>
      </div>
    </article>
  )
}

export default BlogCard