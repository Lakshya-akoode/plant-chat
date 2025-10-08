const express = require("express");
const multer = require("multer");
const upload = multer();
const {
  createTechnologyAndAccess,
  getTechnologyAndAccessById,
  updateTechnologyAndAccess,
} = require("../../controllers/frontend/technologyAndAccessFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser,upload.none(),  createTechnologyAndAccess);
router.get("/:userId", authMiddleware, isUser,upload.none(),  getTechnologyAndAccessById);
router.put("/:id", authMiddleware, isUser,upload.none(),  updateTechnologyAndAccess);

module.exports = router;
