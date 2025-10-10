const express = require("express");
const router = express.Router();
const {
  getTotalSurveys,
  getTotalSurveysCompleted,
  getPlantTypePercentages,
  getGenderIdentityPercentages,
} = require("../controllers/adminDashboardCtrl");
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

router.get("/total", authMiddleware, isAdmin, getTotalSurveys);
router.get(
  "/total-completed",
  authMiddleware,
  isAdmin,
  getTotalSurveysCompleted
);
router.get(
  "/plant-types-percentage",
  authMiddleware,
  isAdmin,
  getPlantTypePercentages
);
router.get(
  "/gender-types-percentage",
  authMiddleware,
  isAdmin,
  getGenderIdentityPercentages
);

module.exports = router;
