const LifestyleAndDailyHabits = require("../models/lifestyleAndDailyHabits");

// create
const createLifestyleAndDailyHabits = async (req, res) => {
  try {
    console.log("req.body");
    console.log(req.body);
    
    // Parse JSON strings for arrays and objects
    const processedBody = { ...req.body };
    
    try {
      // Handle exerciseType field (array)
      if (processedBody.exerciseType && typeof processedBody.exerciseType === 'string') {
        processedBody.exerciseType = JSON.parse(processedBody.exerciseType);
      }
      
      // Handle height field (object)
      if (processedBody.height && typeof processedBody.height === 'string') {
        processedBody.height = JSON.parse(processedBody.height);
      }
      
      // Handle weight field (object)
      if (processedBody.weight && typeof processedBody.weight === 'string') {
        processedBody.weight = JSON.parse(processedBody.weight);
      }
      
      // Handle boolean fields
      if (processedBody.LifestyleAndDailyHabitsCompleted !== undefined) {
        processedBody.LifestyleAndDailyHabitsCompleted = processedBody.LifestyleAndDailyHabitsCompleted === 'true';
      }
    } catch (parseError) {
      console.log("JSON Parse Error:", parseError);
      return res.status(400).json({
        status: "error",
        message: "Invalid JSON format in request data",
        code: 400,
        errors: parseError.message,
        timestamp: new Date().toISOString(),
      });
    }
    
    console.log("processedBody after parsing:");
    console.log(processedBody);
    
    const { userId } = processedBody;

    let lifestyleAndDailyHabits = await LifestyleAndDailyHabits.findOne({
      userId,
    });
    if (lifestyleAndDailyHabits) {
      lifestyleAndDailyHabits = await LifestyleAndDailyHabits.findOneAndUpdate(
        { userId },
        processedBody,
        { new: true }
      );
      return res.status(200).json({
        status: "success",
        message: "Lifestyle and Daily Habits updated successfully",
        data: lifestyleAndDailyHabits,
        timestamp: new Date().toISOString(),
      });
    }

    lifestyleAndDailyHabits = await LifestyleAndDailyHabits.create(processedBody);
    res.status(201).json({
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
    const { userId } = req.params;
    const lifestyleAndDailyHabits = await LifestyleAndDailyHabits.findOne({
      userId,
    });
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
    const lifestyleAndDailyHabits =
      await LifestyleAndDailyHabits.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
      });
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
    const lifestyleAndDailyHabits =
      await LifestyleAndDailyHabits.findByIdAndDelete(req.params.id);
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
