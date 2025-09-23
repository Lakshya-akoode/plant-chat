const LocationHousing = require("../models/locationHousing");

//create
const createLocationHousing = async (req, res) => {
  try {
    const locationHousing = await LocationHousing.create(req.body);
    res.status(200).json(locationHousing);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// get all
const getAllLocationHousing = async (req, res) => {
  try {
    const locationHousing = await LocationHousing.find();
    res.status(200).json(locationHousing);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//get by id
const getLocationHousingById = async (req, res) => {
  try {
    const locationHousing = await LocationHousing.findById(req.params.id);
    if (!locationHousing)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(locationHousing);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//update
const updateLocationHousing = async (req, res) => {
  try {
    const locationHousing = await LocationHousing.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!locationHousing)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(locationHousing);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

//delete
const deleteLocationHousing = async (req, res) => {
  try {
    const locationHousing = await LocationHousing.findByIdAndDelete(
      req.params.id
    );
    if (!locationHousing)
      return res.status(404).json({
        message: "not found",
      });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  createLocationHousing,
  getAllLocationHousing,
  getLocationHousingById,
  updateLocationHousing,
  deleteLocationHousing
};
