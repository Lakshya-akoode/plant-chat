const express = require("express");
const router = express.Router();
const {
  createComment,
  getAllCommunity,
  getCommunityById,
  updateCommunity,
  deleteCommunity,
} = require("../controllers/communityCtrl");
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

router.post("/", authMiddleware, isAdmin, createComment);
router.get("/", authMiddleware, isAdmin, getAllCommunity);
router.get("/:id", authMiddleware, isAdmin, getCommunityById);
router.put("/:id", authMiddleware, isAdmin, updateCommunity);
router.delete("/:id", authMiddleware, isAdmin, deleteCommunity);

module.exports = router;