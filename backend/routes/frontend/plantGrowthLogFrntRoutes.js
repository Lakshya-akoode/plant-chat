const express = require("express");

const {
  createPlantGrowthLog,
  getPlantGrowthLogById,
  updatePlantGrowthLog,
} = require("../../controllers/frontend/plantGrowthLogFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser, createPlantGrowthLog);
router.get("/:userId", authMiddleware, isUser, getPlantGrowthLogById);
router.put("/:id", authMiddleware, isUser, updatePlantGrowthLog);

module.exports = router;
