const express = require("express");

const {
  createLifestyleActivityLog,
  getAllLifestyleActivityLog,
  getLifestyleActivityLogById,
  updateLifestyleActivityLog,
  deleteLifestyleActivityLog,
} = require("../controllers/lifestyleActivityLogCtrl");

const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, createLifestyleActivityLog);
router.get("/", authMiddleware, isAdmin, getAllLifestyleActivityLog);
router.get("/:userId", authMiddleware, isAdmin, getLifestyleActivityLogById);
router.put("/:id", authMiddleware, isAdmin, updateLifestyleActivityLog);
router.delete("/:id", authMiddleware, isAdmin, deleteLifestyleActivityLog);

module.exports = router;
