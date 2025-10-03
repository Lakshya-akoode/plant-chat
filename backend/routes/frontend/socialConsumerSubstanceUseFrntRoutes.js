const express = require("express");

const {
  createSocialConsumerSubstanceUse,
  getSocialConsumerSubstanceUseById,
  updateSocialConsumerSubstanceUse,
} = require("../../controllers/frontend/socialConsumerSubstanceUseFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser, createSocialConsumerSubstanceUse);
router.get(
  "/:userId",
  authMiddleware,
  isUser,
  getSocialConsumerSubstanceUseById
);
router.put("/:id", authMiddleware, isUser, updateSocialConsumerSubstanceUse);

module.exports = router;
