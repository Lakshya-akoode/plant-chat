const Newsletter = require("../models/newsletter");

// get all
const getAllNewsletter = async (req, res) => {
  try {
    const newsletter = await Newsletter.find();
    res.status(200).json({
      status: "success",
      message: "newsletter fetched successfully",
      data: newsletter,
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

module.exports = { getAllNewsletter };
