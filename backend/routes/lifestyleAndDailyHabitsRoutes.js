const express = require("express");
const multer = require("multer");

const {
  createLifestyleAndDailyHabits,
  getAllLifestyleAndDailyHabits,
  getLifestyleAndDailyHabitsById,
  updateLifestyleAndDailyHabits,
  deleteLifestyleAndDailyHabits,
} = require("../controllers/lifestyleAndDailyHabitsCtrl");

const upload = multer();
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, upload.none(), createLifestyleAndDailyHabits);
router.get("/", authMiddleware, isAdmin, getAllLifestyleAndDailyHabits);
router.get("/:userId", authMiddleware, isAdmin, getLifestyleAndDailyHabitsById);
router.put("/:id", authMiddleware, isAdmin, upload.none(), updateLifestyleAndDailyHabits);
router.delete("/:id", authMiddleware, isAdmin, deleteLifestyleAndDailyHabits);

module.exports = router;
