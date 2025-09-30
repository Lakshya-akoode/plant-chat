const express = require("express");
const multer = require("multer");

const {
  registerUser,
  verifyEmailOtp,
  login,
  verifyPhoneByEmail,
  confirmOtp,
} = require("../../controllers/frontend/userFrntCtrl");

const router = express.Router();

// Configure multer for handling form data
const upload = multer();

router.post("/register", upload.none(), registerUser);
router.post("/verify-email-otp", upload.none(), verifyEmailOtp);
router.post("/login", upload.none(), login);
router.post("/verify-phone-by-email", upload.none(), verifyPhoneByEmail);
router.post("/confirm-otp", upload.none(), confirmOtp);

module.exports = router;
