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
router.get("/profile", protect, (req, res) => {
  res.json({
    user: {
      id: req.user._id,
      full_name: req.user.full_name,
      email: req.user.email,
      role: req.user.role,
      isVerified: req.user.isVerified,
    },
  });
});
module.exports = router;
