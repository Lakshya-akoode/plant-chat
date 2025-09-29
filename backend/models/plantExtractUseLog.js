const mongoose = require("mongoose");

const plantExtractUseLogSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    extractType: {
      type: String,
      enum: [
        "plant extract",
        "cannabis tincture",
        "CBD oil",
        "mushroom extract",
        "turmeric",
        "other",
      ],
    },
    extractTypeOther: {
      type: String,
    },
    doseSizeAndFrequency: {
      type: String,
    },
    purpose: {
      type: String,
      enum: ["recreation", "stress", "focus", "sleep", "wellness", "other"],
    },
    purposeOther: {
      type: String,
    },
    preuseSymptoms: {
      type: String,
      enum: ["mood", "pain", "energy", "lack of focus", "other"],
    },
    preuseSymptomsOther: {
      type: String,
    },
    postuseSymptoms: {
      type: String,
      enum: ["relieved", "somewhat", "didn't work", "other"],
    },
    postuseSymptomsOther: {
      type: String,
    },
    beforeAfterDeltaScores: {
      type: Number,
      min: 1,
      max: 10,
    },
    plantExtractUseLogCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PlantExtractUseLog", plantExtractUseLogSchema);
