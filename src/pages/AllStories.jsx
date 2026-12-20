import API_URL from "../api";
import { useEffect, useState } from 'react'
import BlogCard from '../Components/blogCard'

function AllStories() {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch(`${API_URL}/api/blogs`)

        if (!response.ok) {
          throw new Error('Failed to fetch stories')
        }

        const data = await response.json()
        setBlogs(data)
      } catch (error) {
        console.error('Error fetching stories:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchBlogs()
  }, [])

  return (
    <section className="min-h-screen bg-gray-50 px-5 py-16 sm:px-10 lg:px-20">
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <p className="mb-3 font-semibold uppercase tracking-widest text-green-600">
          Discover More
        </p>

        <h1 className="text-3xl font-bold text-gray-900 sm:text-5xl">
          All Stories
        </h1>

        <p className="mt-4 text-gray-600">
          Explore all our articles, thoughts and experiences in one place.
        </p>
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Loading stories...</p>
      ) : blogs.length > 0 ? (
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <BlogCard
              key={blog._id}
              blog={{ ...blog, id: blog._id }}
            />
          ))}
        </div>
      ) : (
        <p className="py-10 text-center text-gray-500">
          No stories published yet.
        </p>
      )}
    </section>
  )
}

export default AllStories
