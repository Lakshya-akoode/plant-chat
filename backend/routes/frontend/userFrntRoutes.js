const express = require("express");

const {
  registerUser,
  verifyEmailOtp,
  resendEmailOtp,
  login,
  verifyPhoneByEmail,
  confirmOtp,
  resendPhoneOtp,
} = require("../../controllers/frontend/userFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/verify-email-otp", authMiddleware, isUser, verifyEmailOtp);
router.post("/resend-email-otp", authMiddleware, isUser, resendEmailOtp);
router.post("/login", login);
router.post(
  "/verify-phone-by-email",
  authMiddleware,
  isUser,
  verifyPhoneByEmail
);
router.post("/confirm-otp", authMiddleware, isUser, confirmOtp);
router.post("/resend-phone-otp", authMiddleware, isUser, resendPhoneOtp);

module.exports = router;
