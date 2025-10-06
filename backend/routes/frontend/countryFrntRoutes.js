const express = require("express");

const { getAllCountry } = require("../../controllers/frontend/countryFrntCtrl");
const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.get("/", getAllCountry);

module.exports = router;
