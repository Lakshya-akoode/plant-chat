const WellnessSymptomLog = require("../models/wellnessSymptomLog");

// create
const createWellnessSymptomLog = async (req, res) => {
  try {
    const { userId } = req.body;

    let wellnessSymptomLog = await WellnessSymptomLog.findOne({ userId });
    if (wellnessSymptomLog) {
      wellnessSymptomLog = await WellnessSymptomLog.findOneAndUpdate(
        { userId },
        req.body,
        { new: true }
      );
      return res.status(200).json({
        status: "success",
        message: "Wellness Symptom log updated successfully",
        data: wellnessSymptomLog,
        timestamp: new Date().toISOString(),
      });
    }

    wellnessSymptomLog = await WellnessSymptomLog.create(req.body);
    res.status(201).json({
      status: "success",
      message: "Wellness Symptom Log created successfully",
      data: wellnessSymptomLog,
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
const getAllWellnessSymptomLog = async (req, res) => {
  try {
    const wellnessSymptomLog = await WellnessSymptomLog.find();
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: wellnessSymptomLog,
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
const getWellnessSymptomLogById = async (req, res) => {
  try {
    const { userId } = req.params;
    const wellnessSymptomLog = await WellnessSymptomLog.findOne({ userId });
    if (!wellnessSymptomLog)
      return res.status(404).json({
        status: "error",
        message: "Wellness Symptom Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: wellnessSymptomLog,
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
const updateWellnessSymptomLog = async (req, res) => {
  try {
    const wellnessSymptomLog = await WellnessSymptomLog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!wellnessSymptomLog)
      return res.status(404).json({
        status: "error",
        message: "Wellness Symptom Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Wellness Symptom Log updated successfully",
      data: wellnessSymptomLog,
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
const deleteWellnessSymptomLog = async (req, res) => {
  try {
    const wellnessSymptomLog = await WellnessSymptomLog.findByIdAndDelete(
      req.params.id
    );
    if (!wellnessSymptomLog)
      return res.status(404).json({
        status: "error",
        message: "Wellness Symptom Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Wellness Symptom Log deleted successfully",
      data: wellnessSymptomLog,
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
  createWellnessSymptomLog,
  getAllWellnessSymptomLog,
  getWellnessSymptomLogById,
  updateWellnessSymptomLog,
  deleteWellnessSymptomLog,
};
