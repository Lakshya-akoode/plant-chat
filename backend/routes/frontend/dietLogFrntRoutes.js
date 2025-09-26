const express = require("express");

const {
  createDietLog,
  getDietLogById,
  updateDietLog,
} = require("../../controllers/frontend/dietLogFrntCtrl");

const router = express.Router();

router.post("/", createDietLog);
router.get("/:id", getDietLogById);
router.put("/:id", updateDietLog);

module.exports = router;
