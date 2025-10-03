const express = require("express");

const {
  createParentingFamilyLog,
  getParentingFamilyLogById,
  updateParentingFamilyLog,
} = require("../../controllers/frontend/parentingFamilyLogFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser, createParentingFamilyLog);
router.get("/:userId", authMiddleware, isUser, getParentingFamilyLogById);
router.put("/:id", authMiddleware, isUser, updateParentingFamilyLog);

module.exports = router;
