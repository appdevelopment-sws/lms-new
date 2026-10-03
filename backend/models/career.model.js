const mongoose = require("mongoose");

const careerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    position: {
      type: String,
      required: [true, "Position is required"],
      trim: true,
    },
    experience: {
      type: String,
      trim: true,
      default: "Fresher",
    },
    qualification: {
      type: String,
      trim: true,
    },
    message: {
      type: String,
      trim: true,
    },
    resume: {
      type: String,
      required: [true, "Resume file is required"],
    },
    resumeOriginalName: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "reviewed", "shortlisted", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Career", careerSchema);
