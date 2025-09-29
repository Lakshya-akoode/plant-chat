const mongoose = require("mongoose");

const lifestyleActivityLogSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    exerciseType: {
      type: String,
      enum: ["yoga", "gym", "cardio", "walking", "martial arts", "other"],
    },
    exerciseTypeOther: {
      type: String,
    },
    durationMinutes: {
      type: Number,
    },
    perceivedExertion: {
      type: Number,
      min: 1,
      max: 10,
    },
    stressRatingBefore: {
      type: Number,
      min: 1,
      max: 10,
    },
    stressAfterExercise: {
      type: Number,
      min: 1,
      max: 10,
    },
    sleepQualityRating: {
      type: Number,
      min: 1,
      max: 10,
    },
    dreamJournal: {
      type: String,
      enum: ["yes", "no"],
    },
    dreamJournalEntry: {
      type: String,
    },
    activityLoadIndex: {
      type: Number,
      min: 1,
      max: 10,
    },
    lifestyleActivityLogCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "LifestyleActivityLog",
  lifestyleActivityLogSchema
);
