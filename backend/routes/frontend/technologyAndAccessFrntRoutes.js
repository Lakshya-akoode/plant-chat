const express = require("express");

const {
  createTechnologyAndAccess,
  getTechnologyAndAccessById,
  updateTechnologyAndAccess,
} = require("../../controllers/frontend/technologyAndAccessFrntCtrl");

const router = express.Router();

router.post("/", createTechnologyAndAccess);
router.get("/:id", getTechnologyAndAccessById);
router.put("/:id", updateTechnologyAndAccess);

module.exports = router;
