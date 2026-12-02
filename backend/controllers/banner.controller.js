const Banner = require("../models/banner.model");

const parseButtons = (rawButtons) => {
  if (!rawButtons) return [];
  if (Array.isArray(rawButtons)) return rawButtons;
  if (typeof rawButtons === "string") {
    try {
      const parsed = JSON.parse(rawButtons);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
};

const sanitizeButtons = (buttons) =>
  parseButtons(buttons)
    .filter((btn) => btn && btn.label && btn.url)
    .map((btn) => ({
      label: String(btn.label).trim(),
      url: String(btn.url).trim(),
      openInNewTab: Boolean(btn.openInNewTab),
      variant: ["primary", "secondary", "outline"].includes(btn.variant)
        ? btn.variant
        : "primary",
    }));

exports.getBanners = async (req, res) => {
  try {
    const showAll = req.query.all === "true";
    const filter = showAll ? {} : { isActive: true };
    const banners = await Banner.find(filter).sort({ order: 1, createdAt: -1 });
    return res.status(200).json({
      success: true,
      banners,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch banners",
      error: error.message,
    });
  }
};

exports.createBanner = async (req, res) => {
  try {
    const {
      title,
      subtitle,
      badgeText,
      order,
      isActive,
      buttons,
      imageUrl,
      buttonPosition,
      bannerLinkUrl,
    } = req.body;
    const uploadedPath = req.file ? `/uploads/${req.file.filename}` : imageUrl;

    if (!uploadedPath) {
      return res.status(400).json({
        success: false,
        message: "Banner image is required",
      });
    }

    const banner = await Banner.create({
      title: title || "",
      subtitle: subtitle || "",
      badgeText: badgeText || "",
      imageUrl: uploadedPath,
      bannerLinkUrl: bannerLinkUrl || "",
      buttonPosition: ["bottom-left", "bottom-center", "bottom-right", "center-left"].includes(buttonPosition)
        ? buttonPosition
        : "bottom-left",
      buttons: sanitizeButtons(buttons),
      order: Number(order) || 0,
      isActive: isActive !== undefined ? isActive === "true" || isActive === true : true,
    });

    return res.status(201).json({
      success: true,
      message: "Banner created successfully",
      banner,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create banner",
      error: error.message,
    });
  }
};

exports.updateBanner = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      subtitle,
      badgeText,
      order,
      isActive,
      buttons,
      imageUrl,
      buttonPosition,
      bannerLinkUrl,
    } = req.body;

    const existing = await Banner.findById(id);
    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Banner not found",
      });
    }

    if (req.file) {
      existing.imageUrl = `/uploads/${req.file.filename}`;
    } else if (imageUrl) {
      existing.imageUrl = imageUrl;
    }

    if (title !== undefined) existing.title = title;
    if (subtitle !== undefined) existing.subtitle = subtitle;
    if (badgeText !== undefined) existing.badgeText = badgeText;
    if (bannerLinkUrl !== undefined) existing.bannerLinkUrl = bannerLinkUrl;
    if (
      buttonPosition !== undefined &&
      ["bottom-left", "bottom-center", "bottom-right", "center-left"].includes(buttonPosition)
    ) {
      existing.buttonPosition = buttonPosition;
    }
    if (order !== undefined) existing.order = Number(order) || 0;
    if (isActive !== undefined) {
      existing.isActive = isActive === "true" || isActive === true;
    }
    if (buttons !== undefined) {
      existing.buttons = sanitizeButtons(buttons);
    }

    await existing.save();

    return res.status(200).json({
      success: true,
      message: "Banner updated successfully",
      banner: existing,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update banner",
      error: error.message,
    });
  }
};

exports.deleteBanner = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Banner.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Banner not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "Banner deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete banner",
      error: error.message,
    });
  }
};
