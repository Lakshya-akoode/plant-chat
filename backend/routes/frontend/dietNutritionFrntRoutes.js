const express = require("express");
const multer = require("multer");
const upload = multer();
const {
  createDietNutrition,
  getDietNutritionById,
  updateDietNutrition,
} = require("../../controllers/frontend/dietNutritionFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser,upload.none(),  createDietNutrition);
router.get("/:userId", authMiddleware, isUser,upload.none(), getDietNutritionById);
router.put("/:id", authMiddleware, isUser,upload.none(), updateDietNutrition);

module.exports = router;
