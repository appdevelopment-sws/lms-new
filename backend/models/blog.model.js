const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Blog title is required"],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    content: {
      type: String,
      required: [true, "Blog content is required"],
    },
    excerpt: {
      type: String,
      trim: true,
      default: "",
    },
    category: {
      type: String,
      default: "Education",
      trim: true,
      index: true,
    },
    thumbnail: {
      type: String,
      default: "/images/blog1.png",
    },
    author: {
      type: String,
      default: "Academic Editorial Team",
      trim: true,
    },
    readTime: {
      type: String,
      default: "5 min read",
    },
    isPublished: {
      type: Boolean,
      default: true,
      index: true,
    },
    views: {
      type: Number,
      default: 0,
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
    collection: "blogs",
  }
);

// Auto-generate slug before saving if not present or modified
blogSchema.pre("validate", function (next) {
  if (this.title && (!this.slug || this.isModified("title"))) {
    let generatedSlug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
    if (!generatedSlug) generatedSlug = `blog-${Date.now()}`;
    this.slug = generatedSlug;
  }
  next();
});

module.exports = mongoose.model("Blog", blogSchema);
