const express = require("express");

const {
  createPlantExtractUseLog,
  getAllPlantExtractUseLog,
  getPlantExtractUseLogById,
  updatePlantExtractUseLog,
  deletePlantExtractUseLog,
} = require("../controllers/plantExtractUseLogCtrl");

const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, createPlantExtractUseLog);
router.get("/", authMiddleware, isAdmin, getAllPlantExtractUseLog);
router.get("/:userId", authMiddleware, isAdmin, getPlantExtractUseLogById);
router.put("/:id", authMiddleware, isAdmin, updatePlantExtractUseLog);
router.delete("/:id", authMiddleware, isAdmin, deletePlantExtractUseLog);

module.exports = router;
