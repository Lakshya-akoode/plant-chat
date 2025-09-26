const express = require("express");

const {
  createLifestyleAndDailyHabits,
  getLifestyleAndDailyHabitsById,
  updateLifestyleAndDailyHabits,
} = require("../../controllers/frontend/lifestyleAndDailyHabitsFrntCtrl");

const router = express.Router();

router.post("/", createLifestyleAndDailyHabits);
router.get("/:id", getLifestyleAndDailyHabitsById);
router.put("/:id", updateLifestyleAndDailyHabits);

module.exports = router;
