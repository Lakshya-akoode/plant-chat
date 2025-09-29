const express = require("express");
const multer = require("multer");

const {
  createPlantInteractionForm,
  getAllPlantInteractionForm,
  getPlantInteractionFormById,
  updatePlantInteractionForm,
  deletePlantInteractionForm,
} = require("../controllers/plantInteractionFormCtrl");

const upload = multer();
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, upload.none(), createPlantInteractionForm);
router.get("/", authMiddleware, isAdmin, getAllPlantInteractionForm);
router.get("/:id", authMiddleware, isAdmin, getPlantInteractionFormById);
router.put("/:id", authMiddleware, isAdmin, upload.none(), updatePlantInteractionForm);
router.delete("/:id", authMiddleware, isAdmin, deletePlantInteractionForm);

module.exports = router;


