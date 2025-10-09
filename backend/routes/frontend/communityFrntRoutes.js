const express = require("express");
const {
  addComment,
  reactToComment,
  getAllComments,
} = require("../../controllers/frontend/communityFrntCtrl");

const router = express.Router();

router.post("/", addComment);
router.post("/:commentId", reactToComment);
router.get("/", getAllComments);

module.exports = router;
