const express = require("express");

const {
  createDietNutrition,
  getDietNutritionById,
  updateDietNutrition,
} = require("../../controllers/frontend/dietNutritionFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser, createDietNutrition);
router.get("/:userId", authMiddleware, isUser, getDietNutritionById);
router.put("/:id", authMiddleware, isUser, updateDietNutrition);

module.exports = router;
