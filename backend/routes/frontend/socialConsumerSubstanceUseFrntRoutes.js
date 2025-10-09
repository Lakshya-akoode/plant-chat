const express = require("express");

const multer = require("multer");
const upload = multer();
const {
  createSocialConsumerSubstanceUse,
  getSocialConsumerSubstanceUseById,
  updateSocialConsumerSubstanceUse,
} = require("../../controllers/frontend/socialConsumerSubstanceUseFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser,upload.none(),  createSocialConsumerSubstanceUse);
router.get(
  "/:userId",
  authMiddleware,
  isUser,
  upload.none(), 
  getSocialConsumerSubstanceUseById
);
router.put("/:id", authMiddleware, isUser,upload.none(),  updateSocialConsumerSubstanceUse);

module.exports = router;
