const express = require("express");

const {
  createBasicIdentity,
  getBasicIdentityById,
  updateBasicIdentity,
} = require("../../controllers/frontend/basicIdentityFrntCtrl");

const router = express.Router();

router.post("/", createBasicIdentity);
router.get("/:userId", getBasicIdentityById);
router.put("/:id", updateBasicIdentity);

module.exports = router;
