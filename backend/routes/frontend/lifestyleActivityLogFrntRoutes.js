const express = require("express");

const {
  createLifestyleActivityLog,
  getLifestyleActivityLogById,
  updateLifestyleActivityLog,
} = require("../../controllers/frontend/lifestyleActivityLogFrntCtrl");
const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser, createLifestyleActivityLog);
router.get("/:userId", authMiddleware, isUser, getLifestyleActivityLogById);
router.put("/:id", authMiddleware, isUser, updateLifestyleActivityLog);

module.exports = router;
