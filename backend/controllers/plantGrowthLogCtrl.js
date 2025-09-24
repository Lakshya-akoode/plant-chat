const PlantGrowthLog = require("../models/plantGrowthLog");

// create
const createPlantGrowthLog = async (req, res) => {
  try {
    const { userId } = req.body;

    const existing = await PlantGrowthLog.findOne({ userId });
    if (existing) {
      return res.status(400).json({
        status: "error",
        message: "Plant Growth Log for this user already exists",
        timestamp: new Date().toISOString(),
      });
    }

    const plantGrowthLog = await PlantGrowthLog.create(req.body);
    res.status(200).json({
      status: "success",
      message: "Plant Growth Log created successfully",
      data: plantGrowthLog,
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
const getAllPlantGrowthLog = async (req, res) => {
  try {
    const plantGrowthLog = await PlantGrowthLog.find();
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: plantGrowthLog,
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
const getPlantGrowthLogById = async (req, res) => {
  try {
    const plantGrowthLog = await PlantGrowthLog.findById(req.params.id);
    if (!plantGrowthLog)
      return res.status(404).json({
        status: "error",
        message: "Plant Growth Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: plantGrowthLog,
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
const updatePlantGrowthLog = async (req, res) => {
  try {
    const plantGrowthLog = await PlantGrowthLog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!plantGrowthLog)
      return res.status(404).json({
        status: "error",
        message: "Plant Growth Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Plant Growth Log updated successfully",
      data: plantGrowthLog,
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
const deletePlantGrowthLog = async (req, res) => {
  try {
    const plantGrowthLog = await PlantGrowthLog.findByIdAndDelete(
      req.params.id
    );
    if (!plantGrowthLog)
      return res.status(404).json({
        status: "error",
        message: "Plant Growth Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Plant Growth Log deleted successfully",
      data: plantGrowthLog,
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
  createPlantGrowthLog,
  getAllPlantGrowthLog,
  getPlantGrowthLogById,
  updatePlantGrowthLog,
  deletePlantGrowthLog,
};
