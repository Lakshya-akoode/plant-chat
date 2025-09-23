const PlantGrowthLog = require("../models/plantGrowthLog");

// create
const createPlantGrowthLog = async (req, res) => {
  try {
    const plantGrowthLog = await PlantGrowthLog.create(req.body);
    res.status(200).json(plantGrowthLog);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//get all
const getAllPlantGrowthLog = async (req, res) => {
  try {
    const plantGrowthLog = await PlantGrowthLog.find();
    res.status(200).json(plantGrowthLog);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

//get by id
const getPlantGrowthLogById = async (req, res) => {
  try {
    const plantGrowthLog = await PlantGrowthLog.findById(req.params.id);
    if (!plantGrowthLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(plantGrowthLog);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

//update
const updatePlantGrowthLog = async (req, res) => {
  try {
    const plantGrowthLog = await PlantGrowthLog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!plantGrowthLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(plantGrowthLog);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

//delete
const deletePlantGrowthLog = async (req, res) => {
  try {
    const plantGrowthLog = await PlantGrowthLog.findByIdAndDelete(
      req.params.id
    );
    if (!plantGrowthLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(plantGrowthLog);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  createPlantGrowthLog,
  getAllPlantGrowthLog,
  getPlantGrowthLogById,
  updatePlantGrowthLog,
  deletePlantGrowthLog
};
