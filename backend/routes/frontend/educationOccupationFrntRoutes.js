const express = require("express");

const {
  createEducationOccupation,
  getEducationOccupationById,
  updateEducationOccupation,
} = require("../../controllers/frontend/educationOccupationFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser, createEducationOccupation);
router.get("/:userId", authMiddleware, isUser, getEducationOccupationById);
router.put("/:id", authMiddleware, isUser, updateEducationOccupation);

module.exports = router;
