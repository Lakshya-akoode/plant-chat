const express = require("express");

const {
  createDietNutrition,
  getDietNutritionById,
  updateDietNutrition,
} = require("../../controllers/frontend/dietNutritionFrntCtrl");

const router = express.Router();

router.post("/", createDietNutrition);
router.get("/:id", getDietNutritionById);
router.put("/:id", updateDietNutrition);

module.exports = router;
