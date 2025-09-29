const express = require("express");

const {
  createSocialConsumerSubstanceUse,
  getSocialConsumerSubstanceUseById,
  updateSocialConsumerSubstanceUse,
} = require("../../controllers/frontend/socialConsumerSubstanceUseFrntCtrl");

const router = express.Router();

router.post("/", createSocialConsumerSubstanceUse);
router.get("/:userId", getSocialConsumerSubstanceUseById);
router.put("/:id", updateSocialConsumerSubstanceUse);

module.exports = router;
