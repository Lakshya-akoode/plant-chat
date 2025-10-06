const express = require("express");
const multer = require("multer");
const upload = multer();
const {
  createBasicIdentity,
  getBasicIdentityById,
  updateBasicIdentity,
} = require("../../controllers/frontend/basicIdentityFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser, upload.none(), createBasicIdentity);
router.get("/:userId", authMiddleware,isUser, upload.none(),  getBasicIdentityById);
router.put("/:id",authMiddleware, isUser, upload.none(), updateBasicIdentity);

module.exports = router;
