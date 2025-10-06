const mongoose = require("mongoose");

const educationOccupationSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    highestEducationLevel: {
      type: String,
      enum: [
        "No formal education",
        "High school diploma / GED",
        "Vocational / Trade school",
        "Some college, no degree",
        "Associate's degree",
        "Bachelor's degree",
        "Master's degree",
        "Doctorate / Professional degree",
        "Other",
      ],
    },
    highestEducationLevelOther: {
      type: String,
    },
    employmentStatus: {
      type: String,
      enum: [
        "Full-time employed",
        "Part-time employed",
        "Self-employed",
        "Unemployed",
        "Student",
        "Retired",
        "Disabled / Not Working",
        "Other",
      ],
    },
    employmentStatusOther: {
      type: String,
    },
    occupation: {
      type: String,
      enum: [
        "Healthcare / Medical",
        "Agriculture / Farming",
        "Service Industry",
        "Education / Teaching",
        "Tech / IT / Engineering",
        "Business / Finance / Administration",
        "Government / Public Service",
        "Arts / Entertainment / Media",
        "Other",
      ],
    },
    occupationOther: {
      type: String,
    },
    industry: [
      {
        type: String,
      },
    ],
    householdIncomeBracket: {
      type: String,
      enum: [
        "<$25,000",
        "$25,000 - $50,000",
        "$50,001 - $75,000",
        "$75,001 - $100,000",
        "$100,001 - $150,000",
        "$150,001 - $200,000",
        "$200,001+",
        "Prefer not to say",
      ],
    },
    educationOccupationCompleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model(
  "EducationOccupation",
  educationOccupationSchema
);
