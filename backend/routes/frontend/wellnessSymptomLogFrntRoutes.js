const express = require("express");

const {
  createWellnessSymptomLog,
  getWellnessSymptomLogById,
  updateWellnessSymptomLog,
} = require("../../controllers/frontend/wellnessSymptomLogFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser, createWellnessSymptomLog);
router.get("/:userId", authMiddleware, isUser, getWellnessSymptomLogById);
router.put("/:id", authMiddleware, isUser, updateWellnessSymptomLog);

module.exports = router;
