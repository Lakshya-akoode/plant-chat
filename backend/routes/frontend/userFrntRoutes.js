const express = require("express");

const {
  registerUser,
  verifyEmailOtp,
  login,
  verifyPhoneByEmail,
  confirmOtp,
} = require("../../controllers/frontend/userFrntCtrl");

const router = express.Router();

router.post("/register", registerUser);
router.post("/verify-email-otp", verifyEmailOtp);
router.post("/login", login);
router.post("/verify-phone-by-email", verifyPhoneByEmail);
router.post("/confirm-otp", confirmOtp);

module.exports = router;
