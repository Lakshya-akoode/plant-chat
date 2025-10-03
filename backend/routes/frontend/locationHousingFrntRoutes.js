const express = require("express");
const router = express.Router();

const {
  createLocationHousing,
  getLocationHousingById,
  updateLocationHousing,
} = require("../../controllers/frontend/locationHousingFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

router.post("/", authMiddleware, isUser, createLocationHousing);
router.get("/:userId", authMiddleware, isUser, getLocationHousingById);
router.put("/:id", authMiddleware, isUser, updateLocationHousing);

module.exports = router;
