const DietLog = require("../models/dietLog");
const LifestyleActivityLog = require("../models/lifestyleActivityLog");
const ParentingFamilyLog = require("../models/parentingFamilyLog");
const PlantExtractUseLog = require("../models/plantExtractUseLog");
const PlantGrowthLog = require("../models/plantGrowthLog");
const WellnessSymptomLog = require("../models/wellnessSymptomLog");
const User = require("../models/user");
const PlantInteraction = require("../models/plantInteraction");
const BasicIdentity = require("../models/basicIdentity");
const asyncHandler = require("express-async-handler");
const Newsletter = require("../models/newsletter");

const getAdminDashboardData = asyncHandler(async (req, res) => {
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

    const usersData = await User.find({ role: "user" })
      .select("_id name email")
      .sort({ _id: -1 });
    const totalUserCount = await User.countDocuments({ role: "user" });

    const newsletterData = await Newsletter.find().select("_id email");
    const totalNewsletterCount = await Newsletter.countDocuments();

    const surveyLogs = [
      ...dietLogs,
      ...lifestyleLogs,
      ...parentingLogs,
      ...plantExtractLogs,
      ...plantGrowthLogs,
      ...wellnessLogs,
    ];

    const allUserIds = surveyLogs.map((log) => String(log.userId));
    const uniqueUserIds = [...new Set(allUserIds)];

    const surveyCountByUser = {};
    for (const id of allUserIds) {
      surveyCountByUser[id] = (surveyCountByUser[id] || 0) + 1;
    }

    const usersCompletedAll = Object.keys(surveyCountByUser).filter(
      (id) => surveyCountByUser[id] === 6
    );

    const usersCompletedAny = await User.find({
      _id: { $in: uniqueUserIds },
    }).select("_id name email");
    const usersAll = await User.find({
      _id: { $in: usersCompletedAll },
    }).select("_id name email");

    res.status(200).json({
      status: "success",
      message: "Admin dashboard data fetched successfully",
      timestamp: new Date().toISOString(),
      data: {
        surveys: {
          totalUsersCompletedAnySurvey: uniqueUserIds.length,
          totalUsersCompletedAllSurveys: usersCompletedAll.length,
          usersCompletedAnySurvey: usersCompletedAny,
          usersCompletedAllSurveys: usersAll,
        },
        users: {
          totalUsers: totalUserCount,
          items: usersData,
        },
        newsletter: {
          totalNewsletter: totalNewsletterCount,
          items: newsletterData,
        },
      },
    });
  } catch (error) {
    console.error("Error fetching admin dashboard data:", error);
    res.status(500).json({
      status: "error",
      message: error.message,
      code: 500,
      timestamp: new Date().toISOString(),
    });
  }
});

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

const getUserGrowthOverTime = async (req, res) => {
  try {
    const users = await User.find();

    let jan = 0,
      feb = 0,
      mar = 0,
      apr = 0,
      may = 0,
      jun = 0;
    let jul = 0,
      aug = 0,
      sep = 0,
      oct = 0,
      nov = 0,
      dec = 0;

    users.forEach((user) => {
      const month = new Date(user.createdAt).getMonth();
      if (month === 0) jan++;
      else if (month === 1) feb++;
      else if (month === 2) mar++;
      else if (month === 3) apr++;
      else if (month === 4) may++;
      else if (month === 5) jun++;
      else if (month === 6) jul++;
      else if (month === 7) aug++;
      else if (month === 8) sep++;
      else if (month === 9) oct++;
      else if (month === 10) nov++;
      else if (month === 11) dec++;
    });

    res.json({
      jan,
      feb,
      mar,
      apr,
      may,
      jun,
      jul,
      aug,
      sep,
      oct,
      nov,
      dec,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching user growth", error });
  }
};

module.exports = {
  getAdminDashboardData,
  getPlantTypePercentages,
  getGenderIdentityPercentages,
  getUserGrowthOverTime,
};
