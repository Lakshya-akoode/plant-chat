const express = require("express");

const {
  createPlantInteraction,
  getPlantInteractionById,
  updatePlantInteraction,
} = require("../../controllers/frontend/plantInteractionFrntCtrl");

const router = express.Router();

router.post("/", createPlantInteraction);
router.get("/:userId", getPlantInteractionById);
router.put("/:id", updatePlantInteraction);

module.exports = router;
