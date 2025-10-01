const express = require("express");

const {
  createBasicIdentity,
  getBasicIdentityById,
  updateBasicIdentity,
} = require("../../controllers/frontend/basicIdentityFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser, createBasicIdentity);
router.get("/:userId", authMiddleware, isUser, getBasicIdentityById);
router.put("/:id", authMiddleware, isUser, updateBasicIdentity);

module.exports = router;
