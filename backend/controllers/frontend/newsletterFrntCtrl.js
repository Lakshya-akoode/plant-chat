const Newsletter = require("../../models/newsletter");

//create
const createNewsletter = async (req, res) => {
  try {
    const { email, status } = req.body;
    if (!email) {
      return res.status(400).json({
        status: "error",
        message: "email is required",
        timestamp: new Date().toISOString(),
      });
    }
    const newsletter = await Newsletter.create({ email, status });
    res.status(201).json({
      status: "success",
      message: "newsletter submitted successfully",
      data: newsletter,
      timestamp: new Date().toISOString,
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
  createNewsletter,
};
