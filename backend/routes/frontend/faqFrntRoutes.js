const express = require("express");
const { getAllFaqs } = require("../../controllers/frontend/faqFrntCtrl");
const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");
const router = express.Router();

router.get("/", authMiddleware, isUser, getAllFaqs);

module.exports = router;
