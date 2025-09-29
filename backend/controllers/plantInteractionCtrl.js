const PlantInteraction = require("../models/plantInteraction");
const user = require("../models/user");

// create
const createPlantInteraction = async (req, res) => {
  try {
    const { userId } = req.body;

    let plantInteraction = await PlantInteraction.findOne({ userId });
    if (plantInteraction) {
      plantInteraction = await PlantInteraction.findOneAndUpdate(
        { userId },
        req.body,
        { new: true }
      );
      return res.status(200).json({
        status: "success",
        message: "Plant Interaction updated successfully",
        data: plantInteraction,
        timestamp: new Date().toISOString(),
      });
    }

    plantInteraction = await PlantInteraction.create(req.body);
    res.status(201).json({
      status: "success",
      message: "Plant Interaction created successfully",
      data: plantInteraction,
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
const getAllPlantInteraction = async (req, res) => {
  try {
    const plantInteraction = await PlantInteraction.find();
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: plantInteraction,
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
const getPlantInteractionById = async (req, res) => {
  try {
    const { userId } = req.params;
    const plantInteraction = await PlantInteraction.findOne({ userId });
    if (!plantInteraction)
      return res.status(404).json({
        status: "error",
        message: "Plant Interaction not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: plantInteraction,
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
const updatePlantInteraction = async (req, res) => {
  try {
    const plantInteraction = await PlantInteraction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!plantInteraction)
      return res.status(404).json({
        status: "error",
        message: "Plant Interaction not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Plant Interaction updated successfully",
      data: plantInteraction,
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
const deletePlantInteraction = async (req, res) => {
  try {
    const plantInteraction = await PlantInteraction.findByIdAndDelete(
      req.params.id
    );
    if (!plantInteraction)
      return res.status(404).json({
        status: "error",
        message: "Plant Interaction not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Plant Interaction deleted successfully",
      data: plantInteraction,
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
  createPlantInteraction,
  getAllPlantInteraction,
  getPlantInteractionById,
  updatePlantInteraction,
  deletePlantInteraction,
};
