const express = require("express");
const router = express.Router();
const {
  getLifestyleActivityLogHistoryByUserId,
} = require("../../controllers/frontend/lifestyleActivityLogHistoryFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

router.get(
  "/:userId",
  authMiddleware,
  isUser,
  getLifestyleActivityLogHistoryByUserId
);

module.exports = router;
