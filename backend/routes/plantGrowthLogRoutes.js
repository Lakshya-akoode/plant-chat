const express = require("express");

const {
  createPlantGrowthLog,
  getAllPlantGrowthLog,
  getPlantGrowthLogById,
  updatePlantGrowthLog,
  deletePlantGrowthLog,
} = require("../controllers/plantGrowthLogCtrl");

const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, createPlantGrowthLog);
router.get("/", authMiddleware, isAdmin, getAllPlantGrowthLog);
router.get("/:userId", authMiddleware, isAdmin, getPlantGrowthLogById);
router.put("/:id", authMiddleware, isAdmin, updatePlantGrowthLog);
router.delete("/:id", authMiddleware, isAdmin, deletePlantGrowthLog);

module.exports = router;
