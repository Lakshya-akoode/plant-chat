const City = require("../models/city");

//create
const createCity = async (req, res) => {
  try {
    const { name } = req.body;
    const existing = await City.findOne({ name });
    if (existing) {
      return res.status(404).json({
        status: "error",
        message: "City already exists",
        timestamp: new Date().toISOString(),
      });
    }
    const city = await City.create(req.body);
    res.status(201).json({
      status: "success",
      message: "City created successfully",
      data: city,
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: e.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

//get all
const getAllCity = async (req, res) => {
  try {
    let limit = 10;
    let page = 1;

    if (req.query.limit) limit = parseInt(req.query.limit);
    if (req.query.page) page = parseInt(req.query.page);

    const [cities, totalCount] = await Promise.all([
      City.find()
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      City.countDocuments(),
    ]);

    res.status(200).json({
      items: cities,
      totalCount: totalCount,
      currentPage: page,
      totalPages: Math.ceil(totalCount / limit),
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch cities",
      code: 500,
      errors: e.message,
      timestamp: new Date().toISOString(),
    });
  }
};

//get by id
const getCityById = async (req, res) => {
  try {
    const city = await City.findById(req.params.id);
    if (!city) {
      return res.status(404).json({
        status: "error",
        message: "city not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }

    res.status(200).json({
      status: "success",
      message: "city fetched successfully",
      data: city,
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: e.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

//update
const updateCity = async (req, res) => {
  try {
    const city = await City.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!city) {
      return res.status(404).json({
        status: "error",
        message: "City not found",
        code: 404,
        timestamp: new Date().toISOString,
      });
    }

    res.status(200).json({
      status: "success",
      message: "city updated successfully",
      data: city,
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: e.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

//delete city
const deleteCity = async (req, res) => {
  try {
    const city = await City.findByIdAndDelete(req.params.id);
    if (!city) {
      return res.status(404).json({
        status: "error",
        message: "city not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }

    res.status(200).json({
      status: "success",
      message: "city deleted successfully",
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: e.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

module.exports = {
  createCity,
  getAllCity,
  getCityById,
  updateCity,
  deleteCity,
};
