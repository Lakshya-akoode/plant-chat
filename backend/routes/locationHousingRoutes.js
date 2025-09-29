const express = require("express");
const multer = require("multer");
const router = express.Router();

const {
  createLocationHousing,
  getAllLocationHousing,
  getLocationHousingById,
  updateLocationHousing,
  deleteLocationHousing,
} = require("../controllers/locationHousingCtrl");
const upload = multer();
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

router.post("/", authMiddleware, isAdmin, upload.none(),createLocationHousing);
router.get("/", authMiddleware, isAdmin, getAllLocationHousing);
router.get("/:id", authMiddleware, isAdmin, getLocationHousingById);
router.put("/:id", authMiddleware, isAdmin,upload.none(), updateLocationHousing);
router.delete("/:id", authMiddleware, isAdmin, deleteLocationHousing);

module.exports = router;
