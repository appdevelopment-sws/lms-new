const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    // Online Course Enrollment Fields
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
    },

    enrollment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Enrollment",
    },

    amount: {
      type: Number,
    },

    // Offline / School Student Fee Fields
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
    },

    feeStructure: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "FeeStructure",
    },

    studentFee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "StudentFee",
    },

    academicYear: {
      type: String, // 2025-2026
    },

    installmentName: {
      type: String, // First Term, Second Term
    },

    baseAmount: {
      type: Number,
    },

    lateFeeApplied: {
      type: Number,
      default: 0,
    },

    totalAmountPaid: {
      type: Number,
    },

    currency: {
      type: String,
      default: "INR",
    },

    paymentMethod: {
      type: String,
      enum: ["cash", "upi", "card", "netbanking", "razorpay", "stripe", "free"],
      default: "razorpay",
    },

    transactionId: {
      type: String,
      unique: true,
      sparse: true,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "processing",
        "completed",
        "failed",
        "cancelled",
        "refunded",
      ],
      default: "pending",
    },

    receiptNumber: {
      type: String,
      unique: true,
      sparse: true,
    },

    metadata: {
      type: Map,
      of: mongoose.Schema.Types.Mixed,
    },

    refund: {
      amount: Number,
      reason: String,
      refundedAt: Date,
      refundTransactionId: String,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for performance
paymentSchema.index({ student: 1, status: 1 }, { sparse: true });
paymentSchema.index({ user: 1, status: 1 }, { sparse: true });
paymentSchema.index({ course: 1, status: 1 }, { sparse: true });
paymentSchema.index({ academicYear: 1 }, { sparse: true });
paymentSchema.index({ transactionId: 1 }, { sparse: true });

const Payment = mongoose.model("Payment", paymentSchema);
module.exports = Payment;