const Country = require("../models/country");

//create
const createCountry = async (req, res) => {
  try {
    const { name } = req.body;
    const existing = await Country.findOne({ name });
    if (existing) {
      return res.status(404).json({
        status: "error",
        message: "Country already exists",
        timestamp: new Date().toISOString(),
      });
    }
    const country = await Country.create(req.body);
    res.status(201).json({
      status: "success",
      message: "Country created successfully",
      data: country,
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
const getAllCountry = async (req, res) => {
  try {
    let limit = 10;
    let page = 1;

    if (req.query.limit) limit = parseInt(req.query.limit);
    if (req.query.page) page = parseInt(req.query.page);

    const [countries, totalCount] = await Promise.all([
      Country.find()
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      Country.countDocuments(),
    ]);

    res.status(200).json({
      items: countries,
      totalCount: totalCount,
      currentPage: page,
      totalPages: Math.ceil(totalCount / limit),
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch countries",
      code: 500,
      errors: e.message,
      timestamp: new Date().toISOString(),
    });
  }
};

//get by id
const getCountryById = async (req, res) => {
  try {
    const country = await Country.findById(req.params.id);
    if (!country) {
      return res.status(404).json({
        status: "error",
        message: "country not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }

    res.status(200).json({
      status: "success",
      message: "country fetched successfully",
      data: country,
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
const updateCountry = async (req, res) => {
  try {
    const country = await Country.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!country) {
      return res.status(404).json({
        status: "error",
        message: "Country not found",
        code: 404,
        timestamp: new Date().toISOString,
      });
    }

    res.status(200).json({
      status: "success",
      message: "country updated successfully",
      data: country,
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

//delete country
const deleteCountry = async (req, res) => {
  try {
    const country = await Country.findByIdAndDelete(req.params.id);
    if (!country) {
      return res.status(404).json({
        status: "error",
        message: "country not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }

    res.status(200).json({
      status: "success",
      message: "country deleted successfully",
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
  createCountry,
  getAllCountry,
  getCountryById,
  updateCountry,
  deleteCountry,
};
