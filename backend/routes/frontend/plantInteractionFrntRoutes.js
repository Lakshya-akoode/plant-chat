const express = require("express");

const multer = require("multer");
const upload = multer();
const {
  createPlantInteraction,
  getPlantInteractionById,
  updatePlantInteraction,
} = require("../../controllers/frontend/plantInteractionFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser,upload.none(),  createPlantInteraction);
router.get("/:userId", authMiddleware, isUser, upload.none(), getPlantInteractionById);
router.put("/:id", authMiddleware, isUser,upload.none(),  updatePlantInteraction);

module.exports = router;
