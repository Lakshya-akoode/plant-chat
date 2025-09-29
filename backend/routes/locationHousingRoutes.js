const express = require("express");
const router = express.Router();

const {
  createLocationHousing,
  getAllLocationHousing,
  getLocationHousingById,
  updateLocationHousing,
  deleteLocationHousing,
} = require("../controllers/locationHousingCtrl");

const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

router.post("/", authMiddleware, isAdmin, createLocationHousing);
router.get("/", authMiddleware, isAdmin, getAllLocationHousing);
router.get("/:userId", authMiddleware, isAdmin, getLocationHousingById);
router.put("/:id", authMiddleware, isAdmin, updateLocationHousing);
router.delete("/:id", authMiddleware, isAdmin, deleteLocationHousing);

module.exports = router;
