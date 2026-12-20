import API_URL from "../api";
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import BlogCard from '../Components/blogCard'
import Carousel from '../Components/Carousel'

function Home() {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch(`${API_URL}/api/blogs`)

        if (!response.ok) {
          throw new Error('Failed to fetch blogs')
        }

        const data = await response.json()
        setBlogs(data)
      } catch (error) {
        console.error('Error fetching blogs:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchBlogs()
  }, [])

  const latestBlogs = blogs.slice(0, 3)

  return (
    <div>
      <Carousel />

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">

          <h2 className="mb-3 text-3xl font-bold text-gray-900">
            Latest Stories
          </h2>

          <p className="mb-8 text-gray-500">
            Read our latest articles and stories.
          </p>

          {loading ? (
            <p className="text-center text-gray-500">
              Loading stories...
            </p>
          ) : latestBlogs.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {latestBlogs.map((blog) => (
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

          <div className="mt-10 text-center">
            <Link
              to="/stories"
              className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
            >
              View All Stories
            </Link>
          </div>

        </div>
      </section>
    </div>
  )
}

export default Home
