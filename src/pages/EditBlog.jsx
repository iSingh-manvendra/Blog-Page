import API_URL from "../api";
import { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

function EditBlog() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [blog, setBlog] = useState(null)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState('')
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)

  // Fetch existing blog from MongoDB
  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/blogs/${id}`
        )

        if (!response.ok) {
          throw new Error('Blog not found')
        }

        const data = await response.json()

        setBlog(data)
        setTitle(data.title)
        setContent(data.content)
        setPreview(data.image)
      } catch (error) {
        console.error('Fetch blog error:', error)
        setBlog(null)
      } finally {
        setLoading(false)
      }
    }

    fetchBlog()
  }, [id])

  const handleImageChange = (e) => {
    const file = e.target.files[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be smaller than 5 MB.')
      return
    }

    setImage(file)
    setPreview(URL.createObjectURL(file))
  }

  // Update blog using FormData
  const handleUpdate = async (e) => {
    e.preventDefault()

    if (!title.trim() || !content.trim()) {
      alert('Please complete all fields.')
      return
    }

    setUpdating(true)

    try {
      const formData = new FormData()

      formData.append('title', title.trim())
      formData.append('content', content.trim())

      // Add image only if a new image is selected
      if (image) {
        formData.append('image', image)
      }

      const response = await fetch(
        `${API_URL}/api/blogs/${id}`,
        {
          method: 'PUT',
          credentials: 'include',
          body: formData,
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not update blog')
      }

      alert('Blog updated successfully!')
      navigate('/admin')
    } catch (error) {
      console.error('Update blog error:', error)
      alert(error.message || 'Unable to update blog.')
    } finally {
      setUpdating(false)
    }
  }

  if (loading) {
    return (
      <p className="py-20 text-center text-gray-500">
        Loading blog...
      </p>
    )
  }

  if (!blog) {
    return (
      <div className="min-h-screen p-10 text-center">
        <h1 className="text-2xl font-bold">Blog not found</h1>

        <Link to="/admin" className="mt-4 inline-block text-green-600">
          Back to Dashboard
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow sm:p-10">

        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Edit Blog</h1>

          <Link to="/admin" className="font-semibold text-green-600">
            Back
          </Link>
        </div>

        <form onSubmit={handleUpdate} className="space-y-6">

          <div>
            <label className="mb-2 block font-semibold">
              Blog Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-lg border p-3"
              required
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Cover Image
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full rounded-lg border p-3"
            />

            {preview && (
              <img
                src={preview}
                alt="Blog preview"
                className="mt-4 h-56 w-full rounded-xl object-cover"
              />
            )}
          </div>

          <div>
            <label className="mb-2 block font-semibold">
              Blog Content
            </label>

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows="10"
              className="w-full rounded-lg border p-3"
              required
            />
          </div>

          <button
            type="submit"
            disabled={updating}
            className="w-full rounded-lg bg-green-600 py-3 font-bold text-white hover:bg-green-700 disabled:opacity-60"
          >
            {updating ? 'Updating...' : 'Update Blog'}
          </button>

        </form>
      </div>
    </div>
  )
}

export default EditBlog
