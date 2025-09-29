const express = require("express");
const multer = require("multer");

const {
  createBasicIdentity,
  getAllBasicIdentity,
  getBasicIdentityById,
  updateBasicIdentity,
  deleteBasicIdentity,
} = require("../controllers/basicIdentityCtrl");

const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();
const upload = multer();

router.post("/", authMiddleware, isAdmin, upload.none(), createBasicIdentity);
router.get("/", authMiddleware, isAdmin, getAllBasicIdentity);
router.get("/:userId", authMiddleware, isAdmin, getBasicIdentityById);
router.put("/:id", authMiddleware, isAdmin, upload.none(), updateBasicIdentity);
router.delete("/:id", authMiddleware, isAdmin, deleteBasicIdentity);

module.exports = router;
