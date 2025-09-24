const LifestyleActivityLog = require("../models/lifestyleActivityLog");

// create
const createLifestyleActivityLog = async (req, res) => {
  try {
    const { userId } = req.body;

    const existing = await LifestyleActivityLog.findOne({ userId });
    if (existing) {
      return res.status(400).json({
        status: "error",
        message: "Lifestyle Activity Log for this user already exists",
        timestamp: new Date().toISOString(),
      });
    }

    const lifestyleActivityLog = await LifestyleActivityLog.create(req.body);
    res.status(200).json({
      status: "success",
      message: "Lifestyle Activity Log created successfully",
      data: lifestyleActivityLog,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Invalid request parameters",
      code: 400,
      errors: error.errors,
      timestamp: new Date().toISOString(),
    });
  }
};

// get all
const getAllLifestyleActivityLog = async (req, res) => {
  try {
    const lifestyleActivityLog = await LifestyleActivityLog.find();
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: lifestyleActivityLog,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Server error",
      code: 500,
      errors: err.errors,
      timestamp: new Date().toISOString(),
    });
  }
};

// get by id
const getLifestyleActivityLogById = async (req, res) => {
  try {
    const lifestyleActivityLog = await LifestyleActivityLog.findById(req.params.id);
    if (!lifestyleActivityLog)
      return res.status(404).json({
        status: "error",
        message: "Lifestyle Activity Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: lifestyleActivityLog,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Server error",
      code: 500,
      errors: err.errors,
      timestamp: new Date().toISOString(),
    });
  }
};

// update
const updateLifestyleActivityLog = async (req, res) => {
  try {
    const lifestyleActivityLog = await LifestyleActivityLog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!lifestyleActivityLog)
      return res.status(404).json({
        status: "error",
        message: "Lifestyle Activity Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Lifestyle Activity Log updated successfully",
      data: lifestyleActivityLog,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Invalid request parameters",
      code: 400,
      errors: err.errors,
      timestamp: new Date().toISOString(),
    });
  }
};

// delete
const deleteLifestyleActivityLog = async (req, res) => {
  try {
    const lifestyleActivityLog = await LifestyleActivityLog.findByIdAndDelete(req.params.id);
    if (!lifestyleActivityLog)
      return res.status(404).json({
        status: "error",
        message: "Lifestyle Activity Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Lifestyle Activity Log deleted successfully",
      data: lifestyleActivityLog,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Server error",
      code: 500,
      errors: { general: err.message },
      timestamp: new Date().toISOString(),
    });
  }
};

module.exports = {
  createLifestyleActivityLog,
  getAllLifestyleActivityLog,
  getLifestyleActivityLogById,
  updateLifestyleActivityLog,
  deleteLifestyleActivityLog,
};
