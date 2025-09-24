const express = require("express");
const {
  registerUser,
  login,
  adminLogin,
  verifyPhone,
  confirmOtp,
  getUsers,
  verifyUserByAdmin,
  verifyPhoneByEmail,
  verifyEmailOtp,
} = require("../controllers/userCtrl");
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

// Public
router.post("/register", registerUser);
router.post("/login", login);
router.post('/admin-login',adminLogin);

// User verification
router.post("/verify-phone", authMiddleware, verifyPhone);
router.post("/verify-phone-by-email", verifyPhoneByEmail);
router.post("/confirm-otp", confirmOtp);
router.post("/confirm-email-otp", verifyEmailOtp);

// Admin
router.get("/", authMiddleware, isAdmin, getUsers);
router.patch("/verify-user/:id", authMiddleware, isAdmin, verifyUserByAdmin);

module.exports = router;
