const express = require("express");

const {
  createCity,
  getAllCity,
  getCityById,
  getCitiesByStateId,
  updateCity,
  deleteCity,
} = require("../controllers/cityCtrl");

const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, createCity);
router.get("/", authMiddleware, isAdmin, getAllCity);
router.get("/:stateId", authMiddleware, isAdmin, getCitiesByStateId);
router.get("/:id", authMiddleware, isAdmin, getCityById);
router.put("/:id", authMiddleware, isAdmin, updateCity);
router.delete("/:id", authMiddleware, isAdmin, deleteCity);

module.exports = router;
