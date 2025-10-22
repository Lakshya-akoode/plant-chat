const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const morgan = require("morgan");
const bodyParser = require("body-parser");
const compression = require("compression");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const path = require("path");
const { notFound, errorHandler } = require("./middlewares/errorHandler");

//admin routes import
const userRoutes = require("./routes/userRoutes");
const basicIdentityRoutes = require("./routes/basicIdentityRoutes");
const locationHousingRoutes = require("./routes/locationHousingRoutes");
const educationOccupationRoutes = require("./routes/educationOccupationRoutes");
const lifestyleAndDailyHabitsRoutes = require("./routes/lifestyleAndDailyHabitsRoutes");
const dietNutritionRoutes = require("./routes/dietNutritionRoutes");
const plantInteractionRoutes = require("./routes/plantInteractionRoutes");
const socialConsumerSubstanceUseRoutes = require("./routes/socialConsumerSubstanceUseRoutes");
const technologyAndAccessRoutes = require("./routes/technologyAndAccessRoutes");
const plantGrowthLogRoutes = require("./routes/plantGrowthLogRoutes");
const plantExtractUseLogRoutes = require("./routes/plantExtractUseLogRoutes");
const dietLogRoutes = require("./routes/dietLogRoutes");
const lifestyleActivityLogRoutes = require("./routes/lifestyleActivityLogRoutes");
const wellnessSymptomLogRoutes = require("./routes/wellnessSymptomLogRoutes");
const parentingFamilyLogRoutes = require("./routes/parentingFamilyLogRoutes");
const blogRoutes = require("./routes/blogRoutes");
const blogCategoryroutes = require("./routes/blogCategoryRoutes");
const newsletterRoutes = require("./routes/newsletterRoutes");
const countryRoutes = require("./routes/countryRoutes");
const stateRoutes = require("./routes/stateRoutes");
const cityRoutes = require("./routes/cityRoutes");
const adminDashboardRoutes = require("./routes/adminDashboardRoutes");
const communityRoutes = require("./routes/communityRoutes");
const enquiryRoutes = require("./routes/enquiryRoutes");
const faqRoutes = require("./routes/faqRoutes");

//frontend routes import
const userFrntRoutes = require("./routes/frontend/userFrntRoutes");
const basicIdentityFrntRoutes = require("./routes/frontend/basicIdentityFrntRoutes");
const locationHousingFrntRoutes = require("./routes/frontend/locationHousingFrntRoutes");
const educationOccupationFrntRoutes = require("./routes/frontend/educationOccupationFrntRoutes");
const lifestyleAndDailyHabitsFrntRoutes = require("./routes/frontend/lifestyleAndDailyHabitsFrntRoutes");
const dietNutritionFrntRoutes = require("./routes/frontend/dietNutritionFrntRoutes");
const plantInteractionFrntRoutes = require("./routes/frontend/plantInteractionFrntRoutes");
const socialConsumerSubstanceUseFrntRoutes = require("./routes/frontend/socialConsumerSubstanceUseFrntRoutes");
const technologyAndAccessFrntRoutes = require("./routes/frontend/technologyAndAccessFrntRoutes");
const plantGrowthLogFrntRoutes = require("./routes/frontend/plantGrowthLogFrntRoutes");
const plantExtractUseLogFrntRoutes = require("./routes/frontend/plantExtractUseLogFrntRoutes");
const dietLogFrntRoutes = require("./routes/frontend/dietLogFrntRoutes");
const lifestyleActivityLogFrntRoutes = require("./routes/frontend/lifestyleActivityLogFrntRoutes");
const wellnessSymptomLogFrntRoutes = require("./routes/frontend/wellnessSymptomLogFrntRoutes");
const parentingFamilyLogFrntRoutes = require("./routes/frontend/parentingFamilyLogFrntRoutes");
const newsletterFrntRoutes = require("./routes/frontend/newsletterFrntRoutes");
const blogFrntRoutes = require("./routes/frontend/blogFrntRoutes");
const countryFrntRoutes = require("./routes/frontend/countryFrntRoutes");
const stateFrntRoutes = require("./routes/frontend/stateFrntRoutes");
const cityFrntRoutes = require("./routes/frontend/cityFrntRoutes");
const dietLogHistoryFrntRoutes = require("./routes/frontend/dietLogHistoryFrntRoute");
const lifestyleActivityLogHistoryFrntRoutes = require("./routes/frontend/lifestyleActivityLogHistoryFrntRoutes");
const parentingFamilyLogHistoryFrntRoutes = require("./routes/frontend/parentingFamilyLogHistoryFrntRoutes");
const plantExtractUseLogHistoryFrntRoutes = require("./routes/frontend/plantExtractUseLogHistoryFrntRoutes");
const plantGrowthLogHistoryFrntRoutes = require("./routes/frontend/plantGrowthLogHistoryFrntRoutes");
const wellnessSymptomLogHistoryFrntRoutes = require("./routes/frontend/wellnessSymptomLogHistoryFrntRoutes");
const communityFrntRoutes = require("./routes/frontend/communityFrntRoutes");
const enquiryFrntRoutes = require("./routes/frontend/enquiryFrntRoute");
const faqFrntRoutes = require("./routes/frontend/faqFrntRoutes");

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(compression());
app.use(cookieParser());
app.use(helmet());

