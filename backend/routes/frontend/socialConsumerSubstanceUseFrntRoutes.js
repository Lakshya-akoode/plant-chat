const express = require("express");

const {
  createSocialConsumerSubstanceUse,
  getSocialConsumerSubstanceUseById,
  updateSocialConsumerSubstanceUse,
} = require("../../controllers/frontend/socialConsumerSubstanceUseFrntCtrl");

const router = express.Router();

router.post("/", createSocialConsumerSubstanceUse);
router.get("/:id", getSocialConsumerSubstanceUseById);
router.put("/:id", updateSocialConsumerSubstanceUse);

module.exports = router;
