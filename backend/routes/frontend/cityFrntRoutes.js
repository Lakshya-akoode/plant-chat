const express = require("express");

const {
  getAllCity,
  getcitiesByStateId,
} = require("../../controllers/frontend/cityFrntCtrl");
const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, isUser, getAllCity);
router.get("/:stateId", authMiddleware, isUser, getcitiesByStateId);

module.exports = router;
