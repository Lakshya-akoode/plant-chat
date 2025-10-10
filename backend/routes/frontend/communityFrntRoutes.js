const express = require("express");
const multer = require("multer");
const upload = multer();
const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");
const {
  addComment,
  reactToComment,
  getAllComments,
} = require("../../controllers/frontend/communityFrntCtrl");

const router = express.Router();

router.post("/",authMiddleware, isUser, upload.none(), addComment);
router.post("/:commentId",authMiddleware, isUser, upload.none(), reactToComment);
router.get("/",authMiddleware, isUser, upload.none(), getAllComments);

module.exports = router;
