const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const morgan = require("morgan");
const bodyParser = require("body-parser");
const compression = require("compression");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
// const { notFound, errorHandler } = require("./middlewares/errorHandler");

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

// Routes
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

// app.use(notFound);
// app.use(errorHandler);
// app.use((req, res, next) => {
//   res.header("Access-Control-Allow-Origin", "*");
//   next();
// });

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
