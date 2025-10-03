const express = require("express");

const {
  createTechnologyAndAccess,
  getTechnologyAndAccessById,
  updateTechnologyAndAccess,
} = require("../../controllers/frontend/technologyAndAccessFrntCtrl");

const { authMiddleware, isUser } = require("../../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isUser, createTechnologyAndAccess);
router.get("/:userId", authMiddleware, isUser, getTechnologyAndAccessById);
router.put("/:id", authMiddleware, isUser, updateTechnologyAndAccess);

module.exports = router;
