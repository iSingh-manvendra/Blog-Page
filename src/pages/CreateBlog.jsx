import API_URL from "../api";
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function CreateBlog() {
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState('')
  const [loading, setLoading] = useState(false)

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

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!title.trim() || !content.trim() || !image) {
      alert('Please complete all fields and select an image.')
      return
    }

    setLoading(true)

    try {
      const formData = new FormData()

      formData.append('title', title.trim())
      formData.append('content', content.trim())
      formData.append('image', image)

      const response = await fetch(`${API_URL}/api/blogs`, {
        method: 'POST',
        credentials: 'include',
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not publish blog.')
      }

      alert('Blog published successfully!')
      navigate('/admin')
    } catch (error) {
      alert(error.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow sm:p-10">

        <div className="mb-8 flex items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">Create New Blog</h1>

          <Link to="/admin" className="font-semibold text-green-600">
            Back
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="mb-2 block font-semibold">Blog Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter blog title"
              className="w-full rounded-lg border p-3 outline-none focus:border-green-500"
              required
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">Cover Image</label>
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
            <label className="mb-2 block font-semibold">Blog Content</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your complete blog here..."
              rows="10"
              className="w-full rounded-lg border p-3 outline-none focus:border-green-500"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-green-600 py-3 font-bold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Publishing...' : 'Publish Blog'}
          </button>

        </form>
      </div>
    </div>
  )
}

export default CreateBlog
