const PlantExtractUseLog = require("../models/plantExtractUseLog");

//create
const createPlantExtractUseLog = async (req, res) => {
  try {
    const plantExtractUseLog = await PlantExtractUseLog.create(req.body);
    res.status(200).json(plantExtractUseLog);
  } catch (e) {
    res.status(500).json({
      message: e.message,
    });
  }
};

//get all
const getAllPlantExtractUseLog = async (req, res) => {
  try {
    const plantExtractUseLog = await PlantExtractUseLog.find();
    res.status(200).json(plantExtractUseLog);
  } catch (e) {
    res.status(500).json({
      message: e.message,
    });
  }
};

//get by id
const getPlantExtractUseLogById = async (req, res) => {
  try {
    const plantExtractUseLog = await PlantExtractUseLog.findById(req.params.id);
    if (!plantExtractUseLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(plantExtractUseLog);
  } catch (e) {
    res.status(500).json({
      message: e.message,
    });
  }
};

//update
const updatePlantExtractUseLog = async (req, res) => {
  try {
    const plantExtractUseLog = await PlantExtractUseLog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!plantExtractUseLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(plantExtractUseLog);
  } catch (e) {
    res.status(500).json({
      message: e.message,
    });
  }
};

//delete
const deletePlantExtractUseLog = async (req, res) => {
  try {
    const plantExtractUseLog = await PlantExtractUseLog.findByIdAndDelete(
      req.params.id
    );
    if (!plantExtractUseLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(plantExtractUseLog);
  } catch (e) {
    res.status(500).json({
      message: e.message,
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
