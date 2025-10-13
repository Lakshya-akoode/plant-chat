const express = require("express");
const router = express.Router();
const {
  getAdminDashboardData,
  getPlantTypePercentages,
  getGenderIdentityPercentages,
} = require("../controllers/adminDashboardCtrl");
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

router.get("/admin", authMiddleware, isAdmin, getAdminDashboardData);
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
