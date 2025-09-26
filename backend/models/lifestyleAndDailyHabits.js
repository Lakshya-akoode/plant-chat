const mongoose = require("mongoose");

const unitValueSchema = new mongoose.Schema(
  {
    value: { type: Number, required: false },
    unit: { type: String, required: false, trim: true },
  },
  { _id: false }
);

const lifestyleAndDailyHabitsSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    physicalActivityLevel: {
      type: String,
      enum: [
        "Sedentary",
        "Light (walking, light chores)",
        "Moderate (exercise 2-3x/week)",
        "High / Intense (atheletic training or physical job)",
      ],
    },
    exerciseFrequency: {
      type: String,
      enum: ["Never", "1-2x per week ", "3-4x per week", "5+ per week"],
    },
    exerciseType: [
      {
        type: String,
        enum: [
          "Walking",
          "Running / Jogging",
          "Cycling",
          "Swimming",
          "Yoga / Pilates",
          "Strength Training / weights",
          "Martial Arts / Boxing",
          "Dance",
          "Team Sports",
          "Hiking / Outdoor Activities",
          "Other",
        ],
      },
    ],
    exerciseTypeOther: {
      type: String,
    },
    outdoorTime: {
      type: String,
      enum: ["Rarely", "1-3 hours", "3-6 hours", "6-10 hours", "10+ hours"],
    },
    height: unitValueSchema,
    weight: unitValueSchema,
    sleepDuration: {
      type: String,
      enum: ["<5 hours", "5-6 hours", "7-8 hours", "9+ hours"],
    },
    sleepQuality: {
      type: String,
      enum: ["Poor", "Fair", "Good", "Excellent"],
    },

    stressLevel: {
      type: String,
      enum: ["Very Low", "Low", "Moderate", "High", "Very High"],
    },

    patienceLevel: {
      type: String,
      enum: [
        "Very Impatient",
        "Somewhat Impatient",
        "Neutral",
        "Patient",
        "Very Patient",
      ],
    },

    workLifeBalance: {
      type: String,
      enum: ["Poor", "Fair", "Good", "Excellent"],
    },
    LifestyleAndDailyHabitsCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "LifestyleAndDailyHabits",
  lifestyleAndDailyHabitsSchema
);
