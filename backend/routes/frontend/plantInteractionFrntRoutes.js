const express = require("express");

const {
  createPlantInteraction,
  getPlantInteractionById,
  updatePlantInteraction,
} = require("../../controllers/frontend/plantInteractionFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser, createPlantInteraction);
router.get("/:userId", authMiddleware, isUser, getPlantInteractionById);
router.put("/:id", authMiddleware, isUser, updatePlantInteraction);

module.exports = router;
