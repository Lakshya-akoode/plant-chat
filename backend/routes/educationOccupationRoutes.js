const express = require("express");

const {
  createEducationOccupation,
  getAllEducationOccupation,
  getEducationOccupationById,
  updateEducationOccupation,
  deleteEducationOccupation,
} = require("../controllers/educationOccupationCtrl");

const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, createEducationOccupation);
router.get("/", authMiddleware, isAdmin, getAllEducationOccupation);
router.get("/:userId", authMiddleware, isAdmin, getEducationOccupationById);
router.put("/:id", authMiddleware, isAdmin, updateEducationOccupation);
router.delete("/:id", authMiddleware, isAdmin, deleteEducationOccupation);

module.exports = router;
