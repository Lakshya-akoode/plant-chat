const express = require("express");
const router = express.Router();
const {
  getPlantGrowthLogHistoryByUserId,
} = require("../../controllers/frontend/plantGrowthLogHistoryFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

router.get("/:userId", authMiddleware, isUser, getPlantGrowthLogHistoryByUserId);

module.exports = router;