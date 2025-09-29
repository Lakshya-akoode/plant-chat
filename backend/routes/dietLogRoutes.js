const express = require("express");

const {
  createDietLog,
  getAllDietLog,
  getDietLogById,
  updateDietLog,
  deleteDietLog,
} = require("../controllers/dietLogCtrl");

const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, createDietLog);
router.get("/", authMiddleware, isAdmin, getAllDietLog);
router.get("/:userId", authMiddleware, isAdmin, getDietLogById);
router.put("/:id", authMiddleware, isAdmin, updateDietLog);
router.delete("/:id", authMiddleware, isAdmin, deleteDietLog);

module.exports = router;
