const LifestyleActivityLog = require("../models/lifestyleActivityLog");

// create
const createLifestyleActivityLog = async (req, res) => {
  try {
    const lifestyleActivityLog = await LifestyleActivityLog.create(req.body);
    res.status(200).json(lifestyleActivityLog);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//get all
const getAllLifestyleActivityLog = async (req, res) => {
  try {
    const lifestyleActivityLog = await LifestyleActivityLog.find();
    res.status(200).json(lifestyleActivityLog);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

//get by id
const getLifestyleActivityLogById = async (req, res) => {
  try {
    const lifestyleActivityLog = await LifestyleActivityLog.findById(
      req.params.id
    );
    if (!lifestyleActivityLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(lifestyleActivityLog);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

//update
const updateLifestyleActivityLog = async (req, res) => {
  try {
    const lifestyleActivityLog = await LifestyleActivityLog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!lifestyleActivityLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(lifestyleActivityLog);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

//delete
const deleteLifestyleActivityLog = async (req, res) => {
  try {
    const lifestyleActivityLog = await LifestyleActivityLog.findByIdAndDelete(
      req.params.id
    );
    if (!lifestyleActivityLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(lifestyleActivityLog);
  } catch (err) {
    res.status(500).json({
      message: err.message,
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
