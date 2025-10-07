const express = require("express");
const router = express.Router();
const {
  getParentingFamilyLogHistoryByUserId,
} = require("../../controllers/frontend/parentingFamilyLogHistoryFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

router.get(
  "/:userId",
  authMiddleware,
  isUser,
  getParentingFamilyLogHistoryByUserId
);

module.exports = router;
