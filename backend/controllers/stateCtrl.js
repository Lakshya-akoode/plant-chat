const State = require("../models/state");
const Country = require("../models/country");

//create
const createState = async (req, res) => {
  try {
    const { name } = req.body;
    const existing = await State.findOne({ name });
    if (existing) {
      return res.status(404).json({
        status: "error",
        message: "State already exists",
        timestamp: new Date().toISOString(),
      });
    }
    const state = await State.create(req.body);
    res.status(201).json({
      status: "success",
      message: "State created successfully",
      data: state,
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
const getAllState = async (req, res) => {
  try {
    let limit = 10;
    let page = 1;

    if (req.query.limit) limit = parseInt(req.query.limit);
    if (req.query.page) page = parseInt(req.query.page);

    const [states, totalCount] = await Promise.all([
      State.find()
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      State.countDocuments(),
    ]);

    res.status(200).json({
      items: states,
      totalCount: totalCount,
      currentPage: page,
      totalPages: Math.ceil(totalCount / limit),
      timestamp: new Date().toISOString(),
    });
  } catch (e) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch states",
      code: 500,
      errors: e.message,
      timestamp: new Date().toISOString(),
    });
  }
};

//get by id
const getStateById = async (req, res) => {
  try {
    const state = await State.findById(req.params.id);
    if (!state) {
      return res.status(404).json({
        status: "error",
        message: "State not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }

    res.status(200).json({
      status: "success",
      message: "State fetched successfully",
      data: state,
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

//get state by country id
const getStatesByCountryId = async (req, res) => {
  try {
    let { countryId } = req.params;

    const country = await Country.findOne({ id: countryId });
    if (!country) {
      return res.status(404).json({
        status: "error",
        message: "Country not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }

    const states = await State.find({ country_id: countryId });

    if (!states || states.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "No states found for this country",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }

    res.status(200).json({
      status: "success",
      message: "States fetched successfully",
      data: states,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

//update
const updateState = async (req, res) => {
  try {
    const state = await State.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!state) {
      return res.status(404).json({
        status: "error",
        message: "State not found",
        code: 404,
        timestamp: new Date().toISOString,
      });
    }

    res.status(200).json({
      status: "success",
      message: "State updated successfully",
      data: state,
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

//delete
const deleteState = async (req, res) => {
  try {
    const state = await State.findByIdAndDelete(req.params.id);
    if (!state) {
      return res.status(404).json({
        status: "error",
        message: "State not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }

    res.status(200).json({
      status: "success",
      message: "State deleted successfully",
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
  createState,
  getAllState,
  getStateById,
  getStatesByCountryId,
  updateState,
  deleteState,
};
