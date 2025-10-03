const State = require("../../models/state");
const Country = require("../../models/country");

//get all
const getAllState = async (req, res) => {
  try {
    const states = await State.find({ status: true });
    res.status(200).json({
      status: "success",
      message: "States fetched successfully",
      data: states,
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

module.exports = { getAllState, getStatesByCountryId };
