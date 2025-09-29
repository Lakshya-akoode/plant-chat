const express = require("express");

const { getAllBlogs } = require("../../controllers/frontend/blogFrntCtrl");

const router = express.Router();

router.get("/", getAllBlogs);

module.exports = router;
