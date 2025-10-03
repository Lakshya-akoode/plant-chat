const express = require("express");
const multer = require("multer");
const upload = multer();

const {
  createEducationOccupation,
  getEducationOccupationById,
  updateEducationOccupation,
} = require("../../controllers/frontend/educationOccupationFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser, upload.none(),createEducationOccupation);
router.get("/:userId", authMiddleware, isUser,upload.none(), getEducationOccupationById);
router.put("/:id", authMiddleware, isUser, upload.none(),updateEducationOccupation);

module.exports = router;
