const express = require("express");

const {
  getAllCity,
  getcitiesByStateId,
} = require("../../controllers/frontend/cityFrntCtrl");
const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.get("/", getAllCity);
router.get("/:stateId",  getcitiesByStateId);

module.exports = router;
