const express = require("express");
const { getAllNewsletter } = require("../controllers/newsletterCtrl");
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/", authMiddleware, isAdmin, getAllNewsletter);

module.exports = router;
