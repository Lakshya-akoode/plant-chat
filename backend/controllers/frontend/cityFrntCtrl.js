const City = require("../../models/city");
const State = require("../../models/state");

//get all
const getAllCity = async (req, res) => {
  try {
    const cities = await City.find({status: true});
    res.status(200).json({
      status: "success",
      message: "cities fetched successfully",
      data: cities,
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

//get city by state id
const getcitiesByStateId = async (req, res) => {
  try {
    let { stateId } = req.params;

    const state = await State.findOne({ id: stateId });
    if (!state) {
      return res.status(404).json({
        status: "error",
        message: "State not found",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }

    const cities = await City.find({ state_id: stateId });

    if (!cities || cities.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "No cities found for this state",
        code: 404,
        timestamp: new Date().toISOString(),
      });
    }

    res.status(200).json({
      status: "success",
      message: "Cities fetched successfully",
      data: cities,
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

module.exports = {
  getAllCity,
  getcitiesByStateId,
};
