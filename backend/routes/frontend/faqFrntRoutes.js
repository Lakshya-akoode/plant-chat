const express = require("express");
const { getAllFaqs } = require("../../controllers/frontend/faqFrntCtrl");
const router = express.Router();

router.get("/", getAllFaqs);

module.exports = router;
