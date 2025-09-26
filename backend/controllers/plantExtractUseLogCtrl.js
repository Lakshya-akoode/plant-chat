const PlantExtractUseLog = require("../models/plantExtractUseLog");

// create
const createPlantExtractUseLog = async (req, res) => {
  try {
    const { userId } = req.body;

    let plantExtractUseLog = await PlantExtractUseLog.findOne({ userId });
    if (plantExtractUseLog) {
      plantExtractUseLog = await PlantExtractUseLog.findOneAndUpdate(
        { userId },
        req.body,
        { new: true }
      );
      return res.status(200).json({
        status: "success",
        message: "Plant extract use log updated successfully",
        data: plantExtractUseLog,
        timestamp: new Date().toISOString(),
      });
    }

    plantExtractUseLog = await PlantExtractUseLog.create(req.body);
    res.status(201).json({
      status: "success",
      message: "Plant Extract Use Log created successfully",
      data: plantExtractUseLog,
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
const getAllPlantExtractUseLog = async (req, res) => {
  try {
    const plantExtractUseLog = await PlantExtractUseLog.find();
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: plantExtractUseLog,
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
const getPlantExtractUseLogById = async (req, res) => {
  try {
    const { userId } = req.params;
    const plantExtractUseLog = await PlantExtractUseLog.findOne({ userId });
    if (!plantExtractUseLog)
      return res.status(404).json({
        status: "error",
        message: "Plant Extract Use Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: plantExtractUseLog,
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
const updatePlantExtractUseLog = async (req, res) => {
  try {
    const plantExtractUseLog = await PlantExtractUseLog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!plantExtractUseLog)
      return res.status(404).json({
        status: "error",
        message: "Plant Extract Use Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Plant Extract Use Log updated successfully",
      data: plantExtractUseLog,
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
const deletePlantExtractUseLog = async (req, res) => {
  try {
    const plantExtractUseLog = await PlantExtractUseLog.findByIdAndDelete(
      req.params.id
    );
    if (!plantExtractUseLog)
      return res.status(404).json({
        status: "error",
        message: "Plant Extract Use Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Plant Extract Use Log deleted successfully",
      data: plantExtractUseLog,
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
  createPlantExtractUseLog,
  getAllPlantExtractUseLog,
  getPlantExtractUseLogById,
  updatePlantExtractUseLog,
  deletePlantExtractUseLog,
};
