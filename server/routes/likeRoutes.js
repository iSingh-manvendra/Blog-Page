
const express = require("express");
const BlogLike = require("../models/BlogLike");

const router = express.Router();

// Get like count and visitor's like status
router.get("/:blogId", async (req, res) => {
  try {
    const { blogId } = req.params;
    const visitorId = req.get("x-visitor-id");

    if (!visitorId) {
      return res.status(400).json({
        message: "Visitor ID is required"
      });
    }

    const [likes, userLike] = await Promise.all([
      BlogLike.countDocuments({ blogId }),
      BlogLike.exists({ blogId, visitorId })
    ]);

    res.json({
      likes,
      liked: Boolean(userLike)
    });
  } catch (error) {
    res.status(500).json({
      message: "Could not fetch likes"
    });
  }
});

// Like a blog
router.post("/:blogId", async (req, res) => {
  try {
    const { blogId } = req.params;
    const visitorId = req.get("x-visitor-id");

    if (!visitorId) {
      return res.status(400).json({
        message: "Visitor ID is required"
      });
    }

    await BlogLike.updateOne(
      { blogId, visitorId },
      { $setOnInsert: { blogId, visitorId } },
      { upsert: true }
    );

    const likes = await BlogLike.countDocuments({ blogId });

    res.json({ likes, liked: true });
  } catch (error) {
    res.status(500).json({
      message: "Could not like blog"
    });
  }
});

// Unlike a blog
router.delete("/:blogId", async (req, res) => {
  try {
    const { blogId } = req.params;
    const visitorId = req.get("x-visitor-id");

    if (!visitorId) {
      return res.status(400).json({
        message: "Visitor ID is required"
      });
    }

    await BlogLike.deleteOne({ blogId, visitorId });

    const likes = await BlogLike.countDocuments({ blogId });

    res.json({ likes, liked: false });
  } catch (error) {
    res.status(500).json({
      message: "Could not unlike blog"
    });
  }
});

module.exports = router;
