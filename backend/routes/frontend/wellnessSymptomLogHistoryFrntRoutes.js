const express = require("express");
const router = express.Router();
const {
  getWellnessSymptomLogHistoryByUserId,
} = require("../../controllers/frontend/wellnessSymptomLogHistoryFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

router.get(
  "/:userId",
  authMiddleware,
  isUser,
  getWellnessSymptomLogHistoryByUserId
);

module.exports = router;
