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

const router = express.Router();

router.post("/register", registerUser);
router.post("/verify-email-otp", verifyEmailOtp);
router.post("/resend-email-otp", resendEmailOtp);
router.post("/login", login);
router.post("/verify-phone-by-email", verifyPhoneByEmail);
router.post("/confirm-otp", confirmOtp);
router.post("/resend-phone-otp", resendPhoneOtp);

module.exports = router;
