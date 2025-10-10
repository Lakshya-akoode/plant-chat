const DietLog = require("../models/dietLog");
const LifestyleActivityLog = require("../models/lifestyleActivityLog");
const ParentingFamilyLog = require("../models/parentingFamilyLog");
const PlantExtractUseLog = require("../models/plantExtractUseLog");
const PlantGrowthLog = require("../models/plantGrowthLog");
const WellnessSymptomLog = require("../models/wellnessSymptomLog");
const User = require("../models/user");
const PlantInteraction = require("../models/plantInteraction");
const BasicIdentity = require("../models/basicIdentity");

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

//get plant types percentage
const getPlantTypePercentages = async (req, res) => {
  try {
    const interactions = await PlantInteraction.find({}, "plantTypes");

    const totalUsers = interactions.length;
    if (totalUsers === 0) {
      return res.status(200).json({ success: true, data: {} });
    }

    const allPlantTypes = [
      "Cannabis",
      "Vegetables",
      "Fruits",
      "Herbs",
      "Flowers",
      "Other",
    ];

    const counts = {};
    allPlantTypes.forEach((type) => (counts[type] = 0));

    interactions.forEach((interaction) => {
      interaction.plantTypes.forEach((type) => {
        if (counts[type] !== undefined) counts[type] += 1;
      });
    });

    const percentages = {};
    allPlantTypes.forEach((type) => {
      percentages[type] = (counts[type] / totalUsers) * 100;
    });

    res.status(200).json({ success: true, data: percentages });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// get gender percentage
const getGenderIdentityPercentages = async (req, res) => {
  try {
    const identities = await BasicIdentity.find({}, "genderIdentity");

    const totalUsers = identities.length;
    if (totalUsers === 0) {
      return res.status(200).json({ success: true, data: {} });
    }

    const allGenders = [
      "Male",
      "female",
      "Non-binary",
      "Prefer not to say",
      "Other",
    ];

    const counts = {};
    allGenders.forEach((gender) => (counts[gender] = 0));

    identities.forEach((item) => {
      const gender = item.genderIdentity;
      if (counts[gender] !== undefined) {
        counts[gender] += 1;
      }
    });

    const percentages = {};
    allGenders.forEach((gender) => {
      percentages[gender] = Number(
        ((counts[gender] / totalUsers) * 100).toFixed(2)
      );
    });

    res.status(200).json({ success: true, data: percentages });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

module.exports = {
  getTotalSurveys,
  getTotalSurveysCompleted,
  getPlantTypePercentages,
  getGenderIdentityPercentages,
};
