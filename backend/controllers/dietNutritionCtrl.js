const DietNutrition = require("../models/dietNutrition");

// create
const createDietNutrition = async (req, res) => {
  try {
    const dietNutrition = await DietNutrition.create(req.body);
    res.status(200).json(dietNutrition);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get all
const getAllDietNutrition = async (req, res) => {
  try {
    const dietNutrition = await DietNutrition.find();
    res.status(200).json(dietNutrition);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// get by id
const getDietNutritionById = async (req, res) => {
  try {
    const dietNutrition = await DietNutrition.findById(req.params.id);
    if (!dietNutrition)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(dietNutrition);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// update
const updateDietNutrition = async (req, res) => {
  try {
    const dietNutrition = await DietNutrition.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!dietNutrition)
      return res.status(404).json({
        message: "Not Found",
      });
    res.status(200).json(dietNutrition);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// delete
const deleteDietNutrition = async (req, res) => {
  try {
    const dietNutrition = await DietNutrition.findByIdAndDelete(req.params.id);
    if (!dietNutrition)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(dietNutrition);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  createDietNutrition,
  getAllDietNutrition,
  getDietNutritionById,
  updateDietNutrition,
  deleteDietNutrition,
};
