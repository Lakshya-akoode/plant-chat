const PlantInteraction = require("../models/plantInteraction");

// create
const createPlantInteraction = async (req, res) => {
  try {
    const plantInteraction = await PlantInteraction.create(req.body);
    res.status(200).json(plantInteraction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get all
const getAllPlantInteraction = async (req, res) => {
  try {
    const plantInteraction = await PlantInteraction.find();
    res.status(200).json(plantInteraction);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// get by id
const getPlantInteractionById = async (req, res) => {
  try {
    const plantInteraction = await PlantInteraction.findById(req.params.id);
    if (!plantInteraction)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(plantInteraction);
  } catch (err) {
    res.status(500).json({
      message: err.message,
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
        message: "Not Found",
      });
    res.status(200).json(plantInteraction);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// delete
const deletePlantInteraction = async (req, res) => {
  try {
    const plantInteraction = await PlantInteraction.findByIdAndDelete(req.params.id);
    if (!plantInteraction)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(plantInteraction);
  } catch (err) {
    res.status(500).json({
      message: err.message,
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