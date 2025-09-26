const express = require("express");

const {
  createBasicIdentity,
  getAllBasicIdentity,
  getBasicIdentityById,
  updateBasicIdentity,
  deleteBasicIdentity,
} = require("../controllers/basicIdentityCtrl");

const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, createBasicIdentity);
router.get("/", authMiddleware, isAdmin, getAllBasicIdentity);
router.get("/:userId", authMiddleware, isAdmin, getBasicIdentityById);
router.put("/:id", authMiddleware, isAdmin, updateBasicIdentity);
router.delete("/:id", authMiddleware, isAdmin, deleteBasicIdentity);

module.exports = router;
