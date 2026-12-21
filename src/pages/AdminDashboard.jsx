
import API_URL from "../api";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function AdminDashboard() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // Logout admin
    const handleLogout = async () => {
        try {
            const response = await fetch(`${API_URL}/api/auth/logout`, {
                method: "POST",
                credentials: "include",
            });

            if (!response.ok) {
                throw new Error("Logout failed");
            }

            alert("Logged out successfully!");
            navigate("/");
        } catch (error) {
            console.error("Logout error:", error);
            alert("Unable to logout. Please try again.");
        }
    };

    // Fetch blogs from MongoDB
    const fetchBlogs = async () => {
        try {
            const response = await fetch(`${API_URL}/api/blogs`);

            if (!response.ok) {
                throw new Error("Could not fetch blogs");
            }

            const data = await response.json();
            setBlogs(data);
        } catch (error) {
            console.error("Fetch blogs error:", error);
            alert("Unable to load blogs.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    // Delete blog from MongoDB
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this blog?"
        );

        if (!confirmDelete) return;

        try {
            const response = await fetch(`${API_URL}/api/blogs/${id}`, {
                method: "DELETE",
                credentials: "include",
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Could not delete blog");
            }

            setBlogs((previousBlogs) =>
                previousBlogs.filter((blog) => blog._id !== id)
            );

            alert("Blog deleted successfully!");
        } catch (error) {
            console.error("Delete error:", error);
            alert(error.message || "Unable to delete blog.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-8">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">
                            Admin Dashboard
                        </h1>
                        <p className="mt-2 text-gray-500">
                            Manage your AnuBlog website
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <Link
                            to="/"
                            className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-100"
                        >
                            View Website
                        </Link>

                        <button
                            onClick={handleLogout}
                            className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
                        >
                            Logout
                        </button>
                    </div>
                </div>

                {/* Action Cards */}
                <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-3">

                    <Link
                        to="/admin/create"
                        className="group rounded-2xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                    >
                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-3xl text-green-600">
                            +
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">
                            Create
                        </h2>
                        <p className="mt-2 text-gray-500">New blog</p>
                    </Link>

                    <div className="rounded-2xl bg-white p-7 shadow-sm">
                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl text-blue-600">
                            ✎
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">
                            Edit
                        </h2>
                        <p className="mt-2 text-gray-500">Update blog</p>
                    </div>

                    <div className="rounded-2xl bg-white p-7 shadow-sm">
                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-red-100 text-2xl text-red-600">
                            ×
                        </div>
                        <h2 className="text-xl font-bold text-gray-900">
                            Delete
                        </h2>
                        <p className="mt-2 text-gray-500">Remove blog</p>
                    </div>

                </div>

                {/* Manage Stories */}
                <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-6">
                        <div>
                            <h2 className="text-xl font-bold text-gray-900">
                                Manage Stories
                            </h2>
                            <p className="mt-1 text-sm text-gray-500">
                                Manage all your published blogs
                            </p>
                        </div>

                        <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                            {blogs.length} Stories
                        </span>
                    </div>

                    <div className="divide-y divide-gray-100">
                        {loading ? (
                            <p className="p-10 text-center text-gray-500">
                                Loading blogs...
                            </p>
                        ) : blogs.length === 0 ? (
                            <div className="p-10 text-center">
                                <p className="text-gray-500">
                                    No blogs available yet.
                                </p>
                                <Link
                                    to="/admin/create"
                                    className="mt-4 inline-block font-semibold text-green-600"
                                >
                                    + Create your first blog
                                </Link>
                            </div>
                        ) : (
                            blogs.map((blog) => (
                                <div
                                    key={blog._id}
                                    className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
                                >
                                    <div className="flex min-w-0 items-center gap-4">
                                        <img
                                            src={blog.image}
                                            alt={blog.title}
                                            className="h-20 w-20 shrink-0 rounded-xl object-cover"
                                        />

                                        <div className="min-w-0">
                                            <h3 className="font-bold text-gray-900">
                                                {blog.title}
                                            </h3>
                                            <p className="mt-1 text-xs text-gray-400">
                                                {blog.date}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-3">
                                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                            Published
                                        </span>

                                        <Link
                                            to={`/admin/edit/${blog._id}`}
                                            className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-100"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            onClick={() => handleDelete(blog._id)}
                                            className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default AdminDashboard;
