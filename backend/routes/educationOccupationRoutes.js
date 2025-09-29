const express = require("express");
const multer = require("multer");

const {
  createEducationOccupation,
  getAllEducationOccupation,
  getEducationOccupationById,
  updateEducationOccupation,
  deleteEducationOccupation,
} = require("../controllers/educationOccupationCtrl");

const upload = multer();
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, upload.none(), createEducationOccupation);
router.get("/", authMiddleware, isAdmin, getAllEducationOccupation);
router.get("/:id", authMiddleware, isAdmin, getEducationOccupationById);
router.put("/:id", authMiddleware, isAdmin, upload.none(), updateEducationOccupation);
router.delete("/:id", authMiddleware, isAdmin, deleteEducationOccupation);

module.exports = router;
