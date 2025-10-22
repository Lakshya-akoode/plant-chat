const express = require("express");
const {
  createFaq,
  getAllFaqs,
  getFaqById,
  updateFaq,
  deleteFaq,
} = require("../controllers/faqCtrl");
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, createFaq);
router.get("/", authMiddleware, isAdmin, getAllFaqs);
router.get("/:id", authMiddleware, isAdmin, getFaqById);
router.put("/:id", authMiddleware, isAdmin, updateFaq);
router.delete("/:id", authMiddleware, isAdmin, deleteFaq);

module.exports = router;
