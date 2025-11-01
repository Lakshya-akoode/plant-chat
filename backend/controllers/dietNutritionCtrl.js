const DietNutrition = require("../models/dietNutrition");

// create
const createDietNutrition = async (req, res) => {
  try {
    console.log("req.body");
    console.log(req.body);
    
    // Process the request body
    const processedBody = { ...req.body };
    
    try {
      // Handle favoriteFoodCategories field (array)
      if (processedBody.favoriteFoodCategories && typeof processedBody.favoriteFoodCategories === 'string') {
        processedBody.favoriteFoodCategories = JSON.parse(processedBody.favoriteFoodCategories);
      }
      
      // Handle supplementTypes field (array)
      if (processedBody.supplementTypes && typeof processedBody.supplementTypes === 'string') {
        processedBody.supplementTypes = JSON.parse(processedBody.supplementTypes);
      }
      
      // Handle boolean field
      if (processedBody.dietNutritionCompleted !== undefined) {
        processedBody.dietNutritionCompleted = processedBody.dietNutritionCompleted === 'true' || processedBody.dietNutritionCompleted === true;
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

    let dietNutrition = await DietNutrition.findOne({ userId });
    if (dietNutrition) {
      dietNutrition = await DietNutrition.findOneAndUpdate(
        { userId },
        processedBody,
        {
          new: true,
        }
      );
      return res.status(200).json({
        status: "success",
        message: "Diet Nutrition updated successfully",
        data: dietNutrition,
        timestamp: new Date().toISOString(),
      });
    }

    dietNutrition = await DietNutrition.create(processedBody);
    res.status(201).json({
      status: "success",
      message: "Diet Nutrition created successfully",
      data: dietNutrition,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error creating/updating diet nutrition:", error);
    res.status(500).json({
      status: "error",
      message: "Invalid request parameters",
      code: 400,
      errors: error.errors || error.message,
      timestamp: new Date().toISOString(),
    });
  }
};

// get all
const getAllDietNutrition = async (req, res) => {
  try {
    const dietNutrition = await DietNutrition.find();
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: dietNutrition,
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
const getDietNutritionById = async (req, res) => {
  try {
    const { userId } = req.params;
    const dietNutrition = await DietNutrition.findOne({ userId });
    if (!dietNutrition)
      return res.status(404).json({
        status: "error",
        message: "Diet Nutrition not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: dietNutrition,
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
const updateDietNutrition = async (req, res) => {
  try {
    const dietNutrition = await DietNutrition.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!dietNutrition)
      return res.status(404).json({
        status: "error",
        message: "Diet Nutrition not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Diet Nutrition updated successfully",
      data: dietNutrition,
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
const deleteDietNutrition = async (req, res) => {
  try {
    const dietNutrition = await dietNutrition.findByIdAndDelete(req.params.id);
    if (!dietNutrition)
      return res.status(404).json({
        status: "error",
        message: "Diet Nutrition not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Diet Nutrition deleted successfully",
      data: dietNutrition,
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
  createDietNutrition,
  getAllDietNutrition,
  getDietNutritionById,
  updateDietNutrition,
  deleteDietNutrition,
};
