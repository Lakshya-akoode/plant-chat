const PlantInteractionForm = require("../models/plantInteractionForm");

// create
const createPlantInteractionForm = async (req, res) => {
  try {
    console.log("req.body", req.body);
    
    const processedBody = { ...req.body };
    
    // Handle any JSON stringified fields if needed
    // For now, all fields are simple strings, so no special processing needed
    
    const { userId } = processedBody;

    let plantInteractionForm = await PlantInteractionForm.findOne({ userId });
    if (plantInteractionForm) {
      plantInteractionForm = await PlantInteractionForm.findOneAndUpdate(
        { userId },
        processedBody,
        { new: true }
      );
      return res.status(200).json({
        status: "success",
        message: "Plant Interaction Form updated successfully",
        data: plantInteractionForm,
        timestamp: new Date().toISOString(),
      });
    }

    plantInteractionForm = await PlantInteractionForm.create(processedBody);
    res.status(201).json({
      status: "success",
      message: "Plant Interaction Form created successfully",
      data: plantInteractionForm,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error in createPlantInteractionForm:", error);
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
const getAllPlantInteractionForm = async (req, res) => {
  try {
    const plantInteractionForm = await PlantInteractionForm.find();
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: plantInteractionForm,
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
const getPlantInteractionFormById = async (req, res) => {
  try {
    const { userId } = req.params;
    const plantInteractionForm = await PlantInteractionForm.findOne({ userId });
    if (!plantInteractionForm)
      return res.status(404).json({
        status: "error",
        message: "Plant Interaction Form not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: plantInteractionForm,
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
const updatePlantInteractionForm = async (req, res) => {
  try {
    const plantInteractionForm = await PlantInteractionForm.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!plantInteractionForm)
      return res.status(404).json({
        status: "error",
        message: "Plant Interaction Form not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Plant Interaction Form updated successfully",
      data: plantInteractionForm,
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
const deletePlantInteractionForm = async (req, res) => {
  try {
    const plantInteractionForm = await PlantInteractionForm.findByIdAndDelete(
      req.params.id
    );
    if (!plantInteractionForm)
      return res.status(404).json({
        status: "error",
        message: "Plant Interaction Form not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Plant Interaction Form deleted successfully",
      data: plantInteractionForm,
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
  createPlantInteractionForm,
  getAllPlantInteractionForm,
  getPlantInteractionFormById,
  updatePlantInteractionForm,
  deletePlantInteractionForm,
};


