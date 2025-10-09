const express = require("express");
const router = express.Router();
const {
  getTotalSurveys,
  getTotalSurveysCompleted,
} = require("../controllers/adminDashboardCtrl");
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

router.get("/total", authMiddleware, isAdmin, getTotalSurveys);
router.get("/total-completed", authMiddleware, isAdmin, getTotalSurveysCompleted);

module.exports = router;
