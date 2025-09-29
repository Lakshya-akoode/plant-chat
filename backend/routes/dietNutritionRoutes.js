const express = require("express");
const multer = require("multer");

const {
  createDietNutrition,
  getAllDietNutrition,
  getDietNutritionById,
  updateDietNutrition,
  deleteDietNutrition,
} = require("../controllers/dietNutritionCtrl");

const upload = multer();
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, upload.none(), createDietNutrition);
router.get("/", authMiddleware, isAdmin, getAllDietNutrition);
router.get("/:userId", authMiddleware, isAdmin, getDietNutritionById);
router.put("/:id", authMiddleware, isAdmin,upload.none(), updateDietNutrition);
router.delete("/:id", authMiddleware, isAdmin, deleteDietNutrition);

module.exports = router;
