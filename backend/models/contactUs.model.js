const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    subject: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      enum: ["contact", "callback"],
      default: "contact",
      index: true,
    },

    program: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: ["pending", "contacted", "resolved"],
      default: "pending",
      index: true,
    },

    notes: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

contactSchema.index({ type: 1, status: 1, createdAt: -1 });

module.exports = mongoose.model("Contact", contactSchema);