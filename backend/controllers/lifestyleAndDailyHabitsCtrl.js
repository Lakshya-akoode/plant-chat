const LifestyleAndDailyHabits = require("../models/lifestyleAndDailyHabits");

// create
const createLifestyleAndDailyHabits = async (req, res) => {
  try {
    const lifestyleAndDailyHabits = await LifestyleAndDailyHabits.create(req.body);
    res.status(200).json(lifestyleAndDailyHabits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get all
const getAllLifestyleAndDailyHabits = async (req, res) => {
  try {
    const lifestyleAndDailyHabits = await LifestyleAndDailyHabits.find();
    res.status(200).json(lifestyleAndDailyHabits);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// get by id
const getLifestyleAndDailyHabitsById = async (req, res) => {
  try {
    const lifestyleAndDailyHabits = await LifestyleAndDailyHabits.findById(req.params.id);
    if (!lifestyleAndDailyHabits)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(lifestyleAndDailyHabits);
  } catch (err) {
    res.status(500).json({
      message: err.message,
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
        message: "Not Found",
      });
    res.status(200).json(lifestyleAndDailyHabits);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// delete
const deleteLifestyleAndDailyHabits = async (req, res) => {
  try {
    const lifestyleAndDailyHabits = await LifestyleAndDailyHabits.findByIdAndDelete(req.params.id);
    if (!lifestyleAndDailyHabits)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(lifestyleAndDailyHabits);
  } catch (err) {
    res.status(500).json({
      message: err.message,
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
