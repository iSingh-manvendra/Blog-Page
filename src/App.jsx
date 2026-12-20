
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import AdminLogin from './pages/AdminLogin'
import Home from './pages/Home'
import AllStories from './pages/AllStories'
import BlogDetails from './pages/BlogDetails'
import AdminDashboard from './pages/AdminDashboard'
import CreateBlog from './pages/CreateBlog'
import EditBlog from './pages/EditBlog'

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stories" element={<AllStories />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/create" element={<CreateBlog />} />
        <Route path="/admin/edit/:id" element={<EditBlog />} />
        <Route path="/admin/login" element={<AdminLogin />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App
