const express = require("express");
const multer = require("multer");
const upload = multer();
const {
  createLifestyleActivityLog,
  getLifestyleActivityLogById,
  updateLifestyleActivityLog,
} = require("../../controllers/frontend/lifestyleActivityLogFrntCtrl");
const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser,upload.none(), createLifestyleActivityLog);
router.get("/:userId", authMiddleware, isUser,upload.none(), getLifestyleActivityLogById);
router.put("/:id", authMiddleware, isUser,upload.none(), updateLifestyleActivityLog);

module.exports = router;
