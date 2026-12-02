const express = require("express");
const router = express.Router();
const {
  getBanners,
  createBanner,
  updateBanner,
  deleteBanner,
} = require("../controllers/banner.controller");
const { authenticateToken } = require("../middlewares/user.auth");
const { upload } = require("../helpers/multer");

// Public: fetch active banners (or ?all=true for admin)
router.get("/", getBanners);

// Protected: admin banner management
router.post("/", authenticateToken, upload.single("image"), createBanner);
router.put("/:id", authenticateToken, upload.single("image"), updateBanner);
router.delete("/:id", authenticateToken, deleteBanner);

module.exports = router;
