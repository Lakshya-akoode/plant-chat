const express = require("express");

const {
  createPlantExtractUseLog,
  getPlantExtractUseLogById,
  updatePlantExtractUseLog,
} = require("../../controllers/frontend/plantExtractUseLogFrntCtrl");

const router = express.Router();

router.post("/", createPlantExtractUseLog);
router.get("/:userId", getPlantExtractUseLogById);
router.put("/:id", updatePlantExtractUseLog);

module.exports = router;
