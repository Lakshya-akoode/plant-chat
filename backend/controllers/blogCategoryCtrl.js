const BlogCategory = require("../models/blogCategory");

//create
const createBlogCategory = async (req, res) => {
  try {
    const { title, status } = req.body;
    if (!title) {
      return res.status(400).json({
        status: "error",
        message: "title is required",
        timestamp: new Date().toISOString(),
      });
    }
    const existing = await BlogCategory.findOne({ title });
    if (existing) {
      return res.status(400).json({
        status: "error",
        message: "blog category with this title already exists",
        timestamp: new Date().toISOString(),
      });
    }
    const blogCategory = await BlogCategory.create({ title, status });
    res.status(201).json({
      status: "success",
      message: "blog category created successfully",
      data: blogCategory,
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: e.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

//get all
const getAllBlogCategories = async (req, res) => {
  try {
    const blogCategory = await BlogCategory.find();
    res.status(200).json({
      status: "success",
      message: "blog categories fetched successfully",
      data: blogCategory,
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: e.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

//get by id
const getBlogCategoryById = async (req, res) => {
  try {
    const blogCategory = await BlogCategory.findById(req.params.id);
    if (!blogCategory) {
      return res.status(404).json({
        status: "error",
        message: "blog category not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }
    res.status(200).json({
      status: "success",
      message: "blog category found successfully",
      data: blogCategory,
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: e.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

//update
const updateBlogCategory = async (req, res) => {
  try {
    const blogCategory = await BlogCategory.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!blogCategory) {
      return res.status(404).json({
        status: "error",
        message: "blog category with this id not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }
    res.status(200).json({
      status: "success",
      message: "blog category updated successfully",
      data: blogCategory,
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: e.message,
      code: 500,
      timestamp: new Date().toISOString,
    });
  }
};

//delete
const deleteBlogCategory = async (req, res) => {
  try {
    const blogCategory = await BlogCategory.findByIdAndDelete(req.params.id);
    if (!blogCategory) {
      return res.status(404).json({
        status: "error",
        message: "blog category with this id not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }
    res.status(200).json({
      status: "success",
      message: "blog category deleted successfully",
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: e.message,
      code: 500,
      timestamp: new Date().toISOString,
    });
  }
};

module.exports = {
  createBlogCategory,
  getAllBlogCategories,
  getBlogCategoryById,
  updateBlogCategory,
  deleteBlogCategory,
};
