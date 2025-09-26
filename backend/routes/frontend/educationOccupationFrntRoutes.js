const express = require("express");

const {
  createEducationOccupation,
  getEducationOccupationById,
  updateEducationOccupation,
} = require("../../controllers/frontend/educationOccupationFrntCtrl");

const router = express.Router();

router.post("/", createEducationOccupation);
router.get("/:userId", getEducationOccupationById);
router.put("/:id", updateEducationOccupation);

module.exports = router;
