const express = require("express");

const {
  getAllState,
  getStatesByCountryId,
} = require("../../controllers/frontend/stateFrntCtrl");
const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.get("/",getAllState);
router.get("/:countryId",  getStatesByCountryId);

module.exports = router;
