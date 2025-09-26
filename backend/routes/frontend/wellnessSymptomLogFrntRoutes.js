const express = require("express");

const {
  createWellnessSymptomLog,
  getWellnessSymptomLogById,
  updateWellnessSymptomLog,
} = require("../../controllers/frontend/wellnessSymptomLogFrntCtrl");

const router = express.Router();

router.post("/", createWellnessSymptomLog);
router.get("/:id", getWellnessSymptomLogById);
router.put("/:id", updateWellnessSymptomLog);

module.exports = router;
