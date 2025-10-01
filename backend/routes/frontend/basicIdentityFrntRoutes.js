const express = require("express");
const multer = require("multer");
const upload = multer();
const {
  createBasicIdentity,
  getBasicIdentityById,
  updateBasicIdentity,
} = require("../../controllers/frontend/basicIdentityFrntCtrl");

const router = express.Router();

router.post("/", upload.none(), createBasicIdentity);
router.get("/:userId", getBasicIdentityById);
router.put("/:id",upload.none(), updateBasicIdentity);

module.exports = router;
