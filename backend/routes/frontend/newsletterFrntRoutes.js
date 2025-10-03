const express = require("express");

const {
  createNewsletter,
} = require("../../controllers/frontend/newsletterFrntCtrl");

const router = express.Router();

router.post("/", createNewsletter);

module.exports = router;
