const BasicIdentity = require("../../models/basicIdentity");

const safeParse = (value) => {
  if (typeof value === "string") {
    try {
      return JSON.parse(value);
    } catch (err) {
      return value;
    }
  }
  return value;
};

// create
const createBasicIdentity = async (req, res) => {
  try {
    // console.log("Received request body:", req.body);
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({
        status: "error",
        message: "User ID is required",
        timestamp: new Date().toISOString(),
      });
    }

    // Process the data before creating
    const basicIdentityData = {
      userId,
      fullName: req.body.fullName,
      dateOfBirth: req.body.dateOfBirth,
      genderIdentity: req.body.genderIdentity,
      genderOther: req.body.genderOther,
      ethnicity: safeParse(req.body.ethnicity) || [],
      ethinicityOther: req.body.ethinicityOther,
      maritalStatus: req.body.maritalStatus,
      maritalStatusOther: req.body.maritalStatusOther,
      numberOfChildren: req.body.numberOfChildren,
      agesOfchildren: safeParse(req.body.agesOfchildren) || [],
      basicIdentityCompleted: true,
    };

    console.log("Processed data:", basicIdentityData);

    let basicIdentity = await BasicIdentity.findOne({ userId });
    if (basicIdentity) {
      basicIdentity = await BasicIdentity.findOneAndUpdate(
        { userId },
        basicIdentityData,
        { new: true }
      );
      return res.status(200).json({
        status: "success",
        message: "Basic identity updated successfully",
        data: basicIdentity,
        timestamp: new Date().toISOString(),
      });
    }

    basicIdentity = await BasicIdentity.create(basicIdentityData);
    res.status(201).json({
      status: "success",
      message: "Basic identity created successfully",
      data: basicIdentity,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error creating basic identity:", error);

    // Handle validation errors specifically
    if (error.name === "ValidationError") {
      const validationErrors = {};
      Object.keys(error.errors).forEach((key) => {
        validationErrors[key] = error.errors[key].message;
      });

      return res.status(400).json({
        status: "error",
        message: "Validation failed",
        code: 400,
        errors: validationErrors,
        timestamp: new Date().toISOString(),
      });
    }

    res.status(500).json({
      status: "error",
      message: "Server error",
      code: 500,
      errors: error.errors || error.message,
      timestamp: new Date().toISOString(),
    });
  }
};

// get by id
const getBasicIdentityById = async (req, res) => {
  try {
    const { userId } = req.params;
    const basicIdentity = await BasicIdentity.findOne({ userId });
    if (!basicIdentity)
      return res.status(404).json({
        status: "error",
        message: "Basic identity not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: basicIdentity,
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
const updateBasicIdentity = async (req, res) => {
  try {
    const basicIdentity = await BasicIdentity.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!basicIdentity)
      return res.status(404).json({
        status: "error",
        message: "Basic identity not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Basic identity updated successfully",
      data: basicIdentity,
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

module.exports = {
  createBasicIdentity,
  getBasicIdentityById,
  updateBasicIdentity,
};
