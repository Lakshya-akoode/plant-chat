const express = require("express");
const {
  registerUser,
  login,
  adminLogin,
  verifyPhone,
  confirmOtp,
  getAllUsers,
  verifyUserByAdmin,
  verifyPhoneByEmail,
  verifyEmailOtp,
  getUserById,
  updateUser,
  deleteUser,
  logout,
} = require("../controllers/userCtrl");
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

// Public
router.post("/register", registerUser);
router.post("/login", login);
router.post("/admin-login", adminLogin);

// User verification
router.post("/verify-phone", authMiddleware, verifyPhone);
router.post("/verify-phone-by-email", verifyPhoneByEmail);
router.post("/confirm-otp", confirmOtp);
router.post("/confirm-email-otp", verifyEmailOtp);

// Admin
router.get("/", authMiddleware, isAdmin, getAllUsers);
router.get("/logout", logout);
router.get("/:id", authMiddleware, isAdmin, getUserById);
router.patch("/verify-user/:id", authMiddleware, isAdmin, verifyUserByAdmin);
router.put("/:id", authMiddleware, isAdmin, updateUser);
router.delete("/:id", authMiddleware, isAdmin, deleteUser);

module.exports = router;
