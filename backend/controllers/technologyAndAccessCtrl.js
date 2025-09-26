const TechnologyAndAccess = require("../models/technologyAndAccess");

// create
const createTechnologyAndAccess = async (req, res) => {
  try {
    const { userId } = req.body;

    let technologyAndAccess = await TechnologyAndAccess.findOne({ userId });
    if (technologyAndAccess) {
      technologyAndAccess = await TechnologyAndAccess.findOneAndUpdate(
        { userId },
        req.body,
        { new: true }
      );
      return res.status(200).json({
        status: "success",
        message: "Technology and Access updated successfully",
        data: technologyAndAccess,
        timestamp: new Date().toISOString(),
      });
    }

    technologyAndAccess = await TechnologyAndAccess.create(req.body);
    res.status(201).json({
      status: "success",
      message: "Technology And Access created successfully",
      data: technologyAndAccess,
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
const getAllTechnologyAndAccess = async (req, res) => {
  try {
    const technologyAndAccess = await TechnologyAndAccess.find();
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: technologyAndAccess,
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
const getTechnologyAndAccessById = async (req, res) => {
  try {
    const { userId } = req.params;
    const technologyAndAccess = await TechnologyAndAccess.findOne({ userId });
    if (!technologyAndAccess)
      return res.status(404).json({
        status: "error",
        message: "Technology And Access not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: technologyAndAccess,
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
const updateTechnologyAndAccess = async (req, res) => {
  try {
    const technologyAndAccess = await TechnologyAndAccess.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!technologyAndAccess)
      return res.status(404).json({
        status: "error",
        message: "Technology And Access not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Technology And Access updated successfully",
      data: technologyAndAccess,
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
const deleteTechnologyAndAccess = async (req, res) => {
  try {
    const technologyAndAccess = await TechnologyAndAccess.findByIdAndDelete(
      req.params.id
    );
    if (!technologyAndAccess)
      return res.status(404).json({
        status: "error",
        message: "Technology And Access not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Technology And Access deleted successfully",
      data: technologyAndAccess,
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
  createTechnologyAndAccess,
  getAllTechnologyAndAccess,
  getTechnologyAndAccessById,
  updateTechnologyAndAccess,
  deleteTechnologyAndAccess,
};
