const express = require("express");
const multer = require("multer");
const upload = multer();
const {
  createPlantExtractUseLog,
  getPlantExtractUseLogById,
  updatePlantExtractUseLog,
} = require("../../controllers/frontend/plantExtractUseLogFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser,upload.none(), createPlantExtractUseLog);
router.get("/:userId", authMiddleware, isUser,upload.none(), getPlantExtractUseLogById);
router.put("/:id", authMiddleware, isUser,upload.none(), updatePlantExtractUseLog);

module.exports = router;
