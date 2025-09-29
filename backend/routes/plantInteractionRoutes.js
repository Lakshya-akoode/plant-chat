const express = require("express");

const {
  createPlantInteraction,
  getAllPlantInteraction,
  getPlantInteractionById,
  updatePlantInteraction,
  deletePlantInteraction,
} = require("../controllers/plantInteractionCtrl");

const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, createPlantInteraction);
router.get("/", authMiddleware, isAdmin, getAllPlantInteraction);
router.get("/:userId", authMiddleware, isAdmin, getPlantInteractionById);
router.put("/:id", authMiddleware, isAdmin, updatePlantInteraction);
router.delete("/:id", authMiddleware, isAdmin, deletePlantInteraction);

module.exports = router;
