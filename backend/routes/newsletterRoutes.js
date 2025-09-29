const express = require("express");
const { getAllNewsletter } = require("../controllers/newsletterCtrl");

const router = express.Router();

router.get("/", getAllNewsletter);

module.exports = router;
