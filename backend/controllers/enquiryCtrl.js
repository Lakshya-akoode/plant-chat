const Enquiry = require("../models/enquiry");

// get all
const getAllEnquiry = async (req, res) => {
  try {
    let limit = 10;
    let page = 1;

    if (req.query.limit) limit = parseInt(req.query.limit);
    if (req.query.page) page = parseInt(req.query.page);

    const [enquiries, totalCount] = await Promise.all([
      Enquiry.find()
        .skip((page - 1) * limit)
        .limit(limit)
        .sort({ createdAt: -1 })
        .lean(),
      Enquiry.countDocuments(),
    ]);

    res.status(200).json({
      status: "success",
      message: "Enquiries fetched successfully",
      items: enquiries,
      totalCount,
      currentPage: page,
      totalPages: Math.ceil(totalCount / limit),
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch enquiries",
      code: 500,
      errors: e.message,
      timestamp: new Date().toISOString(),
    });
  }
};

// delete enquiry
const deleteEnquiry = async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) {
      return res.status(404).json({
        status: "success",
        message: "enquiry not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }
    res.status(200).json({
      status: "success",
      message: "enquiry deleted successfully",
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
module.exports = { getAllEnquiry, deleteEnquiry };
