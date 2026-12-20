
const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");

const Blog = require("../models/blog");
const authMiddleware = require("../middleware/authMiddleware");
const cloudinary = require("../config/cloudinary");

const router = express.Router();

// Multer configuration
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  }
});

// Upload image to Cloudinary
const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "anublog",
        resource_type: "image"
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );

    stream.end(fileBuffer);
  });
};

// Extract Cloudinary public ID from image URL.
// Returns null for Base64 or non-Cloudinary images.
const getCloudinaryPublicId = (imageUrl) => {
  try {
    const url = new URL(imageUrl);

    if (
      url.hostname !== "res.cloudinary.com" ||
      !url.pathname.includes("/image/upload/")
    ) {
      return null;
    }

    const parts = url.pathname.split("/image/upload/")[1].split("/");

    // Remove version segment, such as v1234567890
    const versionIndex = parts.findIndex((part) =>
      /^v\d+$/.test(part)
    );

    if (versionIndex !== -1) {
      parts.splice(versionIndex, 1);
    }

    // Remove file extension
    const lastIndex = parts.length - 1;
    parts[lastIndex] = parts[lastIndex].replace(/\.[^/.]+$/, "");

    return decodeURIComponent(parts.join("/"));
  } catch (error) {
    return null;
  }
};

// Delete image from Cloudinary
const deleteCloudinaryImage = async (imageUrl) => {
  const publicId = getCloudinaryPublicId(imageUrl);

  if (!publicId) {
    return;
  }

  try {
    await cloudinary.uploader.destroy(publicId, {
      resource_type: "image"
    });

    console.log("Cloudinary image cleanup completed:", publicId);
  } catch (error) {
    console.error("Cloudinary image cleanup error:", error.message);
  }
};

// Get all blogs (Public)
router.get("/", async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch blogs" });
  }
});

// Get single blog (Public)
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid blog ID" });
    }

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch blog" });
  }
});

// Create blog (Admin only)
router.post("/", authMiddleware, upload.single("image"), async (req, res) => {
  let uploadedImage = null;

  try {
    const { title, content } = req.body || {};

    if (!title?.trim() || !content?.trim() || !req.file) {
      return res.status(400).json({
        message: "Title, content and image are required"
      });
    }

    uploadedImage = await uploadToCloudinary(req.file.buffer);

    const blog = await Blog.create({
      title: title.trim(),
      content: content.trim(),
      image: uploadedImage.secure_url
    });

    res.status(201).json({
      message: "Blog published successfully",
      blog
    });
  } catch (error) {
    // Clean up uploaded image if database creation fails
    if (uploadedImage?.secure_url) {
      await deleteCloudinaryImage(uploadedImage.secure_url);
    }

    console.error("Create blog error:", error.message);

    res.status(500).json({
      message: "Could not publish blog"
    });
  }
});

// Update blog (Admin only)
router.put("/:id", authMiddleware, upload.single("image"), async (req, res) => {
  let uploadedImage = null;

  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid blog ID" });
    }

    const { title, content } = req.body || {};

    if (!title?.trim() || !content?.trim()) {
      return res.status(400).json({
        message: "Title and content are required"
      });
    }

    const existingBlog = await Blog.findById(req.params.id);

    if (!existingBlog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    const oldImage = existingBlog.image;

    const updates = {
      title: title.trim(),
      content: content.trim()
    };

    if (req.file) {
      uploadedImage = await uploadToCloudinary(req.file.buffer);
      updates.image = uploadedImage.secure_url;
    }

    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    // If database update fails, clean up the newly uploaded image
    if (!updatedBlog) {
      if (uploadedImage?.secure_url) {
        await deleteCloudinaryImage(uploadedImage.secure_url);
      }

      return res.status(404).json({ message: "Blog not found" });
    }

    // Delete old image only after successful database update
    if (uploadedImage) {
      await deleteCloudinaryImage(oldImage);
    }

    res.status(200).json({
      message: "Blog updated successfully",
      blog: updatedBlog
    });
  } catch (error) {
    // Clean up new upload if update fails
    if (uploadedImage?.secure_url) {
      await deleteCloudinaryImage(uploadedImage.secure_url);
    }

    console.error("Update blog error:", error.message);

    res.status(500).json({
      message: "Could not update blog"
    });
  }
});

// Delete blog (Admin only)
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid blog ID" });
    }

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    await Blog.findByIdAndDelete(req.params.id);

    // Delete image from Cloudinary after deleting the blog
    await deleteCloudinaryImage(blog.image);

    res.status(200).json({
      message: "Blog deleted successfully"
    });
  } catch (error) {
    console.error("Delete blog error:", error.message);

    res.status(500).json({
      message: "Could not delete blog"
    });
  }
});

module.exports = router;
