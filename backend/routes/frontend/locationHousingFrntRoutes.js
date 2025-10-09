const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = multer();
const {
  createLocationHousing,
  getLocationHousingById,
  updateLocationHousing,
} = require("../../controllers/frontend/locationHousingFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

router.post("/", authMiddleware, isUser,upload.none(), createLocationHousing);
router.get("/:userId", authMiddleware, isUser,upload.none(), getLocationHousingById);
router.put("/:id", authMiddleware, isUser, upload.none(),updateLocationHousing);

module.exports = router;
