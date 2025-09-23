const TechnologyAndAccess = require("../models/technologyAndAccess");

// create
const createTechnologyAndAccess = async (req, res) => {
  try {
    const technologyAndAccess = await TechnologyAndAccess.create(req.body);
    res.status(200).json(technologyAndAccess);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get all
const getAllTechnologyAndAccess = async (req, res) => {
  try {
    const technologyAndAccess = await TechnologyAndAccess.find();
    res.status(200).json(technologyAndAccess);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// get by id
const getTechnologyAndAccessById = async (req, res) => {
  try {
    const technologyAndAccess = await TechnologyAndAccess.findById(req.params.id);
    if (!technologyAndAccess)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(technologyAndAccess);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// update
const updateTechnologyAndAccess = async (req, res) => {
  try {
    const technologyAndAccess = await TechnologyAndAccess.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!technologyAndAccess)
      return res.status(404).json({
        message: "Not Found",
      });
    res.status(200).json(technologyAndAccess);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// delete
const deleteTechnologyAndAccess = async (req, res) => {
  try {
    const technologyAndAccess = await TechnologyAndAccess.findByIdAndDelete(
      req.params.id
    );
    if (!technologyAndAccess)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(technologyAndAccess);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  createTechnologyAndAccess,
  getAllTechnologyAndAccess,
  getTechnologyAndAccessById,
  updateTechnologyAndAccess,
  deleteTechnologyAndAccess,
};
