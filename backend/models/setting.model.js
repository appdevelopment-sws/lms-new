const mongoose = require("mongoose");

const currencySchema = new mongoose.Schema(
  {
    code: { type: String, default: "USD" }, // e.g., USD, INR
    symbol: { type: String, default: "$" }, // e.g., $, ₹
    name: { type: String, default: "US Dollar" },
    position: { type: String, enum: ["prefix", "suffix"], default: "prefix" },
    thousandSeparator: { type: String, default: "," },
    decimalSeparator: { type: String, default: "." },
    decimals: { type: Number, default: 2 },
  },
  { _id: false }
);

const brandingSchema = new mongoose.Schema(
  {
    logoUrl: { type: String, default: "" },
    faviconUrl: { type: String, default: "" },
    primaryColor: { type: String, default: "#0D133D" },
    secondaryColor: { type: String, default: "#F59E0B" },
    accentColor: { type: String, default: "#7C3AED" },
  },
  { _id: false }
);

const seoSchema = new mongoose.Schema(
  {
    metaTitle: { type: String, default: "Pramil Academy" },
    metaDescription: {
      type: String,
      default: "Premier institution for higher education and competitive excellence",
    },
    metaKeywords: { type: [String], default: [] },
    socialLinks: {
      facebook: { type: String, default: "" },
      twitter: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      instagram: { type: String, default: "" },
      youtube: { type: String, default: "" },
      whatsapp: { type: String, default: "" },
    },
  },
  { _id: false }
);

const paymentSchema = new mongoose.Schema(
  {
    stripeEnabled: { type: Boolean, default: false },
    paypalEnabled: { type: Boolean, default: false },
    razorpayEnabled: { type: Boolean, default: false },
  },
  { _id: false }
);

const settingSchema = new mongoose.Schema(
  {
    platformName: { type: String, default: "Pramil Academy" },
    tagline: { type: String, default: "AICTE Approved · Premier Higher Education & Competitive Institution" },
    platformUrl: { type: String, default: "" },

    contactEmail: { type: String, default: "Info@startupwebsupport.com" },
    supportPhone: { type: String, default: "+91 7479499718" },
    whatsappNumber: { type: String, default: "+91 9155578520" },
    address: { type: String, default: "3rd Floor, Parvati Tower, Phulwari Rd, Jagdeo Path, Patna, Bihar 800014" },

    heroBanners: { type: [String], default: [] },

    announcement: { type: String, default: "Admissions Open for Academic Session 2026-27 | Register Online Now" },
    aboutTitle: { type: String, default: "About Our Institution" },
    aboutDescription: { 
      type: String, 
      default: "Established as the best college for professional and regular degree courses in Management, Information Technology, Pre-Medical and Engineering. We are committed to providing world-class education, top-tier campus placements, modern labs, and 1:15 personalized faculty mentorship." 
    },
    aboutVideoUrl: { type: String, default: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" },

    currency: { type: currencySchema, default: () => ({}) },
    supportedCurrencies: { type: [String], default: ["USD", "EUR", "INR"] },

    commissionPercent: { type: Number, default: 15 }, // platform commission on sales
    taxPercent: { type: Number, default: 0 }, // GST/VAT etc.
    payoutThreshold: { type: Number, default: 50 }, // minimum amount for instructor payout
    minWithdrawalAmount: { type: Number, default: 10 },

    defaultLanguage: { type: String, default: "en" },

    seo: { type: seoSchema, default: () => ({}) },
    branding: { type: brandingSchema, default: () => ({}) },

    payments: { type: paymentSchema, default: () => ({}) },

    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    collection: "settings",
  }
);

module.exports = mongoose.model("Setting", settingSchema);
