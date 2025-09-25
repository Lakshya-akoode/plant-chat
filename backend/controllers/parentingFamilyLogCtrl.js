const ParentingFamilyLog = require("../models/parentingFamilyLog");

// create
const createParentingFamilyLog = async (req, res) => {
  try {
    const { userId } = req.body;

    const existing = await ParentingFamilyLog.findOne({ userId });
    if (existing) {
      return res.status(400).json({
        status: "error",
        message: "Parenting Family Log for this user already exists",
        timestamp: new Date().toISOString(),
      });
    }

    const parentingFamilyLog = await ParentingFamilyLog.create(req.body);
    res.status(200).json({
      status: "success",
      message: "Parenting Family Log created successfully",
      data: parentingFamilyLog,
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
const getAllParentingFamilyLog = async (req, res) => {
  try {
    const parentingFamilyLog = await parentingFamilyLog.find();
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: parentingFamilyLog,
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
const getParentingFamilyLogById = async (req, res) => {
  try {
    const parentingFamilyLog = await ParentingFamilyLog.findById(req.params.id);
    if (!parentingFamilyLog)
      return res.status(404).json({
        status: "error",
        message: "Parenting Family Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: parentingFamilyLog,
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
const updateParentingFamilyLog = async (req, res) => {
  try {
    const parentingFamilyLog = await ParentingFamilyLog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!parentingFamilyLog)
      return res.status(404).json({
        status: "error",
        message: "Parenting Family Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Parenting Family Log updated successfully",
      data: parentingFamilyLog,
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
const deleteParentingFamilyLog = async (req, res) => {
  try {
    const parentingFamilyLog = await ParentingFamilyLog.findByIdAndDelete(
      req.params.id
    );
    if (!parentingFamilyLog)
      return res.status(404).json({
        status: "error",
        message: "Parenting Family Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Parenting Family Log deleted successfully",
      data: parentingFamilyLog,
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
  createParentingFamilyLog,
  getAllParentingFamilyLog,
  getParentingFamilyLogById,
  updateParentingFamilyLog,
  deleteParentingFamilyLog,
};
