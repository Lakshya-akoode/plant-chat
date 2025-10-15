const Blog = require("../models/blog");
const slugify = require("slugify");

// Create Blog
const createBlog = async (req, res) => {
  try {
    const {
      title,
      description,
      source,
      blogCategory,
      metatitle,
      metadescription,
    } = req.body;

    if (!title || !description || !blogCategory) {
      return res.status(400).json({
        status: "error",
        message: "Title, description, and blogCategory are required",
        code: 400,
        timestamp: new Date().toISOString(),
      });
    }

    const slug = slugify(title, { lower: true, strict: true });

    let imagePath = "";
    if (req.file) {
      imagePath = `/images/${req.file.filename}`;
    }

    const blog = await Blog.create({
      title,
      slug,
      description,
      source,
      image: imagePath,
      blogCategory,
      metatitle,
      metadescription,
    });

    res.status(201).json({
      status: "success",
      message: "Blog created successfully",
      data: blog,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
      timestamp: new Date().toISOString(),
    });
  }
};

//get all
const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find()
      .populate("blogCategory")
      .sort({ createdAt: -1 });
    res.status(200).json({
      status: "success",
      message: "blogs fetched successfully",
      data: blogs,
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
const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("blogCategory");
    if (!blog) {
      return res.status(404).json({
        status: "error",
        message: "blog not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }
    res.status(200).json({
      status: "success",
      message: "blog fetched successfully",
      data: blog,
      timestamp: new Date().toISOString,
    });
  } catch (e) {
    res.status(500).json({
      status: "success",
      message: e.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

//update
const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      description,
      source,
      blogCategory,
      metatitle,
      metadescription,
      status,
    } = req.body;

    const blog = await Blog.findById(id);
    if (!blog) {
      return res.status(404).json({
        status: "error",
        message: "blog not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }

    if (title) {
      blog.title = title;
      blog.slug = slugify(title, { lower: true, strict: true });
    }
    if (description) {
      blog.description = description;
    }
    if (source) {
      blog.source = source;
    }
    if (blogCategory) {
      blog.blogCategory = blogCategory;
    }
    if (metatitle) {
      blog.metatitle = metatitle;
    }
    if (metadescription) {
      blog.metadescription = metadescription;
    }
    if (status !== undefined) {
      blog.status = status;
    }

    if (req.file) {
      blog.image = `/images/${req.file.filename}`;
    }

    const updatedBlog = await blog.save();

    res.status(200).json({
      status: "success",
      message: "blog updated successfully",
      data: updatedBlog,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

//delete
const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) {
      return res.status(404).json({
        status: "error",
        message: "blog not found",
        code: 404,
        timestamp: new Date().toISOString,
      });
    }
    return res.status(200).json({
      status: "success",
      message: "blog deleted successfully",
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

module.exports = {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
};
