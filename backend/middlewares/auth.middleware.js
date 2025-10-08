const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

exports.protect = async (req, res, next) => {
  let token = null;

  // Check Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  // Check CSRF token header
  if (!token && req.headers["x-csrftoken"]) {
    token = req.headers["x-csrftoken"];
  }

  // Check cookie
  if (!token && req.cookies && req.cookies.token) {
    token = req.cookies.token;
  }

  if (!token || typeof token !== "string") {
    return res.status(401).json({
      status: 401,
      message: "Not authorized: Token missing or malformed",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Populate profile to get verification status
    req.user = await User.findById(decoded.id)
      .select("-password")
      .populate("profile");

    if (!req.user) {
      return res.status(401).json({
        status: 401,
        message: "User not found",
      });
    }

    // Add profile verification status to req.user
    req.user.isVerified = req.user.profile?.isVerified || false;

    next();
  } catch (err) {
    console.error("JWT auth error:", err);
    return res.status(401).json({
      status: 401,
      message: "Invalid or expired token",
    });
  }
};

exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        status: 403,
        message: "Forbidden: Insufficient permissions",
      });
    }
    next();
  };
};

// Optional: Middleware to require verified users
exports.requireVerification = (req, res, next) => {
  if (!req.user.isVerified) {
    return res.status(403).json({
      status: 403,
      message: "Forbidden: Account verification required",
    });
  }
  next();
};

// Combined middleware for role and verification
exports.authorizeAndVerify = (...roles) => {
  return [
    exports.protect,
    exports.authorize(...roles),
    exports.requireVerification,
  ];
};
