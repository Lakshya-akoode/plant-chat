const BasicIdentity = require("../models/basicIdentity");

// create
const createBasicIdentity = async (req, res) => {
  try {
    // Parse JSON strings for arrays
    const processedBody = { ...req.body };
    
    
    
    try {
      // Handle ethnicity field
      if (processedBody.ethnicity) {
        if (typeof processedBody.ethnicity === 'string') {
          processedBody.ethnicity = JSON.parse(processedBody.ethnicity);
          console.log("Parsed ethnicity:", processedBody.ethnicity);
        } else if (Array.isArray(processedBody.ethnicity)) {
          console.log("Ethnicity is already an array:", processedBody.ethnicity);
        }
      }
      
      // Handle agesOfchildren field
      if (processedBody.agesOfchildren) {
        if (typeof processedBody.agesOfchildren === 'string') {
          processedBody.agesOfchildren = JSON.parse(processedBody.agesOfchildren);
          console.log("Parsed agesOfchildren:", processedBody.agesOfchildren);
        } else if (Array.isArray(processedBody.agesOfchildren)) {
          console.log("AgesOfchildren is already an array:", processedBody.agesOfchildren);
        }
      }
    } catch (parseError) {
      console.log("JSON Parse Error:", parseError);
      return res.status(400).json({
        status: "error",
        message: "Invalid JSON format in request data",
        code: 400,
        errors: parseError.message,
        timestamp: new Date().toISOString(),
      });
    }

    const { userId } = processedBody;

    let basicIdentity = await BasicIdentity.findOne({ userId });
    if (basicIdentity) {
      basicIdentity = await BasicIdentity.findOneAndUpdate(
        { userId },
        processedBody,
        { new: true }
      );
      return res.status(200).json({
        status: "success",
        message: "Basic identity updated successfully",
        data: basicIdentity,
        timestamp: new Date().toISOString(),
      });
    }

    basicIdentity = await BasicIdentity.create(processedBody);
    res.status(201).json({
      status: "success",
      message: "Basic identity created successfully",
      data: basicIdentity,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.log("Error in createBasicIdentity:", error);
    res.status(500).json({
      status: "error",
      message: "Invalid request parameters",
      code: 400,
      errors: error.message || error.errors,
      timestamp: new Date().toISOString(),
    });
  }
};

// get all
const getAllBasicIdentity = async (req, res) => {
  try {
    const basicIdentity = await BasicIdentity.find();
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
    // Parse JSON strings for arrays
    const processedBody = { ...req.body };
    
    try {
      // Handle ethnicity field
      if (processedBody.ethnicity) {
        if (typeof processedBody.ethnicity === 'string') {
          processedBody.ethnicity = JSON.parse(processedBody.ethnicity);
        } else if (Array.isArray(processedBody.ethnicity)) {
          // Already an array, no parsing needed
        }
      }
      
      // Handle agesOfchildren field
      if (processedBody.agesOfchildren) {
        if (typeof processedBody.agesOfchildren === 'string') {
          processedBody.agesOfchildren = JSON.parse(processedBody.agesOfchildren);
        } else if (Array.isArray(processedBody.agesOfchildren)) {
          // Already an array, no parsing needed
        }
      }
    } catch (parseError) {
      console.log("JSON Parse Error in update:", parseError);
      return res.status(400).json({
        status: "error",
        message: "Invalid JSON format in request data",
        code: 400,
        errors: parseError.message,
        timestamp: new Date().toISOString(),
      });
    }
    
    const basicIdentity = await BasicIdentity.findByIdAndUpdate(
      req.params.id,
      processedBody,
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

// delete
const deleteBasicIdentity = async (req, res) => {
  try {
    const basicIdentity = await BasicIdentity.findByIdAndDelete(req.params.id);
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
      message: "Basic identity deleted successfully",
      data: basicIdentity,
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
  createBasicIdentity,
  getAllBasicIdentity,
  getBasicIdentityById,
  updateBasicIdentity,
  deleteBasicIdentity,
};
