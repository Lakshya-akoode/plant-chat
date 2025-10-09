const express = require("express");
const multer = require("multer");
const upload = multer();
const {
  createWellnessSymptomLog,
  getWellnessSymptomLogById,
  updateWellnessSymptomLog,
} = require("../../controllers/frontend/wellnessSymptomLogFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser,upload.none(),  createWellnessSymptomLog);
router.get("/:userId", authMiddleware, isUser,upload.none(),  getWellnessSymptomLogById);
router.put("/:id", authMiddleware, isUser,upload.none(),  updateWellnessSymptomLog);

module.exports = router;
