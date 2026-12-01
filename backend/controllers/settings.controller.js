const Setting = require("../models/setting.model");

// Ensure a single settings document exists
async function ensureSettingsDoc() {
  let doc = await Setting.findOne();
  if (!doc) {
    doc = await Setting.create({});
  }
  return doc;
}

// GET /api/settings
const getSettings = async (req, res) => {
  try {
    const doc = await ensureSettingsDoc();
    res.status(200).json({ settings: doc });
  } catch (err) {
    console.error("Error fetching settings:", err);
    res.status(500).json({ message: "Server error while fetching settings" });
  }
};

// PUT /api/settings
const updateSettings = async (req, res) => {
  try {
    const logoFile = req.files?.logo?.[0] || req.file;
    const bannerFiles = req.files?.banners || [];
    // Whitelist fields to avoid arbitrary updates
    const allowed = [
      "platformName",
      "tagline",
      "platformUrl",
      "contactEmail",
      "supportPhone",
      "whatsappNumber",
      "address",
      "heroBanners",
      "announcement",
      "aboutTitle",
      "aboutDescription",
      "aboutVideoUrl",
      "currency",
      "supportedCurrencies",
      "commissionPercent",
      "taxPercent",
      "payoutThreshold",
      "minWithdrawalAmount",
      "defaultLanguage",
      "seo",
      "branding",
      "payments",
      "isActive",
    ];

    const currentDoc = await ensureSettingsDoc();
    const update = {};

    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        try {
          // If value is a JSON string (e.g. from FormData)
          if (typeof req.body[key] === "string" && (req.body[key].startsWith("{") || req.body[key].startsWith("["))) {
            update[key] = JSON.parse(req.body[key]);
          } else {
            update[key] = req.body[key];
          }
        } catch {
          update[key] = req.body[key];
        }
      }
    }

    // Support dot-notation/bracket-notation from multipart/form-data
    if (!update.branding) {
      update.branding = currentDoc.branding ? currentDoc.branding.toObject() : {};
    }
    if (req.body["branding[primaryColor]"]) update.branding.primaryColor = req.body["branding[primaryColor]"];
    if (req.body["branding[secondaryColor]"]) update.branding.secondaryColor = req.body["branding[secondaryColor]"];
    if (req.body["branding[accentColor]"]) update.branding.accentColor = req.body["branding[accentColor]"];

    if (logoFile) {
      update.branding.logoUrl = `/uploads/${logoFile.filename}`;
    }

    if (bannerFiles.length > 0) {
      const existingBanners = Array.isArray(update.heroBanners)
        ? update.heroBanners
        : currentDoc.heroBanners || [];
      const uploadedPaths = bannerFiles.map((f) => `/uploads/${f.filename}`);
      update.heroBanners = [...existingBanners, ...uploadedPaths];
    }

    if (!update.seo) {
      update.seo = currentDoc.seo ? currentDoc.seo.toObject() : {};
    }
    if (req.body["seo[socialLinks][facebook]"]) {
      if (!update.seo.socialLinks) update.seo.socialLinks = {};
      update.seo.socialLinks.facebook = req.body["seo[socialLinks][facebook]"];
    }
    if (req.body["seo[socialLinks][instagram]"]) {
      if (!update.seo.socialLinks) update.seo.socialLinks = {};
      update.seo.socialLinks.instagram = req.body["seo[socialLinks][instagram]"];
    }
    if (req.body["seo[socialLinks][youtube]"]) {
      if (!update.seo.socialLinks) update.seo.socialLinks = {};
      update.seo.socialLinks.youtube = req.body["seo[socialLinks][youtube]"];
    }
    if (req.body["seo[socialLinks][whatsapp]"]) {
      if (!update.seo.socialLinks) update.seo.socialLinks = {};
      update.seo.socialLinks.whatsapp = req.body["seo[socialLinks][whatsapp]"];
    }
    
    const doc = await Setting.findOneAndUpdate({}, update, {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    });

    res.status(200).json({ message: "Settings updated successfully", settings: doc });
  } catch (err) {
    console.error("Error updating settings:", err);
    res.status(400).json({ message: "Error updating settings", error: err.message });
  }
};

module.exports = { getSettings, updateSettings };
