const express = require("express");

const {
  createParentingFamilyLog,
  getParentingFamilyLogById,
  updateParentingFamilyLog,
} = require("../../controllers/frontend/parentingFamilyLogFrntCtrl");

const router = express.Router();

router.post("/", createParentingFamilyLog);
router.get("/:userId", getParentingFamilyLogById);
router.put("/:id", updateParentingFamilyLog);

module.exports = router;