// admin routes
app.use("/admin/api/users", userRoutes);
app.use("/admin/api/basic-identity", basicIdentityRoutes);
app.use("/admin/api/location-housing", locationHousingRoutes);
app.use("/admin/api/education-occupation", educationOccupationRoutes);
app.use("/admin/api/lifestyle-daily-habits", lifestyleAndDailyHabitsRoutes);
app.use("/admin/api/diet-nutrition", dietNutritionRoutes);
app.use("/admin/api/plant-interaction", plantInteractionRoutes);
app.use(
  "/admin/api/social-consumer-substance-use",
  socialConsumerSubstanceUseRoutes
);
app.use("/admin/api/technology-access", technologyAndAccessRoutes);
app.use("/admin/api/plant-growth-log", plantGrowthLogRoutes);
app.use("/admin/api/plant-extract-use-log", plantExtractUseLogRoutes);
app.use("/admin/api/diet-log", dietLogRoutes);
app.use("/admin/api/lifestyle-activity-log", lifestyleActivityLogRoutes);
app.use("/admin/api/wellness-symptom-log", wellnessSymptomLogRoutes);
app.use("/admin/api/parenting-family-log", parentingFamilyLogRoutes);
app.use("/admin/api/blogs", blogRoutes);
app.use("/admin/api/blog-category", blogCategoryroutes);
app.use("/admin/api/newsletter", newsletterRoutes);
app.use("/admin/api/country", countryRoutes);
app.use("/admin/api/state", stateRoutes);
app.use("/admin/api/city", cityRoutes);
app.use("/admin/api/dashboard", adminDashboardRoutes);
app.use("/admin/api/community", communityRoutes);
app.use("/admin/api/enquiry", enquiryRoutes);
app.use("/admin/api/faq", faqRoutes);

//frontend routes
app.use("/frontend/api/users", userFrntRoutes);
app.use("/frontend/api/basic-identity", basicIdentityFrntRoutes);
app.use("/frontend/api/location-housing", locationHousingFrntRoutes);
app.use("/frontend/api/education-occupation", educationOccupationFrntRoutes);
app.use(
  "/frontend/api/lifestyle-daily-habits",
  lifestyleAndDailyHabitsFrntRoutes
);
app.use("/frontend/api/diet-nutrition", dietNutritionFrntRoutes);
app.use("/frontend/api/plant-interaction", plantInteractionFrntRoutes);
app.use(
  "/frontend/api/social-consumer-substance-use",
  socialConsumerSubstanceUseFrntRoutes
);
app.use("/frontend/api/technology-access", technologyAndAccessFrntRoutes);
app.use("/frontend/api/plant-growth-log", plantGrowthLogFrntRoutes);
app.use("/frontend/api/plant-extract-use-log", plantExtractUseLogFrntRoutes);
app.use("/frontend/api/diet-log", dietLogFrntRoutes);
app.use("/frontend/api/lifestyle-activity-log", lifestyleActivityLogFrntRoutes);
app.use("/frontend/api/wellness-symptom-log", wellnessSymptomLogFrntRoutes);
app.use("/frontend/api/parenting-family-log", parentingFamilyLogFrntRoutes);
app.use("/frontend/api/newsletter", newsletterFrntRoutes);
app.use("/frontend/api/blogs", blogFrntRoutes);
app.use("/frontend/api/country", countryFrntRoutes);
app.use("/frontend/api/state", stateFrntRoutes);
app.use("/frontend/api/city", cityFrntRoutes);
app.use("/frontend/api/diet-log-history", dietLogHistoryFrntRoutes);
app.use(
  "/frontend/api/lifestyle-activity-log-history",
  lifestyleActivityLogHistoryFrntRoutes
);
app.use(
  "/frontend/api/parenting-family-log-history",
  parentingFamilyLogHistoryFrntRoutes
);
app.use(
  "/frontend/api/plant-extract-use-log-history",
  plantExtractUseLogHistoryFrntRoutes
);
app.use(
  "/frontend/api/plant-growth-log-history",
  plantGrowthLogHistoryFrntRoutes
);
app.use(
  "/frontend/api/wellness-symptom-log-history",
  wellnessSymptomLogHistoryFrntRoutes
);
app.use("/frontend/api/community", communityFrntRoutes);
app.use("/frontend/api/enquiry", enquiryFrntRoutes);
app.use("/frontend/api/faq", faqFrntRoutes);

app.use(notFound);
app.use(errorHandler);
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  next();
});

app.use("/images", express.static(path.join(__dirname, "public/images")));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
