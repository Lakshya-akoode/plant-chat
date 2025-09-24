const EducationOccupation = require("../models/educationOccupation");

// create
const createEducationOccupation = async (req, res) => {
  try {
    const { userId } = req.body;

    const existing = await EducationOccupation.findOne({ userId });
    if (existing) {
      return res.status(400).json({
        status: "error",
        message: "Education Occupation for this user already exists",
        timestamp: new Date().toISOString(),
      });
    }

    const educationOccupation = await EducationOccupation.create(req.body);
    res.status(200).json({
      status: "success",
      message: "Education Occupation created successfully",
      data: educationOccupation,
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
const getAllEducationOccupation = async (req, res) => {
  try {
    const educationOccupation = await EducationOccupation.find();
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: educationOccupation,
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
const getEducationOccupationById = async (req, res) => {
  try {
    const educationOccupation = await EducationOccupation.findById(req.params.id);
    if (!educationOccupation)
      return res.status(404).json({
        status: "error",
        message: "Education Occupation not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: educationOccupation,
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
const updateEducationOccupation = async (req, res) => {
  try {
    const educationOccupation = await EducationOccupation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!educationOccupation)
      return res.status(404).json({
        status: "error",
        message: "Education Occupation not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Education Occupation updated successfully",
      data: educationOccupation,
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
const deleteEducationOccupation = async (req, res) => {
  try {
    const educationOccupation = await EducationOccupation.findByIdAndDelete(req.params.id);
    if (!educationOccupation)
      return res.status(404).json({
        status: "error",
        message: "Education Occupation not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Education Occupation deleted successfully",
      data: educationOccupation,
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
  createEducationOccupation,
  getAllEducationOccupation,
  getEducationOccupationById,
  updateEducationOccupation,
  deleteEducationOccupation,
};
