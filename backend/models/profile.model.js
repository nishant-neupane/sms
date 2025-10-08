const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  subject: { type: String, trim: true },
  body: { type: String, trim: true },
  sent_at: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ["pending", "sent", "failed"],
    default: "pending",
  },
});

const profileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    full_name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
    },
    contact_number: {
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
    isVerified: {
      type: Boolean,
      default: false, // track if the user/profile is verified
    },
    // Messaging-related fields
    messages: [messageSchema], // stores messages sent to this user
    tags: { type: [String], default: [] }, // for segmentation (e.g., "developer", "frontend", "NYC")
    subscribed: { type: Boolean, default: true }, // if user wants to receive bulk messages
  },
  {
    timestamps: true,
  }
);

profileSchema.pre("validate", async function (next) {
  if (!this.full_name && this.user) {
    const User = mongoose.model("User");
    const user = await User.findById(this.user);
    if (user && user.name) {
      this.full_name = user.name;
    }
  }
  next();
});

module.exports = mongoose.model("Profile", profileSchema);
