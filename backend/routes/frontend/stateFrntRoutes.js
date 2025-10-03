const express = require("express");

const {
  getAllState,
  getStatesByCountryId,
} = require("../../controllers/frontend/stateFrntCtrl");
const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, isUser, getAllState);
router.get("/:countryId", authMiddleware, isUser, getStatesByCountryId);

module.exports = router;
