const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    full_name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    tempEmail: {
      type: String,
      unique: true,
      sparse: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["user", "organization", "admin"],
      default: "user",
    },

    organizationName: {
      type: String,
      trim: true,
    },

    profile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Profile",
      default: null,
    },

    // Removed OTP fields
    isVerified: {
      type: Boolean,
      default: true, // Set to true by default since no OTP verification
    },

    bg_image: {
      type: String,
      trim: true,
    },

    title: {
      type: String,
      trim: true,
    },

    organization: {
      type: String,
      trim: true,
    },

    location: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);
