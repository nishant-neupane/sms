const express = require("express");
const router = express.Router();
const {
  signup,
  login,
  logout,
  changePassword,
} = require("../controller/auth.controller");

const { protect } = require("../middlewares/auth.middleware");

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.post("/change-password", protect, changePassword);
// Remove OTP-related routes since we're not using OTP anymore

module.exports = router;
