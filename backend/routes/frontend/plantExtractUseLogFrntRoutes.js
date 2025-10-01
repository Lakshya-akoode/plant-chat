const express = require("express");

const {
  createPlantExtractUseLog,
  getPlantExtractUseLogById,
  updatePlantExtractUseLog,
} = require("../../controllers/frontend/plantExtractUseLogFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser, createPlantExtractUseLog);
router.get("/:userId", authMiddleware, isUser, getPlantExtractUseLogById);
router.put("/:id", authMiddleware, isUser, updatePlantExtractUseLog);

module.exports = router;
