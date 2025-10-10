const PlantGrowthLog = require("../../models/plantGrowthLog");
const PlantExtractUseLogHistory = require("../../models/plantGrowthLogHistory");

// create
const createPlantGrowthLog = async (req, res) => {
  try {
    const { userId } = req.body;

    let plantGrowthLog = await PlantGrowthLog.findOne({ userId });
    if (plantGrowthLog) {
      const oldData = plantGrowthLog.toObject();
      delete oldData._id;
      await PlantExtractUseLogHistory.create({
        ...oldData,
      });

      plantGrowthLog = await PlantGrowthLog.findOneAndUpdate(
        { userId },
        req.body,
        {
          new: true,
        }
      );
      return res.status(200).json({
        status: "success",
        message: "Plant growth log updated successfully",
        data: plantGrowthLog,
        timestamp: new Date().toISOString(),
      });
    }

    plantGrowthLog = await PlantGrowthLog.create({
      ...req.body,
      plantGrowthLogCompleted: true,
    });
    res.status(201).json({
      status: "success",
      message: "Plant Growth Log created successfully",
      data: plantGrowthLog,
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

// get by id
const getPlantGrowthLogById = async (req, res) => {
  try {
    const { userId } = req.params;
    const plantGrowthLog = await PlantGrowthLog.findOne({ userId });
    if (!plantGrowthLog)
      return res.status(404).json({
        status: "error",
        message: "Plant Growth Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Data fetched successfully",
      data: plantGrowthLog,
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
const updatePlantGrowthLog = async (req, res) => {
  try {
    const plantGrowthLog = await PlantGrowthLog.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!plantGrowthLog)
      return res.status(404).json({
        status: "error",
        message: "Plant Growth Log not found",
        code: 404,
        errors: { id: "No record found with this ID" },
        timestamp: new Date().toISOString(),
      });
    res.status(200).json({
      status: "success",
      message: "Plant Growth Log updated successfully",
      data: plantGrowthLog,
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
  createPlantGrowthLog,
  getPlantGrowthLogById,
  updatePlantGrowthLog,
};
