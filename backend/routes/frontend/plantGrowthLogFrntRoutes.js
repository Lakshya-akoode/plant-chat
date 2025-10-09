const express = require("express");
const multer = require("multer");
const upload = multer();
const {
  createPlantGrowthLog,
  getPlantGrowthLogById,
  updatePlantGrowthLog,
} = require("../../controllers/frontend/plantGrowthLogFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser,upload.none(),  createPlantGrowthLog);
router.get("/:userId", authMiddleware, isUser,upload.none(),  getPlantGrowthLogById);
router.put("/:id", authMiddleware, isUser,upload.none(),  updatePlantGrowthLog);

module.exports = router;
