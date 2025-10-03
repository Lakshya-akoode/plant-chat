const express = require("express");

const {
  createLifestyleAndDailyHabits,
  getLifestyleAndDailyHabitsById,
  updateLifestyleAndDailyHabits,
} = require("../../controllers/frontend/lifestyleAndDailyHabitsFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser, createLifestyleAndDailyHabits);
router.get("/:userId", authMiddleware, isUser, getLifestyleAndDailyHabitsById);
router.put("/:id", authMiddleware, isUser, updateLifestyleAndDailyHabits);

module.exports = router;
