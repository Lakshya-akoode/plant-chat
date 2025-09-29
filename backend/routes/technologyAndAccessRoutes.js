const express = require("express");
const multer = require("multer");

const {
  createTechnologyAndAccess,
  getAllTechnologyAndAccess,
  getTechnologyAndAccessById,
  updateTechnologyAndAccess,
  deleteTechnologyAndAccess,
} = require("../controllers/technologyAndAccessCtrl");

const upload = multer();
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, isAdmin, upload.none(), createTechnologyAndAccess);
router.get("/", authMiddleware, isAdmin, getAllTechnologyAndAccess);
router.get("/:id", authMiddleware, isAdmin, getTechnologyAndAccessById);
router.put("/:id", authMiddleware, isAdmin, upload.none(), updateTechnologyAndAccess);
router.delete("/:id", authMiddleware, isAdmin, deleteTechnologyAndAccess);

module.exports = router;
