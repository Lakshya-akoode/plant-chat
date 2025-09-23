const BasicIdentity = require("../models/basicIdentity");

// create
const createBasicIdentity = async (req, res) => {
  try {
    const basicIdentity = await BasicIdentity.create(req.body);
    res.status(200).json(basicIdentity);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get all
const getAllBasicIdentity = async (req, res) => {
  try {
    const basicIdentity = await BasicIdentity.find();
    res.status(200).json(basicIdentity);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// get by id
const getBasicIdentityById = async (req, res) => {
  try {
    const basicIdentity = await BasicIdentity.findById(req.params.id);
    if (!basicIdentity)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(basicIdentity);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// update
const updateBasicIdentity = async (req, res) => {
  try {
    const basicIdentity = await BasicIdentity.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!basicIdentity)
      return res.status(404).json({
        message: "Not Found",
      });
    res.status(200).json(basicIdentity);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// delete
const deleteBasicIdentity = async (req, res) => {
  try {
    const basicIdentity = await BasicIdentity.findByIdAndDelete(req.params.id);
    if (!basicIdentity)
      return res.status(404).json({
        message: "not found",
      });
    res.status(200).json(basicIdentity);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  createBasicIdentity,
  getAllBasicIdentity,
  getBasicIdentityById,
  updateBasicIdentity,
  deleteBasicIdentity,
};
