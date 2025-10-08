const LifestyleActivityLogHistory = require("../../models/lifestyleActivityLogHistory");

const getLifestyleActivityLogHistoryByUserId = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({
        status: "error",
        message: "User ID is required",
        timestamp: new Date().toISOString(),
      });
    }

    const historyRecords = await LifestyleActivityLogHistory.find({ userId })
      .sort({ createdAt: -1 })
      .lean();

    if (!historyRecords || historyRecords.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "No history records found for this user",
        timestamp: new Date().toISOString(),
      });
    }

    res.status(200).json({
      status: "success",
      message: "Lifestyle Activity Log History fetched successfully",
      count: historyRecords.length,
      data: historyRecords,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error fetching Lifestyle Activity Log History:", error);
    res.status(500).json({
      status: "error",
      message: "Server error",
      code: 500,
      errors: error.message,
      timestamp: new Date().toISOString(),
    });
  }
};

module.exports = {
  getLifestyleActivityLogHistoryByUserId,
};
