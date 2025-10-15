const Blog = require("../../models/blog");

//get all blogs
const getAllBlogs = async (req, res) => {
  try {
    let limit = 10;
    let page = 1;

    if (req.query.limit) limit = parseInt(req.query.limit);
    if (req.query.page) page = parseInt(req.query.page);

    const [blogs, totalCount] = await Promise.all([
      Blog.find({ status: true })
        .select("title description image slug")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      Blog.countDocuments({ status: true }),
    ]);

    res.status(200).json({
      items: blogs,
      totalCount: totalCount,
      currentPage: page,
      totalPages: Math.ceil(totalCount / limit),
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch blogs",
      code: 500,
      errors: e.message,
      timestamp: new Date().toISOString(),
    });
  }
};

// get blog by slug
const getBlogBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const blog = await Blog.findOne({ slug, status: true })
      .populate("blogCategory", "title")
      .select("title slug description source image metatitle metadescription blogCategory createdAt");

    if (!blog) {
      return res.status(404).json({
        status: "error",
        message: "Blog not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }

    res.status(200).json({
      status: "success",
      message: "Blog fetched successfully",
      data: blog,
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
  getAllBlogs,
  getBlogBySlug
};
