const express = require("express");

const {
  createWellnessSymptomLog,
  getAllWellnessSymptomLog,
  getWellnessSymptomLogById,
  updateWellnessSymptomLog,
  deleteWellnessSymptomLog,
} = require("../controllers/wellnessSymptomLogCtrl");

const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, createWellnessSymptomLog);
router.get("/", authMiddleware, isAdmin, getAllWellnessSymptomLog);
router.get("/:userId", authMiddleware, isAdmin, getWellnessSymptomLogById);
router.put("/:id", authMiddleware, isAdmin, updateWellnessSymptomLog);
router.delete("/:id", authMiddleware, isAdmin, deleteWellnessSymptomLog);

module.exports = router;
