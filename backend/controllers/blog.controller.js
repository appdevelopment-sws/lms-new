const Blog = require("../models/blog.model");

// 1. Create a new Blog (Admin)
exports.createBlog = async (req, res) => {
  try {
    const { title, content, excerpt, category, author, readTime, isPublished, tags } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required",
      });
    }

    let thumbnail = req.body.thumbnail || "/images/blog1.png";
    if (req.file) {
      thumbnail = `/uploads/${req.file.filename}`;
    }

    let parsedTags = [];
    if (tags) {
      if (Array.isArray(tags)) parsedTags = tags;
      else if (typeof tags === "string") {
        try {
          parsedTags = JSON.parse(tags);
        } catch {
          parsedTags = tags.split(",").map((t) => t.trim());
        }
      }
    }

    const blog = await Blog.create({
      title,
      content,
      excerpt: excerpt || content.substring(0, 160).replace(/<[^>]*>?/gm, "") + "...",
      category: category || "Education",
      author: author || "Academic Editorial Team",
      readTime: readTime || "5 min read",
      thumbnail,
      isPublished: isPublished !== undefined ? isPublished === "true" || isPublished === true : true,
      tags: parsedTags,
    });

    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      blog,
    });
  } catch (error) {
    console.error("Create Blog Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while creating blog",
      error: error.message,
    });
  }
};

// 2. Get All Published Blogs (Public with search, filter, pagination)
exports.getAllBlogs = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = { isPublished: true };

    if (req.query.category && req.query.category !== "all") {
      filter.category = req.query.category;
    }

    if (req.query.search) {
      filter.$or = [
        { title: { $regex: req.query.search, $options: "i" } },
        { excerpt: { $regex: req.query.search, $options: "i" } },
      ];
    }

    const [blogs, total] = await Promise.all([
      Blog.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Blog.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      blogs,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get All Blogs Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching blogs",
      error: error.message,
    });
  }
};

// 3. Get All Blogs for Admin (Includes Drafts)
exports.getAdminBlogs = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.search) {
      filter.$or = [
        { title: { $regex: req.query.search, $options: "i" } },
        { excerpt: { $regex: req.query.search, $options: "i" } },
      ];
    }

    const [blogs, total] = await Promise.all([
      Blog.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Blog.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      blogs,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get Admin Blogs Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching admin blogs",
      error: error.message,
    });
  }
};

// 4. Get Blog by Slug or ID
exports.getBlogBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    let blog = await Blog.findOne({ slug });

    if (!blog && slug.match(/^[0-9a-fA-F]{24}$/)) {
      blog = await Blog.findById(slug);
    }

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found",
      });
    }

    // Increment view count
    blog.views = (blog.views || 0) + 1;
    await blog.save();

    res.status(200).json({
      success: true,
      blog,
    });
  } catch (error) {
    console.error("Get Blog By Slug Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching blog",
      error: error.message,
    });
  }
};

// 5. Update Blog (Admin)
exports.updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    if (req.file) {
      updateData.thumbnail = `/uploads/${req.file.filename}`;
    }

    if (updateData.isPublished !== undefined) {
      updateData.isPublished = updateData.isPublished === "true" || updateData.isPublished === true;
    }

    if (updateData.tags && typeof updateData.tags === "string") {
      try {
        updateData.tags = JSON.parse(updateData.tags);
      } catch {
        updateData.tags = updateData.tags.split(",").map((t) => t.trim());
      }
    }

    const blog = await Blog.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      blog,
    });
  } catch (error) {
    console.error("Update Blog Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while updating blog",
      error: error.message,
    });
  }
};

// 6. Delete Blog (Admin)
exports.deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await Blog.findByIdAndDelete(id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog deleted successfully",
    });
  } catch (error) {
    console.error("Delete Blog Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while deleting blog",
      error: error.message,
    });
  }
};
