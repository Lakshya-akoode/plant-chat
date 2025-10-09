const Country = require("../../models/country");

//get all
const getAllCountry = async (req, res) => {
  try {
    // const countries = await Country.find({ status: true });
    const countries = await Country.find();

    res.status(200).json({
      status: "success",
      message: "countries fetched successfully",
      data: countries,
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

module.exports = { getAllCountry };
