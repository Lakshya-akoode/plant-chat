const LocationHousing = require("../../models/locationHousing");

// create
const createLocationHousing = async (req, res) => {
  try {
    console.log("Received request body location:", req.body);
    
    // Process the request body
    const processedBody = { ...req.body };
    
    // Convert householdSize to number
    if (processedBody.householdSize) {
      processedBody.householdSize = parseInt(processedBody.householdSize) || 0;
    }
    
    // Convert boolean field
    if (processedBody.locationHousingCompleted !== undefined) {
      processedBody.locationHousingCompleted = processedBody.locationHousingCompleted === true || processedBody.locationHousingCompleted === true;
    }
    
    console.log("Processed body:", processedBody);
    
    const { userId } = processedBody;

    let locationHousing = await LocationHousing.findOne({ userId });
    if (locationHousing) {
      locationHousing = await LocationHousing.findOneAndUpdate(
        { userId },
        processedBody,
        { new: true }
      );
      return res.status(200).json({
        status: "success",
        message: "Location Housing updated successfully",
        data: locationHousing,
        timestamp: new Date().toISOString(),
      });
    }

    locationHousing = await LocationHousing.create(processedBody);
    res.status(201).json({
      status: "success",
      message: "Location Housing created successfully",
      data: locationHousing,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error creating/updating location housing:", error);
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
const getLocationHousingById = async (req, res) => {
  try {
    const { userId } = req.params;
    console.log("userId")
    console.log(userId)
    const locationHousing = await LocationHousing.findOne({ userId });
    console.log("locationHousing")
    console.log(locationHousing)
    if (!locationHousing)
      return res.status(404).json({
        status: "error",
        message: "Location Housing not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: locationHousing,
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
const updateLocationHousing = async (req, res) => {
  try {
    const locationHousing = await LocationHousing.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!locationHousing)
      return res.status(404).json({
        status: "error",
        message: "Location Housing not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Location Housing updated successfully",
      data: locationHousing,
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
  createLocationHousing,
  getLocationHousingById,
  updateLocationHousing,
};
