const express = require("express");

const {
  createLifestyleActivityLog,
  getLifestyleActivityLogById,
  updateLifestyleActivityLog,
} = require("../../controllers/frontend/lifestyleActivityLogFrntCtrl");

const router = express.Router();

router.post("/", createLifestyleActivityLog);
router.get("/:userId", getLifestyleActivityLogById);
router.put("/:id", updateLifestyleActivityLog);

module.exports = router;
