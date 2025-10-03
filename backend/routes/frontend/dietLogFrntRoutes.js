const express = require("express");

const {
  createDietLog,
  getDietLogById,
  updateDietLog,
} = require("../../controllers/frontend/dietLogFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser, createDietLog);
router.get("/:userId", authMiddleware, isUser, getDietLogById);
router.put("/:id", authMiddleware, isUser, updateDietLog);

module.exports = router;
