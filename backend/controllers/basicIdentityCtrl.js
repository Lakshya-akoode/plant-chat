const BasicIdentity = require("../models/basicIdentity");

// create
const createBasicIdentity = async (req, res) => {
  try {
    console.log("req.body");
    console.log(req.body);
    const { userId } = req.body;

    let basicIdentity = await BasicIdentity.findOne({ userId });
    if (basicIdentity) {
      basicIdentity = await BasicIdentity.findOneAndUpdate(
        { userId },
        req.body,
        { new: true }
      );
      return res.status(200).json({
        status: "success",
        message: "Basic identity updated successfully",
        data: basicIdentity,
        timestamp: new Date().toISOString(),
      });
    }

    basicIdentity = await BasicIdentity.create(req.body);
    res.status(201).json({
      status: "success",
      message: "Basic identity created successfully",
      data: basicIdentity,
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
const getAllBasicIdentity = async (req, res) => {
  try {
    const basicIdentity = await BasicIdentity.find();
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: basicIdentity,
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
const getBasicIdentityById = async (req, res) => {
  try {
    const basicIdentity = await BasicIdentity.findById(req.params.id);
    if (!basicIdentity)
      return res.status(404).json({
        status: "error",
        message: "Basic identity not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: basicIdentity,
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
const updateBasicIdentity = async (req, res) => {
  try {
    const basicIdentity = await BasicIdentity.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!basicIdentity)
      return res.status(404).json({
        status: "error",
        message: "Basic identity not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Basic identity updated successfully",
      data: basicIdentity,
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
const deleteBasicIdentity = async (req, res) => {
  try {
    const basicIdentity = await BasicIdentity.findByIdAndDelete(req.params.id);
    if (!basicIdentity)
      return res.status(404).json({
        status: "error",
        message: "Basic identity not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Basic identity deleted successfully",
      data: basicIdentity,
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
  createBasicIdentity,
  getAllBasicIdentity,
  getBasicIdentityById,
  updateBasicIdentity,
  deleteBasicIdentity,
};
