const express = require("express");
const router = express.Router();
const {
  createBlog,
  getAllBlogs,
  getAdminBlogs,
  getBlogBySlug,
  updateBlog,
  deleteBlog,
} = require("../controllers/blog.controller");
const { authenticateToken } = require("../middlewares/user.auth");
const { upload } = require("../helpers/multer");

// Public routes
router.get("/", getAllBlogs);
router.get("/slug/:slug", getBlogBySlug);

// Admin routes
router.get("/admin/all", authenticateToken, getAdminBlogs);
router.post("/", authenticateToken, upload.single("thumbnail"), createBlog);
router.put("/:id", authenticateToken, upload.single("thumbnail"), updateBlog);
router.delete("/:id", authenticateToken, deleteBlog);

// Single blog fallback
router.get("/:slug", getBlogBySlug);

module.exports = router;
