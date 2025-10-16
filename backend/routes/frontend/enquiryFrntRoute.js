const express = require("express");

const { createEnquiry } = require("../../controllers/frontend/enquiryFrntCtrl");
const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser, createEnquiry);

module.exports = router;
