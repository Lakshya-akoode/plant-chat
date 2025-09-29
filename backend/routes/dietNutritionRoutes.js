const express = require("express");

const {
  createDietNutrition,
  getAllDietNutrition,
  getDietNutritionById,
  updateDietNutrition,
  deleteDietNutrition,
} = require("../controllers/dietNutritionCtrl");

const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, createDietNutrition);
router.get("/", authMiddleware, isAdmin, getAllDietNutrition);
router.get("/:userId", authMiddleware, isAdmin, getDietNutritionById);
router.put("/:id", authMiddleware, isAdmin, updateDietNutrition);
router.delete("/:id", authMiddleware, isAdmin, deleteDietNutrition);

module.exports = router;
