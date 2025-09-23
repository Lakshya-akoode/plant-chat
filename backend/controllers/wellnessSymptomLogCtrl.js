const WellnessSymptomLog = require("../models/wellnessSymptomLog");

// create
const createWellnessSymptomLog = async (req, res) => {
  try {
    const wellnessSymptomLog = await WellnessSymptomLog.create(req.body);
    res.status(200).json(wellnessSymptomLog);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//get all
const getAllWellnessSymptomLog = async (req, res) => {
  try {
    const wellnessSymptomLog = await WellnessSymptomLog.find();
    res.status(200).json(wellnessSymptomLog);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

//get by id
const getWellnessSymptomLogById = async (req, res) => {
  try {
    const wellnessSymptomLog = await WellnessSymptomLog.findById(req.params.id);
    if (!wellnessSymptomLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(wellnessSymptomLog);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

//update
const updateWellnessSymptomLog = async (req, res) => {
  try {
    const wellnessSymptomLog = await WellnessSymptomLog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!wellnessSymptomLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(wellnessSymptomLog);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

//delete
const deleteWellnessSymptomLog = async (req, res) => {
  try {
    const wellnessSymptomLog = await WellnessSymptomLog.findByIdAndDelete(
      req.params.id
    );
    if (!wellnessSymptomLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(wellnessSymptomLog);
  } catch (err) {
    res.status(500).json({
      message: err.message,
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
