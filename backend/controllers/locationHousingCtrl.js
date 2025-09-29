const LocationHousing = require("../models/locationHousing");

// create
const createLocationHousing = async (req, res) => {
  try {
    const { userId } = req.body;

    let locationHousing = await LocationHousing.findOne({ userId });
    if (locationHousing) {
      locationHousing = await LocationHousing.findOneAndUpdate(
        { userId },
        req.body,
        { new: true }
      );
      return res.status(200).json({
        status: "success",
        message: "Location Housing updated successfully",
        data: locationHousing,
        timestamp: new Date().toISOString(),
      });
    }

    locationHousing = await LocationHousing.create(req.body);
    res.status(201).json({
      status: "success",
      message: "Location Housing created successfully",
      data: locationHousing,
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
const getAllLocationHousing = async (req, res) => {
  try {
    const locationHousing = await LocationHousing.find();
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: locationHousing,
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
const getLocationHousingById = async (req, res) => {
  try {
    const { userId } = req.params;
    const locationHousing = await LocationHousing.findOne({ userId });
    if (!locationHousing)
      return res.status(404).json({
        status: "error",
        message: "Location Housing not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: locationHousing,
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
const updateLocationHousing = async (req, res) => {
  try {
    const locationHousing = await LocationHousing.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!locationHousing)
      return res.status(404).json({
        status: "error",
        message: "Location Housing not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Location Housing updated successfully",
      data: locationHousing,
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
const deleteLocationHousing = async (req, res) => {
  try {
    const locationHousing = await LocationHousing.findByIdAndDelete(
      req.params.id
    );
    if (!locationHousing)
      return res.status(404).json({
        status: "error",
        message: "Location Housing not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Location Housing deleted successfully",
      data: locationHousing,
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
  createLocationHousing,
  getAllLocationHousing,
  getLocationHousingById,
  updateLocationHousing,
  deleteLocationHousing,
};
