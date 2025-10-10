const express = require("express");
const router = express.Router();
const {
  getDietLogHistoryByUserId,
} = require("../../controllers/frontend/dietLogHistoryFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

router.get("/:userId", authMiddleware, isUser, getDietLogHistoryByUserId);

module.exports = router;
