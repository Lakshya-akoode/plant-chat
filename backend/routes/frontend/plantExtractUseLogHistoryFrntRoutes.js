const express = require("express");
const router = express.Router();
const {
  getPlantExtractUseLogHistoryByUserId,
} = require("../../controllers/frontend/plantExtractUseLogHistoryFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

router.get(
  "/:userId",
  authMiddleware,
  isUser,
  getPlantExtractUseLogHistoryByUserId
);

module.exports = router;
