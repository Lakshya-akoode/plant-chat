const DietLog = require("../models/dietLog");
const LifestyleActivityLog = require("../models/lifestyleActivityLog");
const ParentingFamilyLog = require("../models/parentingFamilyLog");
const PlantExtractUseLog = require("../models/plantExtractUseLog");
const PlantGrowthLog = require("../models/plantGrowthLog");
const WellnessSymptomLog = require("../models/wellnessSymptomLog");
const User = require("../models/user");

// get total surveys
const getTotalSurveys = async (req, res) => {
  try {
    const dietLogs = await DietLog.find({ dietLogCompleted: true }).select(
      "userId"
    );
    const lifestyleLogs = await LifestyleActivityLog.find({
      lifestyleActivityLogCompleted: true,
    }).select("userId");
    const parentingLogs = await ParentingFamilyLog.find({
      parentingFamilyLogCompleted: true,
    }).select("userId");
    const plantExtractLogs = await PlantExtractUseLog.find({
      plantExtractUseLogCompleted: true,
    }).select("userId");
    const plantGrowthLogs = await PlantGrowthLog.find({
      plantGrowthLogCompleted: true,
    }).select("userId");
    const wellnessLogs = await WellnessSymptomLog.find({
      wellnessSymptomLogCompleted: true,
    }).select("userId");

    const allUserIds = [
      ...dietLogs,
      ...lifestyleLogs,
      ...parentingLogs,
      ...plantExtractLogs,
      ...plantGrowthLogs,
      ...wellnessLogs,
    ].map((log) => log.userId.toString());

    const uniqueUserIds = [...new Set(allUserIds)];

    const users = await User.find({ _id: { $in: uniqueUserIds } }).select(
      "name email"
    );

    res.status(200).json({
      status: "success",
      message: "Total survey completion data fetched successfully",
      totalUsersCompletedAnySurvey: uniqueUserIds.length,
      users,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error fetching total surveys:", error);
    res.status(500).json({
      status: "error",
      message: error.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

// get total surveys completed
const getTotalSurveysCompleted = async (req, res) => {
  try {
    const dietLogs = await DietLog.find({ dietLogCompleted: true }).select(
      "userId"
    );
    const lifestyleLogs = await LifestyleActivityLog.find({
      lifestyleActivityLogCompleted: true,
    }).select("userId");
    const parentingLogs = await ParentingFamilyLog.find({
      parentingFamilyLogCompleted: true,
    }).select("userId");
    const plantExtractLogs = await PlantExtractUseLog.find({
      plantExtractUseLogCompleted: true,
    }).select("userId");
    const plantGrowthLogs = await PlantGrowthLog.find({
      plantGrowthLogCompleted: true,
    }).select("userId");
    const wellnessLogs = await WellnessSymptomLog.find({
      wellnessSymptomLogCompleted: true,
    }).select("userId");

    const allUserIds = [
      ...dietLogs,
      ...lifestyleLogs,
      ...parentingLogs,
      ...plantExtractLogs,
      ...plantGrowthLogs,
      ...wellnessLogs,
    ].map((log) => log.userId.toString());

    const userCount = new Map();
    allUserIds.map((id) => {
      userCount.set(id, (userCount.get(id) || 0) + 1);
    });

    const usersCompletedAll = Array.from(userCount.entries())
      .filter(([_, count]) => count === 6)
      .map(([id]) => id);

    const users = await User.find({ _id: { $in: usersCompletedAll } }).select(
      "name email"
    );

    res.status(200).json({
      status: "success",
      message: "Users who completed all 6 surveys fetched successfully",
      totalUsersCompletedAllSurveys: users.length,
      users,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Error fetching users who completed all surveys:", error);
    res.status(500).json({
      status: "error",
      message: error.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
};

module.exports = {
  getTotalSurveys,
  getTotalSurveysCompleted,
};
