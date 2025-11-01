const express = require("express");
const multer = require("multer");

const {
  registerUser,
  verifyEmailOtp,
  resendEmailOtp,
  login,
  logout,
  changePassword,
  verifyPhoneByEmail,
  confirmOtp,
  resendPhoneOtp,
  masterProfileQuestionnaire,
  forgotPassword,
  resetPassword
} = require("../../controllers/frontend/userFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

// Configure multer for handling form data
const upload = multer();

router.post("/register", upload.none(), registerUser);
router.post(
  "/verify-email-otp",
  upload.none(),
  authMiddleware,
  isUser,
  verifyEmailOtp
);
router.post("/resend-email-otp", authMiddleware, isUser, resendEmailOtp);
router.post("/login", upload.none(), login);
router.post("/forgot-password", upload.none(), forgotPassword);
router.post("/reset-password", upload.none(), resetPassword);
router.post(
  "/verify-phone-by-email",
  upload.none(),
  authMiddleware,
  isUser,
  verifyPhoneByEmail
);
router.get("/logout", logout);
router.post("/change-password", upload.none(), authMiddleware, isUser, changePassword);
router.post("/confirm-otp", upload.none(), authMiddleware, isUser, confirmOtp);
router.post("/resend-phone-otp", authMiddleware, isUser, resendPhoneOtp);
router.post("/master-profile-questionnaire", authMiddleware, isUser, masterProfileQuestionnaire);


module.exports = router;
