const express = require("express");

const {
  createCountry,
  getAllCountry,
  getCountryById,
  updateCountry,
  deleteCountry,
} = require("../controllers/countryCtrl");

const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, createCountry);
router.get("/", authMiddleware, isAdmin, getAllCountry);
router.get("/:id", authMiddleware, isAdmin, getCountryById);
router.put("/:id", authMiddleware, isAdmin, updateCountry);
router.delete("/:id", authMiddleware, isAdmin, deleteCountry);

module.exports = router;
