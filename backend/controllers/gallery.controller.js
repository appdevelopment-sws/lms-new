const Gallery = require("../models/gallery.model");

const normalizeMediaPath = (file) => {
  if (!file) return "";
  return `/uploads/${file.filename}`;
};

exports.getGalleryItems = async (req, res) => {
  try {
    const showAll = req.query.all === "true";
    const filter = showAll ? {} : { isActive: true };
    if (req.query.mediaType && ["image", "video"].includes(req.query.mediaType)) {
      filter.mediaType = req.query.mediaType;
    }
    if (req.query.category && req.query.category !== "All") {
      filter.category = req.query.category;
    }

    const items = await Gallery.find(filter).sort({ order: 1, createdAt: -1 });
    return res.status(200).json({ success: true, items });
  } catch (error) {
    console.error("getGalleryItems error:", error);
    return res.status(500).json({ success: false, message: "Failed to fetch gallery items" });
  }
};

exports.createGalleryItem = async (req, res) => {
  try {
    const { title, description, category, mediaType, mediaUrl, thumbnailUrl, order, isActive } =
      req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, message: "Title is required" });
    }

    const uploadedMedia = req.files?.media?.[0];
    const uploadedThumb = req.files?.thumbnail?.[0];

    const finalMediaUrl = uploadedMedia ? normalizeMediaPath(uploadedMedia) : (mediaUrl || "").trim();
    if (!finalMediaUrl) {
      return res.status(400).json({ success: false, message: "Media file or URL is required" });
    }

    let resolvedType = mediaType;
    if (!resolvedType && uploadedMedia) {
      resolvedType = uploadedMedia.mimetype?.startsWith("video/") ? "video" : "image";
    }

    const item = await Gallery.create({
      title: title.trim(),
      description: (description || "").trim(),
      category: (category || "Campus & Events").trim(),
      mediaType: resolvedType === "video" ? "video" : "image",
      mediaUrl: finalMediaUrl,
      thumbnailUrl: uploadedThumb ? normalizeMediaPath(uploadedThumb) : (thumbnailUrl || "").trim(),
      order: Number(order) || 0,
      isActive: isActive === undefined ? true : isActive === "true" || isActive === true,
    });

    return res.status(201).json({ success: true, item, message: "Gallery item added" });
  } catch (error) {
    console.error("createGalleryItem error:", error);
    return res.status(500).json({ success: false, message: "Failed to create gallery item" });
  }
};

exports.updateGalleryItem = async (req, res) => {
  try {
    const { id } = req.params;
    const existing = await Gallery.findById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: "Gallery item not found" });
    }

    const { title, description, category, mediaType, mediaUrl, thumbnailUrl, order, isActive } =
      req.body;

    const uploadedMedia = req.files?.media?.[0];
    const uploadedThumb = req.files?.thumbnail?.[0];

    if (title !== undefined) existing.title = title.trim();
    if (description !== undefined) existing.description = description.trim();
    if (category !== undefined) existing.category = category.trim();
    if (mediaType !== undefined) existing.mediaType = mediaType === "video" ? "video" : "image";
    if (order !== undefined) existing.order = Number(order) || 0;
    if (isActive !== undefined) {
      existing.isActive = isActive === "true" || isActive === true;
    }

    if (uploadedMedia) {
      existing.mediaUrl = normalizeMediaPath(uploadedMedia);
      if (!mediaType) {
        existing.mediaType = uploadedMedia.mimetype?.startsWith("video/") ? "video" : "image";
      }
    } else if (mediaUrl !== undefined && mediaUrl.trim()) {
      existing.mediaUrl = mediaUrl.trim();
    }

    if (uploadedThumb) {
      existing.thumbnailUrl = normalizeMediaPath(uploadedThumb);
    } else if (thumbnailUrl !== undefined) {
      existing.thumbnailUrl = thumbnailUrl.trim();
    }

    await existing.save();
    return res.status(200).json({ success: true, item: existing, message: "Gallery item updated" });
  } catch (error) {
    console.error("updateGalleryItem error:", error);
    return res.status(500).json({ success: false, message: "Failed to update gallery item" });
  }
};

exports.deleteGalleryItem = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Gallery.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Gallery item not found" });
    }
    return res.status(200).json({ success: true, message: "Gallery item deleted" });
  } catch (error) {
    console.error("deleteGalleryItem error:", error);
    return res.status(500).json({ success: false, message: "Failed to delete gallery item" });
  }
};
