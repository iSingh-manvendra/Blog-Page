import { Link } from 'react-router-dom'
function BlogCard({ blog }) {
  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
      <div className="overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
            {blog.category}
          </span>
          <span className="text-xs text-gray-400">{blog.date}</span>
        </div>

        <h3 className="mb-3 text-xl font-bold text-gray-900 group-hover:text-green-600">
          {blog.title}
        </h3>

        <p className="mb-5 leading-7 text-gray-600">
          {blog.description}
        </p>

        <Link to={`/blog/${blog.id}`} className="font-semibold text-green-600 hover:text-green-800">Read More →</Link>
      </div>
    </article>
  )
}

export default BlogCard
