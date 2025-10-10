const PlantInteraction = require("../../models/plantInteraction");

// create
const createPlantInteraction = async (req, res) => {
  try {
    console.log("Received request body:", req.body);
    
    // Process the request body
    const processedBody = { ...req.body };
    
    try {
      // Handle plantTypes field (array)
      if (processedBody.plantTypes && typeof processedBody.plantTypes === 'string') {
        processedBody.plantTypes = JSON.parse(processedBody.plantTypes);
      }
      
      // Handle extractTypes field (array)
      if (processedBody.extractTypes && typeof processedBody.extractTypes === 'string') {
        processedBody.extractTypes = JSON.parse(processedBody.extractTypes);
      }
      
      // Handle methodsOfUse field (array)
      if (processedBody.methodsOfUse && typeof processedBody.methodsOfUse === 'string') {
        processedBody.methodsOfUse = JSON.parse(processedBody.methodsOfUse);
      }
      
      // Handle boolean field
      if (processedBody.plantInteractionCompleted !== undefined) {
        processedBody.plantInteractionCompleted = processedBody.plantInteractionCompleted === 'true' || processedBody.plantInteractionCompleted === true;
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
    
    console.log("processedBody after parsing:");
    console.log(processedBody);
    
    const { userId } = processedBody;
    
    let plantInteraction = await PlantInteraction.findOne({ userId });
    if (plantInteraction) {
      plantInteraction = await PlantInteraction.findOneAndUpdate(
        { userId },
        processedBody,
        { new: true }
      );
      return res.status(200).json({
        status: "success",
        message: "Plant Interaction updated successfully",
        data: plantInteraction,
        timestamp: new Date().toISOString(),
      });
    }

    plantInteraction = await PlantInteraction.create(processedBody);
    res.status(201).json({
      status: "success",
      message: "Plant Interaction created successfully",
      data: plantInteraction,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error creating/updating plant interaction:", error);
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
const getPlantInteractionById = async (req, res) => {
  try {
    const { userId } = req.params;
    const plantInteraction = await PlantInteraction.findOne({ userId });
    if (!plantInteraction)
      return res.status(404).json({
        status: "error",
        message: "Plant Interaction not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: plantInteraction,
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
const updatePlantInteraction = async (req, res) => {
  try {
    const plantInteraction = await PlantInteraction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!plantInteraction)
      return res.status(404).json({
        status: "error",
        message: "Plant Interaction not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Plant Interaction updated successfully",
      data: plantInteraction,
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
  createPlantInteraction,
  getPlantInteractionById,
  updatePlantInteraction,
};
