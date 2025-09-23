const DietLog = require("../models/dietLog");

//create
const createDietLog = async (req, res) => {
  try {
    const dietLog = await DietLog.create(req.body);
    res.status(200).json(dietLog);
  } catch (e) {
    res.status(500).json({
      message: e.message,
    });
  }
};

//get all
const getAllDietLog = async (req, res) => {
  try {
    const dietLog = await DietLog.find();
    res.status(200).json(dietLog);
  } catch (e) {
    res.status(500).json({
      message: e.message,
    });
  }
};

//get by id
const getDietLogById = async (req, res) => {
  try {
    const dietLog = await DietLog.findById(req.params.id);
    if (!dietLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(dietLog);
  } catch (e) {
    res.status(500).json({
      message: e.message,
    });
  }
};

//update
const updateDietLog = async (req, res) => {
  try {
    const dietLog = await DietLog.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!dietLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(dietLog);
  } catch (e) {
    res.status(500).json({
      message: e.message,
    });
  }
};

//delete
const deleteDietLog = async (req, res) => {
  try {
    const dietLog = await DietLog.findByIdAndDelete(req.params.id);
    if (!dietLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(dietLog);
  } catch (e) {
    res.status(500).json({
      message: e.message,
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
