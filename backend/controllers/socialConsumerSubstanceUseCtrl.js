const SocialConsumerSubstanceUse = require("../models/socialConsumerSubstanceUse");

// create
const createSocialConsumerSubstanceUse = async (req, res) => {
  try {
    const { userId } = req.body;

    let socialConsumerSubstanceUse = await SocialConsumerSubstanceUse.findOne({
      userId,
    });
    if (socialConsumerSubstanceUse) {
      socialConsumerSubstanceUse =
        await SocialConsumerSubstanceUse.findOneAndUpdate(
          { userId },
          req.body,
          { new: true }
        );
      return res.status(200).json({
        status: "success",
        message: "Social Consumer Substance Use updated successfully",
        data: socialConsumerSubstanceUse,
        timestamp: new Date().toISOString(),
      });
    }

    socialConsumerSubstanceUse = await SocialConsumerSubstanceUse.create(
      req.body
    );
    res.status(201).json({
      status: "success",
      message: "Social Consumer Substance Use created successfully",
      data: socialConsumerSubstanceUse,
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
const getAllSocialConsumerSubstanceUse = async (req, res) => {
  try {
    const socialConsumerSubstanceUse = await SocialConsumerSubstanceUse.find();
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: socialConsumerSubstanceUse,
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
const getSocialConsumerSubstanceUseById = async (req, res) => {
  try {
    const { userId } = req.params;
    const socialConsumerSubstanceUse = await SocialConsumerSubstanceUse.findOne(
      { userId }
    );
    if (!socialConsumerSubstanceUse)
      return res.status(404).json({
        status: "error",
        message: "Social Consumer Substance Use not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: socialConsumerSubstanceUse,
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
const updateSocialConsumerSubstanceUse = async (req, res) => {
  try {
    const socialConsumerSubstanceUse =
      await SocialConsumerSubstanceUse.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );
    if (!socialConsumerSubstanceUse)
      return res.status(404).json({
        status: "error",
        message: "Social Consumer Substance Use not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Social Consumer Substance Use updated successfully",
      data: socialConsumerSubstanceUse,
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
const deleteSocialConsumerSubstanceUse = async (req, res) => {
  try {
    const socialConsumerSubstanceUse =
      await SocialConsumerSubstanceUse.findByIdAndDelete(req.params.id);
    if (!socialConsumerSubstanceUse)
      return res.status(404).json({
        status: "error",
        message: "Social Consumer Substance Use not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Social Consumer Substance Use deleted successfully",
      data: socialConsumerSubstanceUse,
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
  createSocialConsumerSubstanceUse,
  getAllSocialConsumerSubstanceUse,
  getSocialConsumerSubstanceUseById,
  updateSocialConsumerSubstanceUse,
  deleteSocialConsumerSubstanceUse,
};
