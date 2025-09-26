const express = require("express");

const {
  createLifestyleActivityLog,
  getLifestyleActivityLogById,
  updateLifestyleActivityLog,
} = require("../../controllers/frontend/lifestyleActivityLogFrntCtrl");

const router = express.Router();

router.post("/", createLifestyleActivityLog);
router.get("/:id", getLifestyleActivityLogById);
router.put("/:id", updateLifestyleActivityLog);

module.exports = router;
