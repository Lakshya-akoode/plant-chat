const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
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

// Routes
app.use("/api/users", userRoutes);
app.use("/api/basic-identity", basicIdentityRoutes);
app.use("/api/location-housing", locationHousingRoutes);
app.use("/api/education-occupation", educationOccupationRoutes);
app.use("/api/lifestyle-daily-habits", lifestyleAndDailyHabitsRoutes);
app.use("/api/diet-nutrition", dietNutritionRoutes);
app.use("/api/plant-interaction", plantInteractionRoutes);
app.use("/api/social-consumer-substance-use", socialConsumerSubstanceUseRoutes);
app.use("/api/technology-access", technologyAndAccessRoutes);
app.use("/api/plant-growth-log", plantGrowthLogRoutes);
app.use("/api/plant-extract-use-log", plantExtractUseLogRoutes);
app.use("/api/diet-log", dietLogRoutes);
app.use("/api/lifestyle-activity-log", lifestyleActivityLogRoutes);
app.use("/api/wellness-symptom-log", wellnessSymptomLogRoutes);
app.use("/api/parenting-family-log", parentingFamilyLogRoutes);

// app.use(notFound);
// app.use(errorHandler);
// app.use((req, res, next) => {
//   res.header("Access-Control-Allow-Origin", "*");
//   next();
// });

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
