const express = require("express");

const {
  createSocialConsumerSubstanceUse,
  getAllSocialConsumerSubstanceUse,
  getSocialConsumerSubstanceUseById,
  updateSocialConsumerSubstanceUse,
  deleteSocialConsumerSubstanceUse,
} = require("../controllers/socialConsumerSubstanceUseCtrl");

const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, createSocialConsumerSubstanceUse);
router.get("/", authMiddleware, isAdmin, getAllSocialConsumerSubstanceUse);
router.get("/:userId", authMiddleware, isAdmin, getSocialConsumerSubstanceUseById);
router.put("/:id", authMiddleware, isAdmin, updateSocialConsumerSubstanceUse);
router.delete(
  "/:id",
  authMiddleware,
  isAdmin,
  deleteSocialConsumerSubstanceUse
);

module.exports = router;
