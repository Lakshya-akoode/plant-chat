const EducationOccupation = require("../../models/educationOccupation");

// create
const createEducationOccupation = async (req, res) => {
  try {
    console.log("Received request body:", req.body);
    
    // Process the request body
    const processedBody = { ...req.body };
    
    // Convert householdIncomeBracket - parse JSON array and take only the first value
    // since the schema expects a single string, not an array
    if (processedBody.householdIncomeBracket && typeof processedBody.householdIncomeBracket === 'string') {
      try {
        // Try to parse as JSON array first
        const incomeBrackets = JSON.parse(processedBody.householdIncomeBracket);
        if (Array.isArray(incomeBrackets) && incomeBrackets.length > 0) {
          processedBody.householdIncomeBracket = incomeBrackets[0];
        }
      } catch (e) {
        // If not JSON, try comma-separated
        const incomeBrackets = processedBody.householdIncomeBracket.split(',');
        processedBody.householdIncomeBracket = incomeBrackets[0].trim();
      }
    }
    
    // Convert boolean field
    if (processedBody.educationOccupationCompleted !== undefined) {
      processedBody.educationOccupationCompleted = processedBody.educationOccupationCompleted === 'true' || processedBody.educationOccupationCompleted === true;
    }
    
    console.log("Processed body:", processedBody);
    
    const { userId } = processedBody;

    let educationOccupation = await EducationOccupation.findOne({ userId });
    if (educationOccupation) {
      educationOccupation = await EducationOccupation.findOneAndUpdate(
        { userId },
        processedBody,
        { new: true }
      );
      return res.status(200).json({
        status: "success",
        message: "Education Occupation updated successfully",
        data: educationOccupation,
        timestamp: new Date().toISOString(),
      });
    }

    educationOccupation = await EducationOccupation.create(processedBody);
    res.status(201).json({
      status: "success",
      message: "Education Occupation created successfully",
      data: educationOccupation,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error creating/updating education occupation:", error);
    res.status(500).json({
      status: "error",
      message: "Invalid request parameters",
      code: 400,
      errors: error.errors || error.message,
      timestamp: new Date().toISOString(),
    });
  }
};

// get by id
const getEducationOccupationById = async (req, res) => {
  try {
    const { userId } = req.params;
    const educationOccupation = await EducationOccupation.findOne({ userId });
    if (!educationOccupation)
      return res.status(404).json({
        status: "error",
        message: "Education Occupation not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: educationOccupation,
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
const updateEducationOccupation = async (req, res) => {
  try {
    const educationOccupation = await EducationOccupation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!educationOccupation)
      return res.status(404).json({
        status: "error",
        message: "Education Occupation not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Education Occupation updated successfully",
      data: educationOccupation,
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
  createEducationOccupation,
  getEducationOccupationById,
  updateEducationOccupation,
};
