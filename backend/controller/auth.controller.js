const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const Profile = require("../models/profile.model");

const JWT_SECRET = process.env.JWT_SECRET;

exports.signup = async (req, res) => {
  try {
    const { full_name, email, password, role, organizationName } = req.body;

    if (!full_name || !email || !password || !role) {
      return res
        .status(400)
        .json({ status: 400, message: "Missing required fields" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(409)
        .json({ status: 409, message: "Email already in use" });
    }

    // Validate role against enum values
    const validRoles = ["user", "organization", "admin"];
    if (!validRoles.includes(role)) {
      return res.status(400).json({
        status: 400,
        message: "Invalid role. Must be one of: user, organization, admin",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user (automatically verified without OTP)
    const user = await User.create({
      full_name,
      email,
      password: hashedPassword,
      role,
      organizationName: role === "organization" ? organizationName : full_name,
      isVerified: true, // Direct verification without OTP
    });

    // Create profile
    const profile = await Profile.create({
      user: user._id,
      full_name: full_name,
      contact_number: "",
      resume_url: "",
      profile_picture: "",
      skills: [],
      experience: "",
      education: "",
    });

    // Link profile to user
    user.profile = profile._id;
    await user.save();

    // Generate JWT token
    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: "7d",
    });

    // Set cookies
    const cookieOptions = {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    };

    res.cookie("token", token, cookieOptions);
    res.cookie("role", user.role, { ...cookieOptions, httpOnly: false });
    res.cookie("user_id", user._id.toString(), {
      ...cookieOptions,
      httpOnly: false,
    });
    res.cookie("full_name", user.full_name, {
      ...cookieOptions,
      httpOnly: false,
    });

    return res.status(201).json({
      status: 201,
      message: "User registered successfully",
      user: {
        id: user._id,
        full_name: user.full_name,
        email: user.email,
        role: user.role,
        organizationName: user.organizationName,
      },
    });
  } catch (err) {
    console.error("Signup error:", err);

    // Handle mongoose validation errors
    if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map((error) => error.message);
      return res.status(400).json({
        status: 400,
        message: "Validation error",
        errors,
      });
    }

    return res
      .status(500)
      .json({ status: 500, message: "Server error during signup" });
  }
};

// LOGIN (updated to remove OTP verification check)
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ status: 404, message: "User not found" });
    }

    // Removed OTP verification check since we're not using OTP anymore

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ status: 401, message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: "7d",
    });

    const cookieOptions = {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    };

    // Set cookies
    res.cookie("token", token, cookieOptions);
    res.cookie("role", user.role, { ...cookieOptions, httpOnly: false });
    res.cookie("user_id", user._id.toString(), {
      ...cookieOptions,
      httpOnly: false,
    });
    res.cookie("full_name", user.full_name, {
      ...cookieOptions,
      httpOnly: false,
    });
    res.cookie("email", user.email, { ...cookieOptions, httpOnly: false });

    return res.status(200).json({
      status: 200,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.full_name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    return res
      .status(500)
      .json({ status: 500, message: "Server error during login" });
  }
};

// Remove OTP verification endpoints since we're not using OTP

exports.logout = async (req, res) => {
  res.clearCookie("token");
  res.clearCookie("role");
  res.clearCookie("user_id");
  res.clearCookie("full_name");
  res.clearCookie("email");

  return res
    .status(200)
    .json({ status: 200, message: "Logged out successfully" });
};

exports.changePassword = async (req, res) => {
  try {
    const userId = req.user.id;
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword || newPassword.length < 8) {
      return res
        .status(400)
        .json({ status: 400, message: "Invalid input data" });
    }

    const user = await User.findById(userId);
    if (!user)
      return res.status(404).json({ status: 404, message: "User not found" });

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ status: 401, message: "Old password is incorrect" });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    return res
      .status(200)
      .json({ status: 200, message: "Password updated successfully" });
  } catch (err) {
    console.error("Change password error:", err);
    return res
      .status(500)
      .json({ message: "Server error while changing password" });
  }
};
