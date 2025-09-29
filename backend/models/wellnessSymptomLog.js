const mongoose = require("mongoose");

const wellnessSymptomLogSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    fatigue: {
      type: Number,
      min: 1,
      max: 10,
    },
    pain: {
      type: Number,
      min: 1,
      max: 10,
    },
    anxiety: {
      type: Number,
      min: 1,
      max: 10,
    },
    moodSwings: {
      type: String,
      enum: ["yes", "no"],
    },
    digestion: {
      type: Number,
      min: 1,
      max: 10,
    },
    inflammation: {
      type: Number,
      min: 1,
      max: 10,
    },
    skinCondition: {
      type: Number,
      min: 1,
      max: 10,
    },
    stressToleranceRating: {
      type: Number,
      min: 1,
      max: 10,
    },
    wellnessSymptomLogCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("WellnessSymptomLog", wellnessSymptomLogSchema);
