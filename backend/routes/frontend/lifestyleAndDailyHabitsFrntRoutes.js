const express = require("express");
const multer = require("multer");
const upload = multer();
const {
  createLifestyleAndDailyHabits,
  getLifestyleAndDailyHabitsById,
  updateLifestyleAndDailyHabits,
} = require("../../controllers/frontend/lifestyleAndDailyHabitsFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser,upload.none(), createLifestyleAndDailyHabits);
router.get("/:userId", authMiddleware, isUser, upload.none(),getLifestyleAndDailyHabitsById);
router.put("/:id", authMiddleware, isUser, upload.none(),updateLifestyleAndDailyHabits);

module.exports = router;
