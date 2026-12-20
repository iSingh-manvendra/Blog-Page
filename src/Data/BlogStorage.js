
const STORAGE_KEY = 'blogs'

// Get all blogs
export function getBlogs() {
  try {
    const savedBlogs = localStorage.getItem(STORAGE_KEY)

    return savedBlogs ? JSON.parse(savedBlogs) : []
  } catch (error) {
    console.error('Error loading blogs:', error)
    return []
  }
}

// Save all blogs
export function saveBlogs(blogs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs))
}
