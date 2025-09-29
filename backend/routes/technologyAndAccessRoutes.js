const express = require("express");

const {
  createTechnologyAndAccess,
  getAllTechnologyAndAccess,
  getTechnologyAndAccessById,
  updateTechnologyAndAccess,
  deleteTechnologyAndAccess,
} = require("../controllers/technologyAndAccessCtrl");

const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, createTechnologyAndAccess);
router.get("/", authMiddleware, isAdmin, getAllTechnologyAndAccess);
router.get("/:userId", authMiddleware, isAdmin, getTechnologyAndAccessById);
router.put("/:id", authMiddleware, isAdmin, updateTechnologyAndAccess);
router.delete("/:id", authMiddleware, isAdmin, deleteTechnologyAndAccess);

module.exports = router;
