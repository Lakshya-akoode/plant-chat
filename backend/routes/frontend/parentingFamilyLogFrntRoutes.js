const express = require("express");
const multer = require("multer");
const upload = multer();
const {
  createParentingFamilyLog,
  getParentingFamilyLogById,
  updateParentingFamilyLog,
} = require("../../controllers/frontend/parentingFamilyLogFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser,upload.none(), createParentingFamilyLog);
router.get("/:userId", authMiddleware, isUser,upload.none(), getParentingFamilyLogById);
router.put("/:id", authMiddleware, isUser,upload.none(), updateParentingFamilyLog);

module.exports = router;
