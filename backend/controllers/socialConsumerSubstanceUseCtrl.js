const SocialConsumerSubstanceUse = require("../models/socialConsumerSubstanceUse");

// create
const createSocialConsumerSubstanceUse = async (req, res) => {
  try {
    const socialConsumerSubstanceUse = await SocialConsumerSubstanceUse.create(req.body);
    res.status(200).json(socialConsumerSubstanceUse);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get all
const getAllSocialConsumerSubstanceUse = async (req, res) => {
  try {
    const socialConsumerSubstanceUse = await SocialConsumerSubstanceUse.find();
    res.status(200).json(socialConsumerSubstanceUse);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// get by id
const getSocialConsumerSubstanceUseById = async (req, res) => {
  try {
    const socialConsumerSubstanceUse = await SocialConsumerSubstanceUse.findById(req.params.id);
    if (!socialConsumerSubstanceUse)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(socialConsumerSubstanceUse);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// update
const updateSocialConsumerSubstanceUse = async (req, res) => {
  try {
    const socialConsumerSubstanceUse = await SocialConsumerSubstanceUse.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!socialConsumerSubstanceUse)
      return res.status(404).json({
        message: "Not Found",
      });
    res.status(200).json(socialConsumerSubstanceUse);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// delete
const deleteSocialConsumerSubstanceUse = async (req, res) => {
  try {
    const socialConsumerSubstanceUse = await SocialConsumerSubstanceUse.findByIdAndDelete(req.params.id);
    if (!socialConsumerSubstanceUse)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(socialConsumerSubstanceUse);
  } catch (err) {
    res.status(500).json({
      message: err.message,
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