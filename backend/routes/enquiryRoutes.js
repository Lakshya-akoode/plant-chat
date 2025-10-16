const express = require("express");
const { getAllEnquiry } = require("../controllers/enquiryCtrl");
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, isAdmin, getAllEnquiry);

module.exports = router;
