const EducationOccupation = require("../models/educationOccupation");

// create
const createEducationOccupation = async (req, res) => {
  try {
    const educationOccupation = await EducationOccupation.create(req.body);
    res.status(200).json(educationOccupation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get all
const getAllEducationOccupation = async (req, res) => {
  try {
    const educationOccupation = await EducationOccupation.find();
    res.status(200).json(educationOccupation);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// get by id
const getEducationOccupationById = async (req, res) => {
  try {
    const educationOccupation = await EducationOccupation.findById(req.params.id);
    if (!educationOccupation)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(educationOccupation);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// update
const updateEducationOccupation = async (req, res) => {
  try {
    const educationOccupation = await EducationOccupation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!educationOccupation)
      return res.status(404).json({
        message: "Not Found",
      });
    res.status(200).json(educationOccupation);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// delete
const deleteEducationOccupation = async (req, res) => {
  try {
    const educationOccupation = await EducationOccupation.findByIdAndDelete(req.params.id);
    if (!educationOccupation)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(educationOccupation);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  createEducationOccupation,
  getAllEducationOccupation,
  getEducationOccupationById,
  updateEducationOccupation,
  deleteEducationOccupation,
};
