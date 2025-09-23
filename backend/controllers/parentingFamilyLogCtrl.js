const ParentingFamilyLog = require("../models/parentingFamilyLog");

// create
const createParentingFamilyLog = async (req, res) => {
  try {
    const parentingFamilyLog = await ParentingFamilyLog.create(req.body);
    res.status(200).json(parentingFamilyLog);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//get all
const getAllParentingFamilyLog = async (req, res) => {
  try {
    const parentingFamilyLog = await ParentingFamilyLog.find();
    res.status(200).json(parentingFamilyLog);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

//get by id
const getParentingFamilyLogById = async (req, res) => {
  try {
    const parentingFamilyLog = await ParentingFamilyLog.findById(req.params.id);
    if (!parentingFamilyLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(parentingFamilyLog);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

//update
const updateParentingFamilyLog = async (req, res) => {
  try {
    const parentingFamilyLog = await ParentingFamilyLog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!parentingFamilyLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(parentingFamilyLog);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

//delete
const deleteParentingFamilyLog = async (req, res) => {
  try {
    const parentingFamilyLog = await ParentingFamilyLog.findByIdAndDelete(
      req.params.id
    );
    if (!parentingFamilyLog)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(parentingFamilyLog);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  createParentingFamilyLog,
  getAllParentingFamilyLog,
  getParentingFamilyLogById,
  updateParentingFamilyLog,
  deleteParentingFamilyLog,
};
