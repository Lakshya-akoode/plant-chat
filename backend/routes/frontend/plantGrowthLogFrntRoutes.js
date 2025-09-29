const express = require("express");

const {
  createPlantGrowthLog,
  getPlantGrowthLogById,
  updatePlantGrowthLog,
} = require("../../controllers/frontend/plantGrowthLogFrntCtrl");

const router = express.Router();

router.post("/", createPlantGrowthLog);
router.get("/:userId", getPlantGrowthLogById);
router.put("/:id", updatePlantGrowthLog);

module.exports = router;
