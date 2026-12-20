
const mongoose = require("mongoose");

const blogLikeSchema = new mongoose.Schema(
  {
    blogId: {
      type: String,
      required: true
    },
    visitorId: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

// One like per visitor per blog
blogLikeSchema.index(
  { blogId: 1, visitorId: 1 },
  { unique: true }
);

module.exports = mongoose.model("BlogLike", blogLikeSchema);
