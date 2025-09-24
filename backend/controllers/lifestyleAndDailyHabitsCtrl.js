const LifestyleAndDailyHabits = require("../models/lifestyleAndDailyHabits");

// create
const createLifestyleAndDailyHabits = async (req, res) => {
  try {
    const { userId } = req.body;

    const existing = await LifestyleAndDailyHabits.findOne({ userId });
    if (existing) {
      return res.status(400).json({
        status: "error",
        message: "Lifestyle And Daily Habits for this user already exists",
        timestamp: new Date().toISOString(),
      });
    }

    const lifestyleAndDailyHabits = await LifestyleAndDailyHabits.create(req.body);
    res.status(200).json({
      status: "success",
      message: "Lifestyle And Daily Habits created successfully",
      data: lifestyleAndDailyHabits,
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
const getAllLifestyleAndDailyHabits = async (req, res) => {
  try {
    const lifestyleAndDailyHabits = await LifestyleAndDailyHabits.find();
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: lifestyleAndDailyHabits,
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
const getLifestyleAndDailyHabitsById = async (req, res) => {
  try {
    const lifestyleAndDailyHabits = await LifestyleAndDailyHabits.findById(req.params.id);
    if (!lifestyleAndDailyHabits)
      return res.status(404).json({
        status: "error",
        message: "Lifestyle And Daily Habits not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: lifestyleAndDailyHabits,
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
const updateLifestyleAndDailyHabits = async (req, res) => {
  try {
    const lifestyleAndDailyHabits = await LifestyleAndDailyHabits.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!lifestyleAndDailyHabits)
      return res.status(404).json({
        status: "error",
        message: "Lifestyle And Daily Habits not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Lifestyle And Daily Habits updated successfully",
      data: lifestyleAndDailyHabits,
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
const deleteLifestyleAndDailyHabits = async (req, res) => {
  try {
    const lifestyleAndDailyHabits = await LifestyleAndDailyHabits.findByIdAndDelete(req.params.id);
    if (!lifestyleAndDailyHabits)
      return res.status(404).json({
        status: "error",
        message: "Lifestyle And Daily Habits not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Lifestyle And Daily Habits deleted successfully",
      data: lifestyleAndDailyHabits,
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
  createLifestyleAndDailyHabits,
  getAllLifestyleAndDailyHabits,
  getLifestyleAndDailyHabitsById,
  updateLifestyleAndDailyHabits,
  deleteLifestyleAndDailyHabits,
};
