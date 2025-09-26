const express = require("express");
const router = express.Router();

const {
  createLocationHousing,
  getLocationHousingById,
  updateLocationHousing,
} = require("../../controllers/frontend/locationHousingFrntCtrl");

router.post("/", createLocationHousing);
router.get(":id", getLocationHousingById);
router.put("/:id", updateLocationHousing);

module.exports = router;
