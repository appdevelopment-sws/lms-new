const Career = require("../models/career.model");
const path = require("path");
const fs = require("fs");

/* ===============================
   1️⃣ Apply for Career (Public)
=================================*/
exports.applyCareer = async (req, res) => {
  try {
    const { name, email, phone, position, experience, qualification, message } = req.body;

    if (!name || !email || !phone || !position) {
      return res.status(400).json({
        success: false,
        message: "Name, email, phone, and position are required fields",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload your resume (PDF, DOC, or DOCX)",
      });
    }

    const resumePath = `/uploads/${req.file.filename}`;

    const newApplication = await Career.create({
      name,
      email,
      phone,
      position,
      experience: experience || "Fresher",
      qualification: qualification || "",
      message: message || "",
      resume: resumePath,
      resumeOriginalName: req.file.originalname,
      status: "pending",
    });

    res.status(201).json({
      success: true,
      message: "Application submitted successfully! Our team will review your application.",
      data: newApplication,
    });
  } catch (error) {
    console.error("Apply Career Error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Server Error while submitting application",
    });
  }
};

/* ===============================
   2️⃣ Get All Applications (Admin)
=================================*/
exports.getAllApplications = async (req, res) => {
  try {
    const { search, status } = req.query;
    let query = {};

    if (status && ["pending", "reviewed", "shortlisted", "rejected"].includes(status)) {
      query.status = status;
    }

    if (search && search.trim() !== "") {
      const searchRegex = new RegExp(search.trim(), "i");
      query.$or = [
        { name: searchRegex },
        { email: searchRegex },
        { phone: searchRegex },
        { position: searchRegex },
      ];
    }

    const applications = await Career.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    console.error("Get Applications Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error while fetching applications",
    });
  }
};

/* ===============================
   3️⃣ Get Single Application (Admin)
=================================*/
exports.getApplicationById = async (req, res) => {
  try {
    const application = await Career.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      data: application,
    });
  } catch (error) {
    console.error("Get Application Details Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error while fetching application details",
    });
  }
};

/* ===============================
   4️⃣ Update Application Status (Admin)
=================================*/
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["pending", "reviewed", "shortlisted", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status. Allowed values: pending, reviewed, shortlisted, rejected",
      });
    }

    const updated = await Career.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      message: `Status updated to ${status}`,
      data: updated,
    });
  } catch (error) {
    console.error("Update Application Status Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error while updating status",
    });
  }
};

/* ===============================
   5️⃣ Delete Application (Admin)
=================================*/
exports.deleteApplication = async (req, res) => {
  try {
    const application = await Career.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    // Try deleting resume file from disk if present
    if (application.resume) {
      const fileName = path.basename(application.resume);
      const filePath = path.join(__dirname, "../uploads", fileName);
      if (fs.existsSync(filePath)) {
        try {
          fs.unlinkSync(filePath);
        } catch (unlinkErr) {
          console.warn("Failed to delete resume file from disk:", unlinkErr.message);
        }
      }
    }

    await Career.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    console.error("Delete Application Error:", error);
    res.status(500).json({
      success: false,
      message: "Server Error while deleting application",
    });
  }
};
