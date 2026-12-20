
import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

function BlogDetails() {
  const { id } = useParams()

  const [blog, setBlog] = useState(null)
  const [blogLoading, setBlogLoading] = useState(true)
  const [liked, setLiked] = useState(false)
  const [likes, setLikes] = useState(0)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/blogs/${id}`
        )

        if (!response.ok) {
          throw new Error('Blog not found')
        }

        const data = await response.json()
        setBlog(data)
      } catch (error) {
        console.error('Blog loading error:', error)
        setBlog(null)
      } finally {
        setBlogLoading(false)
      }
    }

    fetchBlog()
  }, [id])

  useEffect(() => {
    if (!id) return

    let visitorId = localStorage.getItem('anublog-visitor-id')

    if (!visitorId) {
      visitorId = crypto.randomUUID()
      localStorage.setItem('anublog-visitor-id', visitorId)
    }

    const fetchLikes = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/likes/${id}`,
          {
            headers: {
              'x-visitor-id': visitorId,
            },
          }
        )

        if (!response.ok) {
          throw new Error('Failed to fetch likes')
        }

        const data = await response.json()
        setLikes(data.likes)
        setLiked(data.liked)
      } catch (error) {
        console.error('Like loading error:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchLikes()
  }, [id])

  const handleLike = async () => {
    if (updating) return

    setUpdating(true)

    try {
      const visitorId = localStorage.getItem('anublog-visitor-id')

      const response = await fetch(
        `http://localhost:5000/api/likes/${id}`,
        {
          method: liked ? 'DELETE' : 'POST',
          headers: {
            'x-visitor-id': visitorId,
          },
        }
      )

      if (!response.ok) {
        throw new Error('Could not update like')
      }

      const data = await response.json()

      setLikes(data.likes)
      setLiked(data.liked)
    } catch (error) {
      console.error('Like update error:', error)
      alert('Unable to update like. Please try again.')
    } finally {
      setUpdating(false)
    }
  }

  if (blogLoading) {
    return (
      <p className="py-20 text-center text-gray-500">
        Loading blog...
      </p>
    )
  }

  if (!blog) {
    return (
      <h1 className="py-20 text-center text-2xl">
        Blog not found!
      </h1>
    )
  }

  return (
    <article className="min-h-screen bg-gray-50 px-5 py-12">
      <div className="mx-auto max-w-4xl">

        <Link to="/stories" className="font-semibold text-green-600">
          ← Back to All Stories
        </Link>

        <div className="mt-8">

          <h1 className="text-3xl font-bold leading-tight text-gray-900 sm:text-5xl">
            {blog.title}
          </h1>

          <p className="mt-4 text-gray-500">
            Published on {blog.date}
          </p>

          <img
            src={blog.image}
            alt={blog.title}
            className="mt-8 h-64 w-full rounded-2xl object-cover sm:h-96"
          />

          <p className="mt-8 whitespace-pre-line text-lg leading-9 text-gray-700">
            {blog.content}
          </p>

          <div className="mt-10 border-t border-gray-200 pt-6">

            <button
              onClick={handleLike}
              disabled={loading || updating}
              className={`flex items-center gap-3 rounded-full px-6 py-3 font-semibold transition disabled:opacity-50 ${
                liked
                  ? 'bg-red-100 text-red-600'
                  : 'bg-gray-200 text-gray-700 hover:bg-red-100 hover:text-red-600'
              }`}
            >
              <span className="text-2xl">
                {liked ? '❤️' : '🤍'}
              </span>

              {updating
                ? 'Updating...'
                : liked
                  ? 'Liked'
                  : 'Like Blog'}

              <span>{loading ? '...' : likes}</span>
            </button>

          </div>
        </div>
      </div>
    </article>
  )
}

export default BlogDetails
