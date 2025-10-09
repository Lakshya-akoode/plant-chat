const express = require("express");
const multer = require("multer");
const upload = multer();

const {
  createDietLog,
  getDietLogById,
  updateDietLog,
} = require("../../controllers/frontend/dietLogFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser,upload.none(),  createDietLog);
router.get("/:userId", authMiddleware, isUser,upload.none(),  getDietLogById);
router.put("/:id", authMiddleware, isUser, upload.none(), updateDietLog);

module.exports = router;
