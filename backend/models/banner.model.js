const mongoose = require("mongoose");

const bannerButtonSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
    openInNewTab: { type: Boolean, default: false },
    variant: {
      type: String,
      enum: ["primary", "secondary", "outline"],
      default: "primary",
    },
  },
  { _id: false }
);

const bannerSchema = new mongoose.Schema(
  {
    title: { type: String, default: "", trim: true },
    subtitle: { type: String, default: "", trim: true },
    badgeText: { type: String, default: "", trim: true },
    imageUrl: { type: String, required: true, trim: true },
    bannerLinkUrl: { type: String, default: "", trim: true },
    buttonPosition: {
      type: String,
      enum: ["bottom-left", "bottom-center", "bottom-right", "center-left"],
      default: "bottom-left",
    },
    buttons: { type: [bannerButtonSchema], default: [] },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    collection: "banners",
  }
);

bannerSchema.index({ isActive: 1, order: 1 });

module.exports = mongoose.model("Banner", bannerSchema);
