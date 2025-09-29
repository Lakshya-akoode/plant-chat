const DietLog = require("../models/dietLog");
const dietNutrition = require("../models/dietNutrition");

// create
const createDietLog = async (req, res) => {
  try {
    const { userId } = req.body;

    let dietLog = await DietLog.findOne({ userId });
    if (dietLog) {
      dietLog = await DietLog.findOneAndUpdate({ userId }, req.body, {
        new: true,
      });
      return res.status(200).json({
        status: "success",
        message: "Diet Log updated successfully",
        data: dietNutrition,
        timestamp: new Date().toISOString(),
      });
    }

    dietLog = await DietLog.create(req.body);
    res.status(201).json({
      status: "success",
      message: "Diet Log created successfully",
      data: dietLog,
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
const getAllDietLog = async (req, res) => {
  try {
    const dietLog = await DietLog.find();
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: dietLog,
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
const getDietLogById = async (req, res) => {
  try {
    const { userId } = req.params;
    const dietLog = await DietLog.findOne({ userId });
    if (!dietLog)
      return res.status(404).json({
        status: "error",
        message: "Diet Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: dietLog,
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
const updateDietLog = async (req, res) => {
  try {
    const dietLog = await DietLog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!dietLog)
      return res.status(404).json({
        status: "error",
        message: "Diet Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Diet Log updated successfully",
      data: dietLog,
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
const deleteDietLog = async (req, res) => {
  try {
    const dietLog = await DietLog.findByIdAndDelete(req.params.id);
    if (!dietLog)
      return res.status(404).json({
        status: "error",
        message: "Diet Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Diet Log deleted successfully",
      data: dietLog,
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
  createDietLog,
  getAllDietLog,
  getDietLogById,
  updateDietLog,
  deleteDietLog,
};
