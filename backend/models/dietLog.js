const mongoose = require("mongoose");

const dietLogSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    mealType: {
      type: String,
      enum: ["breakfast", "lunch", "dinner", "snack"],
    },
    dietaryPreference: {
      type: String,
      enum: [
        "omnivore",
        "vegetarian",
        "vegan",
        "keto",
        "paleo",
        "intermittent fasting",
      ],
    },
    supplementUse: {
      type: String,
      enum: ["vitamins", "minerals", "adaptogens", "probiotics", "other"],
    },
    supplementUseOther: {
      type: String,
    },
    wholeOrProcessedFood: {
      type: String,
    },
    foodQualityRating: {
      type: Number,
      min: 1,
      max: 10,
    },
    nutrientDiversityScore: {
      type: Number,
      min: 1,
      max: 10,
    },
    dietLogCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("DietLog", dietLogSchema);