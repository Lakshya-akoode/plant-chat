const express = require("express");

const {
  createParentingFamilyLog,
  getAllParentingFamilyLog,
  getParentingFamilyLogById,
  updateParentingFamilyLog,
  deleteParentingFamilyLog,
} = require("../controllers/parentingFamilyLogCtrl");

const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, createParentingFamilyLog);
router.get("/", authMiddleware, isAdmin, getAllParentingFamilyLog);
router.get("/:userId", authMiddleware, isAdmin, getParentingFamilyLogById);
router.put("/:id", authMiddleware, isAdmin, updateParentingFamilyLog);
router.delete("/:id", authMiddleware, isAdmin, deleteParentingFamilyLog);

module.exports = router;
