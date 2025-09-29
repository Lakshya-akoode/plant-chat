const mongoose = require("mongoose");

const plantGrowthLogSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    plantType: {
      type: String,
      enum: ["cannabis", "herb", "vegetable", "flower", "other"],
    },
    environmentType: {
      type: String,
      enum: ["indoor", "outdoor"],
    },
    soilType: {
      type: String,
    },
    fertilizersUsed: {
      type: String,
    },
    datePlanted: {
      type: Date,
    },
    growthStage: {
      type: String,
      enum: ["seedling", "veg", "flower", "mature"],
    },
    wateringScheduleNotes: {
      type: String,
    },
    lightExposureHours: {
      type: Number,
    },
    stressEvents: {
      type: String,
      enum: ["heat", "pests", "nutrient deficiency"],
    },
    harvestDate: {
      type: Date,
    },
    growthSuccessRating: {
      type: Number,
      min: 1,
      max: 10,
    },
    stressEventsVsYield: {
      type: Number,
      min: 1,
      max: 10,
    },
    plantGrowthLogCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PlantGrowthLog", plantGrowthLogSchema);
