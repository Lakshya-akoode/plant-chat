const express = require("express");
const {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} = require("../controllers/blogCtrl");
const { authMiddleware, isAdmin } = require("../middlewares/authMiddleware");
const uploadImage = require("../middlewares/uploadImage");

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  isAdmin,
  uploadImage.single("image"),
  createBlog
);
router.get("/", authMiddleware, isAdmin, getAllBlogs);
router.get("/:id", authMiddleware, isAdmin, getBlogById);
router.put(
  "/:id",
  authMiddleware,
  isAdmin,
  uploadImage.single("image"),
  updateBlog
);
router.delete("/:id", authMiddleware, isAdmin, deleteBlog);

module.exports = router;
