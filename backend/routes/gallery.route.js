const express = require("express");
const router = express.Router();
const {
  getGalleryItems,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} = require("../controllers/gallery.controller");
const { authenticateToken } = require("../middlewares/user.auth");
const { upload } = require("../helpers/multer");

const galleryUpload = upload.fields([
  { name: "media", maxCount: 1 },
  { name: "thumbnail", maxCount: 1 },
]);

router.get("/", getGalleryItems);
router.post("/", authenticateToken, galleryUpload, createGalleryItem);
router.put("/:id", authenticateToken, galleryUpload, updateGalleryItem);
router.delete("/:id", authenticateToken, deleteGalleryItem);

module.exports = router;
